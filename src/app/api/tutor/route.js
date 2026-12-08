import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { firestore } from "@/lib/server";

const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function normalizePhone(value) {
  const phone = String(value || "").trim();
  const digits = phone.replace(/\D/g, "");
  if (!/^[+\d(]/.test(phone) || digits.length < 8 || digits.length > 15) return null;
  return phone;
}

export async function POST(request) {
  try {
    const data = await request.json();
    const name = String(data.name || "").trim();
    const phone = normalizePhone(data.phone);
    const email = String(data.email || "").trim().toLowerCase();
    const topic = String(data.topic || "").trim().slice(0, 1000);
    const experience = String(data.experience || "").trim().slice(0, 1000);

    if (name.length < 2 || name.length > 100) return NextResponse.json({ error: "Nama harus berisi 2 sampai 100 karakter." }, { status: 400 });
    if (!phone) return NextResponse.json({ error: "Nomor WhatsApp harus berisi 8 sampai 15 digit. Format +62, 08, spasi, tanda kurung, atau strip diperbolehkan." }, { status: 400 });
    if (!emailOk.test(email)) return NextResponse.json({ error: "Masukkan alamat email yang valid." }, { status: 400 });

    const registrationId = crypto.randomUUID();
    await firestore("PATCH", `/privateTutorRegistrations/${registrationId}`, {
      name, phone, email, topic, experience, status: "new", createdAt: new Date(),
    });

    return NextResponse.json({ ok: true, message: "Pendaftaran berhasil tersimpan. Kami akan meninjau data Anda dan menghubungi melalui email atau WhatsApp." });
  } catch (error) {
    console.error("Tutor registration could not be saved", error);
    return NextResponse.json({ error: "Pendaftaran belum dapat disimpan. Silakan coba kembali." }, { status: 500 });
  }
}
