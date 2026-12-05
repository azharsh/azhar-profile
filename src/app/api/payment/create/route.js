import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { COURSE } from "@/lib/course";
import { firestore, requestUser } from "@/lib/server";
export async function POST(request) {
  const user = await requestUser(request);
  if (!user) return NextResponse.json({ error: "Silakan masuk sebelum membeli course." }, { status: 401 });
  const access = await firestore("GET", `/courseAccess/${user.uid}_${COURSE.id}`);
  if (access.values.accessGranted === true || access.values.accessGranted === "true") return NextResponse.json({ error: "Course ini sudah menjadi milik Anda." }, { status: 409 });
  if (!Number.isSafeInteger(COURSE.price) || COURSE.price <= 0) return NextResponse.json({ error: "Harga course belum dikonfigurasi." }, { status: 503 });
  if (!process.env.MIDTRANS_SERVER_KEY) return NextResponse.json({ error: "Pembayaran belum tersedia. Konfigurasi Midtrans belum lengkap." }, { status: 503 });
  const orderId = `AZ-${Date.now()}-${randomUUID().slice(0, 8)}`;
  const params = { transaction_details: { order_id: orderId, gross_amount: COURSE.price }, customer_details: { first_name: user.name.slice(0, 50), email: user.email }, item_details: [{ id: COURSE.id, price: COURSE.price, quantity: 1, name: COURSE.name.slice(0, 50) }] };
  const production = process.env.MIDTRANS_IS_PRODUCTION === "true";
  const endpoint = production ? "https://app.midtrans.com/snap/v1/transactions" : "https://app.sandbox.midtrans.com/snap/v1/transactions";
  const response = await fetch(endpoint, { method: "POST", headers: { authorization: `Basic ${Buffer.from(`${process.env.MIDTRANS_SERVER_KEY}:`).toString("base64")}`, "content-type": "application/json", accept: "application/json" }, body: JSON.stringify(params) });
  const result = await response.json();
  if (!response.ok || !result.token) return NextResponse.json({ error: "Transaksi belum dapat dibuat. Silakan coba kembali." }, { status: 502 });
  await firestore("PATCH", `/orders/${orderId}`, { orderId, userId: user.uid, courseId: COURSE.id, amount: COURSE.price, currency: COURSE.currency, paymentMethod: "midtrans-snap", paymentStatus: "pending", userName: user.name, userEmail: user.email, createdAt: new Date(), updatedAt: new Date() });
  return NextResponse.json({ token: result.token, orderId });
}
