"use client";

import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { auth } from "@/firebase/firebaseConfig";
import styles from "./auth.module.css";

export default function AuthForm({ register = false }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  async function finishSignIn(user) {
    const token = await user.getIdToken();
    const response = await fetch("/api/auth/session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ idToken: token }),
    });
    if (!response.ok) throw new Error("Sesi tidak dapat disiapkan. Silakan coba kembali.");

    localStorage.setItem(
      "courseUser",
      JSON.stringify({
        uid: user.uid,
        email: user.email,
        name: user.displayName || user.email,
        token,
      }),
    );
    location.href = new URLSearchParams(location.search).get("next") || "/dashboard";
  }

  function getErrorMessage(err) {
    if (err.code?.includes("email-already")) return "Email sudah terdaftar. Silakan masuk.";
    if (err.code?.includes("invalid-credential")) return "Email atau kata sandi tidak sesuai.";
    if (err.code === "auth/popup-closed-by-user") return "Jendela Google ditutup sebelum proses selesai.";
    if (err.code === "auth/popup-blocked") return "Popup Google diblokir browser. Izinkan popup lalu coba lagi.";
    if (err.code === "auth/account-exists-with-different-credential") return "Email ini sudah terdaftar dengan metode masuk lain. Masuk menggunakan metode sebelumnya.";
    return err.message || "Tidak dapat memproses akun.";
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    try {
      const credential = register
        ? await createUserWithEmailAndPassword(auth, fd.get("email"), fd.get("password"))
        : await signInWithEmailAndPassword(auth, fd.get("email"), fd.get("password"));
      if (register) await updateProfile(credential.user, { displayName: fd.get("name") });
      await finishSignIn(credential.user);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword() {
    const email = document.querySelector('input[name="email"]')?.value?.trim();
    setError(""); setNotice("");
    if (!email) { setError("Masukkan email Anda terlebih dahulu untuk mengatur ulang kata sandi."); return; }
    setBusy(true);
    try { await sendPasswordResetEmail(auth, email); setNotice("Jika email terdaftar, tautan pengaturan ulang kata sandi akan dikirim."); }
    catch (err) { setError(getErrorMessage(err)); }
    finally { setBusy(false); }
  }

  async function continueWithGoogle() {
    setError(""); setNotice("");
    setBusy(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const credential = await signInWithPopup(auth, provider);
      await finishSignIn(credential.user);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button className={styles.googleButton} type="button" onClick={continueWithGoogle} disabled={busy}>
        <svg aria-hidden="true" viewBox="0 0 48 48" width="20" height="20">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 5)" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.73 6C44.42 38.04 46.98 31.97 46.98 24.55Z" />
          <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z" transform="translate(0 4)" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.88 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
        </svg>
        {busy ? "Memproses…" : "Lanjutkan dengan Google"}
      </button>
      <div className={styles.divider}><span>atau gunakan email</span></div>
      <form className={styles.form} onSubmit={submit}>
        {register && <label>Nama lengkap<input name="name" autoComplete="name" required /></label>}
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        {!register && <button className={styles.resetButton} type="button" onClick={resetPassword} disabled={busy}>Lupa kata sandi?</button>}
        <label>Kata sandi<input name="password" type="password" minLength="6" autoComplete={register ? "new-password" : "current-password"} required /></label>
        {error && <p role="alert">{error}</p>}
        {notice && <p role="status">{notice}</p>}
        <button disabled={busy}>{busy ? "Memproses…" : register ? "Buat Akun" : "Masuk"}</button>
      </form>
    </>
  );
}
