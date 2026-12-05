import { NextResponse } from "next/server";
import { requestUser, listUserOrders, listUserPayments } from "@/lib/server";
export async function GET(request) {
  const user = await requestUser(request);
  if (!user) return NextResponse.json({ error: "Silakan masuk." }, { status: 401 });
  const [orders, payments] = await Promise.all([listUserOrders(user.uid), listUserPayments(user.uid)]);
  return NextResponse.json({ orders: [...orders, ...payments].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))) });
}
