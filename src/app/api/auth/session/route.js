import { NextResponse } from "next/server";
import { verifyFirebaseToken, firestore } from "@/lib/server";
export async function POST(request) {
  const { idToken } = await request.json();
  const user = await verifyFirebaseToken(idToken);
  if (!user) return NextResponse.json({ error: "Sesi tidak valid." }, { status: 401 });
  await firestore("PATCH", `/users/${user.uid}`, { uid: user.uid, name: user.name, email: user.email, createdAt: user.createdAt ? new Date(Number(user.createdAt)) : new Date(), hasPremiumAccess: false, purchasedCourses: [] });
  const response = NextResponse.json({ user });
  response.cookies.set("firebaseToken", idToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 });
  return response;
}
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("firebaseToken", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
