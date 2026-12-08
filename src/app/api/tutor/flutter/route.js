import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { firestore, firestoreBatchSet } from "@/lib/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[\d\s().-]{8,20}$/;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_SUBMISSIONS = 3;
async function allowed(key, now) {
  const path = `/tutorSubmissionLimits/${key}`;
  const document = await firestore("GET", path);
  const prior = (document.values.timestamps || []).map(Number).filter((time) => now - time < WINDOW_MS);
  if (prior.length >= MAX_SUBMISSIONS) return false;
  try { await firestoreBatchSet([{ path, data: { timestamps: [...prior.map(String), String(now)], updatedAt: new Date(now) } }]); }
  catch { throw new Error("RATE_LIMIT_STORE_UNAVAILABLE"); }
  return true;
}
export async function POST(request) {
  try {
    const data = await request.json();
    const name = String(data.name || "").trim();
    const phone = String(data.phone || "").trim();
    const email = String(data.email || "").trim().toLowerCase();
    const message = String(data.message || "").trim().slice(0, 2000);
    if (name.length < 2 || name.length > 100 || !phonePattern.test(phone) || !emailPattern.test(email)) return NextResponse.json({ error: "Periksa nama, nomor telepon, dan alamat email Anda." }, { status: 400 });
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const bucket = crypto.createHash("sha256").update(`${ip}:${email}`).digest("hex");
    let isAllowed;
    try { isAllowed = await allowed(bucket, Date.now()); }
    catch { return NextResponse.json({ error: "Layanan pendaftaran sedang bermasalah. Silakan coba kembali beberapa saat lagi." }, { status: 503 }); }
    if (!isAllowed) return NextResponse.json({ error: "Batas pendaftaran tercapai. Coba lagi dalam satu jam." }, { status: 429 });
    const registrationId = crypto.randomUUID();
    const createdAt = new Date();
    const registration = { name, phone, email, message, status: "new", courseId: "flutter-firebase-ai", createdAt };
    await firestore("PATCH", `/tutorRegistrations/${registrationId}`, registration);
    return NextResponse.json({ ok: true, message: "Pendaftaran berhasil tersimpan. Saya akan meninjau data Anda dan menghubungi melalui email atau WhatsApp." });
  } catch (error) {
    console.error("Flutter tutor registration could not be saved", error);
    return NextResponse.json({ error: "Pendaftaran belum dapat diproses. Silakan coba kembali." }, { status: 500 });
  }
}
