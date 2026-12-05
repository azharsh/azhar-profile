import { NextResponse } from "next/server";
import { FLUTTER_COURSE } from "@/lib/flutter-course";
import { firestore, grantCourseAccess, revokeCourseAccess, writeCoursePayment } from "@/lib/server";
import { getMidtransStatus, verifyNotificationSignature } from "@/lib/midtrans-server";
function successful(status) { return status.status_code === "200" && (status.transaction_status === "settlement" || (status.transaction_status === "capture" && (!status.fraud_status || status.fraud_status.toLowerCase() === "accept"))); }
export async function POST(request) {
  const notification = await request.json().catch(() => null);
  if (!notification?.order_id || !verifyNotificationSignature(notification)) return NextResponse.json({ error: "Notifikasi Midtrans tidak valid." }, { status: 401 });
  try {
    const order = await firestore("GET", `/payments/${notification.order_id}`);
    const payment = order.values;
    if (!order.ok || payment.courseId !== FLUTTER_COURSE.id) return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
    const status = await getMidtransStatus(notification.order_id);
    if (status.order_id !== notification.order_id || Number(status.gross_amount) !== Number(payment.amount) || Number(status.gross_amount) !== FLUTTER_COURSE.price) return NextResponse.json({ error: "Rincian transaksi tidak sesuai." }, { status: 400 });
    const updated = { ...payment, paymentStatus: status.transaction_status, paymentMethod: status.payment_type || payment.paymentMethod, midtransTransactionId: status.transaction_id || "", updatedAt: new Date(), ...(successful(status) ? { paidAt: new Date() } : {}) };
    if (successful(status)) await grantCourseAccess({ uid: payment.userId, name: payment.userName, email: payment.userEmail }, FLUTTER_COURSE.id, payment.orderId, `/payments/${payment.orderId}`, updated);
    else if (["refund", "partial_refund"].includes(status.transaction_status)) await revokeCourseAccess(payment.userId, FLUTTER_COURSE.id, `/payments/${payment.orderId}`, updated);
    else await writeCoursePayment(`/payments/${payment.orderId}`, updated);
    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json({ error: error.message || "Notifikasi belum dapat diproses." }, { status: 503 });
  }
}
