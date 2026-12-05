import { NextResponse } from "next/server";
import { FLUTTER_COURSE } from "@/lib/flutter-course";
import { firestore, grantCourseAccess, requestUser, revokeCourseAccess, writeCoursePayment } from "@/lib/server";
import { getMidtransStatus } from "@/lib/midtrans-server";
function successful(status) { return status.status_code === "200" && (status.transaction_status === "settlement" || (status.transaction_status === "capture" && (!status.fraud_status || status.fraud_status.toLowerCase() === "accept"))); }
export async function GET(request) {
  const user = await requestUser(request);
  if (!user) return NextResponse.json({ error: "Silakan masuk." }, { status: 401 });
  const orderId = new URL(request.url).searchParams.get("orderId");
  if (!orderId) return NextResponse.json({ error: "orderId wajib diisi." }, { status: 400 });
  try {
    const order = await firestore("GET", `/payments/${orderId}`);
    const payment = order.values;
    if (!order.ok || payment.userId !== user.uid || payment.courseId !== FLUTTER_COURSE.id) return NextResponse.json({ error: "Transaksi tidak ditemukan." }, { status: 404 });
    const status = await getMidtransStatus(orderId);
    if (status.order_id !== orderId || Number(status.gross_amount) !== Number(payment.amount) || Number(payment.amount) !== FLUTTER_COURSE.price) return NextResponse.json({ error: "Rincian transaksi tidak sesuai." }, { status: 400 });
    const updated = { ...payment, paymentStatus: status.transaction_status, paymentMethod: status.payment_type || payment.paymentMethod, midtransTransactionId: status.transaction_id || "", updatedAt: new Date(), ...(successful(status) ? { paidAt: new Date() } : {}) };
    if (successful(status)) await grantCourseAccess(user, FLUTTER_COURSE.id, payment.orderId, `/payments/${payment.orderId}`, updated);
    else if (["refund", "partial_refund"].includes(status.transaction_status)) await revokeCourseAccess(user.uid, FLUTTER_COURSE.id, `/payments/${payment.orderId}`, updated);
    else await writeCoursePayment(`/payments/${payment.orderId}`, updated);
    const access = await firestore("GET", `/courseAccess/${user.uid}_${FLUTTER_COURSE.id}`);
    return NextResponse.json({ paymentStatus: status.transaction_status, accessGranted: [true, "true"].includes(access.values.isPremium) || [true, "true"].includes(access.values.accessGranted) });
  } catch (error) {
    return NextResponse.json({ error: error.message || "Status pembayaran belum dapat diperiksa." }, { status: 503 });
  }
}
