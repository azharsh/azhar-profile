"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase/firebaseConfig";
import styles from "./tutor.module.css";

export default function TutorForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setBusy(true);
    setMessage("");

    try {
      await addDoc(collection(db, "privateTutorRegistrations"), {
        name: String(values.name).trim(),
        phone: String(values.phone).trim(),
        email: String(values.email).trim().toLowerCase(),
        topic: String(values.topic || "").trim().slice(0, 1000),
        experience: String(values.experience || "").trim().slice(0, 1000),
        status: "new",
        createdAt: serverTimestamp(),
      });
      form.reset();
      setMessage("Pendaftaran berhasil tersimpan. Kami akan meninjau data Anda dan menghubungi melalui email atau WhatsApp.");
    } catch (error) {
      console.error("Tutor registration insert failed:", error);
      setMessage(error.code === "permission-denied"
        ? "Firestore menolak pendaftaran. Periksa Security Rules yang sudah di-deploy."
        : "Pendaftaran belum dapat disimpan. Periksa koneksi lalu coba kembali.");
    } finally {
      setBusy(false);
    }
  }

  return <form className={styles.form} onSubmit={submit}>
    <label>Nama Lengkap<input name="name" required minLength="2" maxLength="100" /></label>
    <label>Nomor HP / WhatsApp<input name="phone" type="tel" required autoComplete="tel" placeholder="Contoh: +62 812 3456 7890" title="Masukkan nomor dengan 8 sampai 15 digit" /></label>
    <label>Email<input name="email" type="email" required autoComplete="email" /></label>
    <label>Topik atau kebutuhan pembelajaran <span>(opsional)</span><textarea name="topic" rows="3" maxLength="1000" /></label>
    <label>Pengalaman programming <span>(opsional)</span><textarea name="experience" rows="3" maxLength="1000" /></label>
    <button disabled={busy}>{busy ? "Menyimpan pendaftaran…" : "Daftar Private Tutor"}</button>
    {message && <p role="status">{message}</p>}
  </form>;
}
