import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { COURSE } from "@/lib/course";
import { firestore, grantAccess, revokeAccess } from "@/lib/server";
export async function POST(request) {
  const n = await request.json();
  if (![n.order_id, n.status_code, n.gross_amount, n.signature_key].every(Boolean)) return NextResponse.json({ error: "Notifikasi tidak lengkap." }, { status: 400 });
  const expected = crypto.createHash("sha512").update(`${n.order_id}${n.status_code}${n.gross_amount}${process.env.MIDTRANS_SERVER_KEY || ""}`).digest("hex");
  if (!process.env.MIDTRANS_SERVER_KEY || expected.length !== n.signature_key.length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(n.signature_key))) return NextResponse.json({ error: "Tanda tangan tidak valid." }, { status: 401 });
  const order = await firestore("GET", `/orders/${n.order_id}`);
  const values = order.values;
  if (!order.ok || values.courseId !== COURSE.id || Number(values.amount) !== COURSE.price || Number(n.gross_amount) !== COURSE.price) return NextResponse.json({ error: "Pesanan tidak valid." }, { status: 400 });
  const status = n.transaction_status;
  const priorStatus = values.paymentStatus;
  const priorRefunded = ["refund", "partial_refund"].includes(priorStatus);
  const success = !priorRefunded && (status === "settlement" || (status === "capture" && (!n.fraud_status || n.fraud_status === "accept")));
  const terminalFailure = ["deny", "cancel", "expire", "refund", "partial_refund"].includes(status);
  const priorPaid = ["settlement", "capture"].includes(priorStatus);
  const currentStatus = priorRefunded ? priorStatus : success ? status : terminalFailure ? status : priorPaid ? priorStatus : "pending";
  await firestore("PATCH", `/orders/${n.order_id}`, { ...values, paymentStatus: currentStatus, paymentMethod: n.payment_type || values.paymentMethod, midtransTransactionId: n.transaction_id || "", updatedAt: new Date(), ...(success ? { paidAt: new Date() } : {}) });
  if (success) await grantAccess({ uid: values.userId, email: values.userEmail || "", name: values.userName || "" }, n.order_id);
  if (["refund", "partial_refund"].includes(status)) await revokeAccess(values.userId);
  return NextResponse.json({ received: true });
}
