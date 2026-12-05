import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { FLUTTER_COURSE } from "@/lib/flutter-course";
import { firestore, listUserPayments, requestUser } from "@/lib/server";
import { createSnapTransaction } from "@/lib/midtrans-server";
export async function POST(request) {
  const user = await requestUser(request);
  if (!user) return NextResponse.json({ error: "Silakan masuk sebelum membeli course." }, { status: 401 });
  const { courseId } = await request.json().catch(() => ({}));
  if (courseId !== FLUTTER_COURSE.id) return NextResponse.json({ error: "Course tidak ditemukan." }, { status: 404 });
  const access = await firestore("GET", `/courseAccess/${user.uid}_${courseId}`);
  if ([true, "true"].includes(access.values.isPremium) || [true, "true"].includes(access.values.accessGranted)) return NextResponse.json({ error: "Anda sudah memiliki akses course ini." }, { status: 409 });
  const amount = FLUTTER_COURSE.price;
  if (!Number.isSafeInteger(amount) || amount <= 0) return NextResponse.json({ error: "COURSE_PRICE_IDR belum diatur. Silakan konfigurasi harga course." }, { status: 503 });
  if (!process.env.MIDTRANS_SERVER_KEY || !process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY) return NextResponse.json({ error: "Kredensial Midtrans belum lengkap." }, { status: 503 });
  const pending = (await listUserPayments(user.uid)).find((payment) => payment.courseId === courseId && payment.paymentStatus === "pending" && payment.snapToken && Date.now() - new Date(payment.createdAt).getTime() < 15 * 60 * 1000);
  if (pending) return NextResponse.json({ token: pending.snapToken, orderId: pending.orderId, production: process.env.MIDTRANS_IS_PRODUCTION === "true" && !process.env.MIDTRANS_SERVER_KEY.startsWith("SB-") });
  const orderId = `FLUTTER-${Date.now()}-${randomUUID().slice(0, 8)}`;
  try {
    const transaction = await createSnapTransaction({
      transaction_details: { order_id: orderId, gross_amount: amount },
      customer_details: { first_name: String(user.name || "Peserta").slice(0, 50), email: user.email },
      item_details: [{ id: courseId, price: amount, quantity: 1, name: FLUTTER_COURSE.name.slice(0, 50) }],
    });
    const createdAt = new Date();
    await firestore("PATCH", `/payments/${orderId}`, { orderId, userId: user.uid, userName: user.name, userEmail: user.email, courseId, amount, currency: "IDR", paymentStatus: "pending", paymentMethod: "midtrans-snap", snapToken: transaction.token, createdAt, updatedAt: createdAt });
    return NextResponse.json({ token: transaction.token, orderId, production: transaction.production });
  } catch (error) {
    return NextResponse.json({ error: error.message || "Transaksi belum dapat dibuat." }, { status: 502 });
  }
}
