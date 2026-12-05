"use client";
import { useState } from "react";
import styles from "./course.module.css";
export default function FlutterTutorForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const form = event.currentTarget;
      const response = await fetch("/api/tutor/flutter", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Pendaftaran belum berhasil.");
      form.reset(); setMessage(result.message);
    } catch (error) { setMessage(error.message || "Pendaftaran belum berhasil."); }
    finally { setBusy(false); }
  }
  return <form className={styles.tutorForm} onSubmit={submit}>
    <label>Full Name<input name="name" required minLength="2" maxLength="100" autoComplete="name" /></label>
    <label>Phone Number / WhatsApp<input name="phone" type="tel" required pattern="[+0-9() .-]{8,20}" title="Masukkan nomor telepon yang valid" autoComplete="tel" /></label>
    <label>Email Address<input name="email" type="email" required autoComplete="email" /></label>
    <label>Optional message<textarea name="message" rows="4" maxLength="2000" /></label>
    <button disabled={busy}>{busy ? "Mengirim…" : "Register for Private Tutoring"}</button>
    {message && <p role="status">{message}</p>}
    <small>Atau hubungi <a href="mailto:azharshd2@gmail.com">azharshd2@gmail.com</a>.</small>
  </form>;
}
