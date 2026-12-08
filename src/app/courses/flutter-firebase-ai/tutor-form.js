"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase/firebaseConfig";
import styles from "./course.module.css";

export default function FlutterTutorForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setBusy(true);
    setMessage("");

    try {
      await addDoc(collection(db, "tutorRegistrations"), {
        name: String(values.name).trim(),
        phone: String(values.phone).trim(),
        email: String(values.email).trim().toLowerCase(),
        message: String(values.message || "").trim().slice(0, 2000),
        status: "new",
        courseId: "flutter-firebase-ai",
        createdAt: serverTimestamp(),
      });
      form.reset();
      setMessage("Pendaftaran berhasil tersimpan. Saya akan meninjau data Anda dan menghubungi melalui email atau WhatsApp.");
    } catch (error) {
      console.error("Flutter tutor registration insert failed:", error);
      setMessage(error.code === "permission-denied"
        ? "Firestore menolak pendaftaran. Periksa Security Rules yang sudah di-deploy."
        : "Pendaftaran belum dapat disimpan. Periksa koneksi lalu coba kembali.");
    } finally {
      setBusy(false);
    }
  }

  return <form className={styles.tutorForm} onSubmit={submit}>
    <label>Full Name<input name="name" required minLength="2" maxLength="100" autoComplete="name" /></label>
    <label>Phone Number / WhatsApp<input name="phone" type="tel" required minLength="8" maxLength="20" autoComplete="tel" placeholder="Example: +62 812 3456 7890" /></label>
    <label>Email Address<input name="email" type="email" required autoComplete="email" /></label>
    <label>Optional message<textarea name="message" rows="4" maxLength="2000" /></label>
    <button disabled={busy}>{busy ? "Saving registration…" : "Register for Private Tutoring"}</button>
    {message && <p role="status">{message}</p>}
    <small>Atau hubungi <a href="mailto:azharshd2@gmail.com">azharshd2@gmail.com</a>.</small>
  </form>;
}
