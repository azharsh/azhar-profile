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
  catch { return false; }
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
    if (!(await allowed(bucket, Date.now()))) return NextResponse.json({ error: "Batas pendaftaran tercapai. Coba lagi dalam satu jam." }, { status: 429 });
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM || process.env.TUTOR_FROM_EMAIL;
    if (!apiKey || !from) return NextResponse.json({ error: "Formulir belum tersedia. Email pengirim belum dikonfigurasi." }, { status: 503 });
    const registrationId = crypto.randomUUID();
    const createdAt = new Date();
    const registration = { name, phone, email, message, status: "new", courseId: "flutter-firebase-ai", createdAt };
    await firestore("PATCH", `/tutorRegistrations/${registrationId}`, registration);
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.TUTOR_NOTIFICATION_EMAIL || "azharshd2@gmail.com"],
        subject: "New Private Tutor Registration - Flutter & Firebase Course",
        text: `New private tutoring registration.\n\nStudent Information:\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message || "-"}\n\nRegistration Date: ${createdAt.toISOString()}\n\nPlease contact this student for private tutoring arrangements.`,
      }),
    });
    if (!emailResponse.ok) return NextResponse.json({ error: "Pendaftaran tersimpan, tetapi email notifikasi gagal dikirim. Silakan hubungi azharshd2@gmail.com." }, { status: 502 });
    return NextResponse.json({ ok: true, message: "Pendaftaran berhasil. Saya akan menghubungi Anda untuk membahas bimbingan." });
  } catch {
    return NextResponse.json({ error: "Pendaftaran belum dapat diproses. Silakan coba kembali." }, { status: 500 });
  }
}
