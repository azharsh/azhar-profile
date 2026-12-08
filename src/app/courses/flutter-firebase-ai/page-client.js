"use client";
import { useState } from "react";
import Link from "next/link";
import { FLUTTER_COURSE, isFlutterLessonFree } from "@/lib/flutter-course";
import { formatPrice } from "@/lib/course";
import styles from "./course.module.css";
import FlutterTutorForm from "./tutor-form";

export default function FlutterCoursePage() {
  const [paymentMessage, setPaymentMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function buyCourse() {
    const user = JSON.parse(localStorage.getItem("courseUser") || "null");
    if (!user) { location.href = "/login?next=/courses/flutter-firebase-ai"; return; }
    setBusy(true); setPaymentMessage("Menyiapkan pembayaran…");
    try {
      const response = await fetch("/api/payments/midtrans/create", { method: "POST", headers: { authorization: `Bearer ${user.token}`, "content-type": "application/json" }, body: JSON.stringify({ courseId: FLUTTER_COURSE.id }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Pembayaran belum dapat dibuat.");
      const live = result.production === true;
      const script = document.createElement("script");
      script.src = live ? "https://app.midtrans.com/snap/snap.js" : "https://app.sandbox.midtrans.com/snap/snap.js";
      script.setAttribute("data-client-key", process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "");
      script.onerror = () => setPaymentMessage("Checkout belum dapat dimuat. Periksa koneksi lalu coba kembali.");
      script.onload = () => window.snap.pay(result.token, {
        onSuccess: () => { setPaymentMessage("Pembayaran diterima. Kami sedang menunggu verifikasi Midtrans."); pollPayment(result.orderId, user.token); },
        onPending: () => { setPaymentMessage("Pembayaran menunggu penyelesaian. Status akan diperbarui otomatis."); pollPayment(result.orderId, user.token); },
        onError: () => setPaymentMessage("Pembayaran belum berhasil. Silakan coba kembali."),
        onClose: () => setPaymentMessage("Checkout ditutup. Anda dapat melanjutkan pembayaran kapan saja."),
      });
      document.body.appendChild(script);
    } catch (error) { setPaymentMessage(error.message); }
    finally { setBusy(false); }
  }
  async function pollPayment(orderId, token) {
    for (let attempt = 0; attempt < 12; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, 2500));
      const response = await fetch(`/api/payments/midtrans/status?orderId=${encodeURIComponent(orderId)}`, { headers: { authorization: `Bearer ${token}` } });
      const result = await response.json();
      if (result.accessGranted) { setPaymentMessage("Pembayaran terverifikasi. Akses premium Anda sudah aktif."); return; }
      if (["deny", "cancel", "expire", "refund", "partial_refund", "failure"].includes(result.paymentStatus)) { setPaymentMessage(`Status pembayaran: ${result.paymentStatus}.`); return; }
    }
    setPaymentMessage("Pembayaran masih diproses. Akses akan aktif otomatis setelah notifikasi Midtrans diverifikasi.");
  }
  return <main className={styles.page}>
    <nav className={styles.nav}><Link href="/" className={styles.brand}>AZHAR S <span>PORTFOLIO</span></Link><div><Link href="/dashboard">Dashboard</Link><Link href="/privatetutor">Private tutoring</Link><Link href="/login?next=/courses/flutter-firebase-ai">Masuk</Link></div></nav>
    <section className={styles.hero}><div><span className={styles.eyebrow}>COURSE ONLINE • PEMULA</span><h1>{FLUTTER_COURSE.name}</h1><p>{FLUTTER_COURSE.description}</p><div className={styles.pills}><span>Flutter + Firebase</span><span>Codex atau Claude Code</span><span>{FLUTTER_COURSE.freePercent}% preview gratis</span></div><a className={styles.primary} href="#kurikulum">Jelajahi kurikulum</a></div><aside className={styles.card}><span className={styles.badge}>KURSUS PREMIUM</span><h2>Bangun aplikasi mobile dengan AI</h2><p>Ikuti panduan praktik dari instalasi hingga proyek CatSpot.</p><ul>{FLUTTER_COURSE.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul><strong>{formatPrice()}</strong><button onClick={buyCourse} disabled={busy}>{busy ? "Menyiapkan…" : "Buy Full Course"}</button><small>Checkout aman melalui Midtrans.</small>{paymentMessage && <p role="status">{paymentMessage}</p>}</aside></section>
    <section className={styles.curriculum}><div><span className={styles.eyebrow}>HASIL PEMBELAJARAN</span><h2>Setelah course, Anda akan bisa</h2></div><div className={styles.objectives}>{FLUTTER_COURSE.objectives.map((objective) => <article className={styles.module} key={objective}>✓ &nbsp;{objective}</article>)}</div></section>
    <section className={styles.curriculum} id="kurikulum"><div><span className={styles.eyebrow}>KURIKULUM</span><h2>15 modul dari persiapan hingga CatSpot</h2><p>Modul setup dan 1–7 tersedia sebagai preview gratis. Modul 8–14 membahas implementasi lengkap dan tersedia untuk peserta premium.</p></div>{FLUTTER_COURSE.modules.map((mod, mi) => <details key={mod.id} className={styles.module}><summary><b>Modul {mi + 1}: {mod.title}</b></summary>{mi === 0 && [["flutter-setup", "Instal VS Code, Flutter SDK, Android Studio, dan emulator", "Setup toolchain Flutter sesuai platform."], ["flutter-setup-project", "Login Codex, Buat Project Flutter, dan Setup Firebase", "Buat CatSpot dan hubungkan Firebase."]].map(([id, title, description]) => <Link key={id} className={styles.lesson} href={`/courses/flutter-firebase-ai/${id}`}><span>▶</span><div><b>{title}</b><small>{description}</small></div><em>Setup gratis</em></Link>)}{mod.lessons.map((lesson, li) => { const free = isFlutterLessonFree(mi, li); return <Link key={lesson.id} className={styles.lesson} href={`/courses/flutter-firebase-ai/${lesson.id}`}><span>{free ? "▶" : "🔒"}</span><div><b>{lesson.title}</b><small>{lesson.description}</small></div><em>{free ? "Preview gratis" : "Premium"}</em></Link>; })}</details>)}<article className={styles.module}><h3>{FLUTTER_COURSE.capstone.title}</h3><p>{FLUTTER_COURSE.capstone.description}</p><ul>{FLUTTER_COURSE.capstone.criteria.map((criterion) => <li key={criterion}>{criterion}</li>)}</ul></article></section>
    <section className={styles.curriculum}><span className={styles.eyebrow}>MANFAAT COURSE</span><div className={styles.objectives}>{FLUTTER_COURSE.benefits.map((benefit) => <article className={styles.module} key={benefit}>{benefit}</article>)}</div><article className={styles.module}><h2>Instruktur</h2><h3>{FLUTTER_COURSE.instructor.name}</h3><p>{FLUTTER_COURSE.instructor.bio}</p></article></section>
    <section className={styles.curriculum}><span className={styles.eyebrow}>FAQ</span>{FLUTTER_COURSE.faqs.map(([question, answer]) => <details key={question} className={styles.module}><summary><b>{question}</b></summary><p>{answer}</p></details>)}</section>
    <section className={styles.curriculum}><span className={styles.eyebrow}>RESOURCES</span><h2>Dokumentasi dan developer tools</h2><div className={styles.objectives}>{FLUTTER_COURSE.resources.map(([label, url]) => <article className={styles.module} key={label}><a href={url} target="_blank" rel="noreferrer">{label} ↗</a></article>)}</div></section>
    <section className={styles.tutoring}><div><span className={styles.eyebrow}>PRIVATE TUTORING</span><h2>Need Personal Guidance?</h2><p>Want to learn Flutter and Firebase with personal guidance? Register for a private tutoring session and I will contact you directly.</p></div><FlutterTutorForm /></section>
  </main>;
}
