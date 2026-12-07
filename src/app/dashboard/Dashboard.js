"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { COURSE, formatPrice } from "@/lib/course";
import { FLUTTER_COURSE } from "@/lib/flutter-course";
import styles from "./dashboard.module.css";

function Progress({ value, total }) {
  const percent = total ? Math.min(100, Math.round((value / total) * 100)) : 0;
  return <div className={styles.progressWrap}>
    <div className={styles.progressLabel}><span>Progres belajar</span><b>{percent}%</b></div>
    <div className={styles.progressTrack} role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${percent}%` }} /></div>
    <small>{value} dari {total} pelajaran selesai</small>
  </div>;
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    try {
      const user = JSON.parse(localStorage.getItem("courseUser") || "null");
      if (!user) { location.href = "/login?next=/dashboard"; return; }
      fetch("/api/account", { headers: { authorization: `Bearer ${user.token}` } })
        .then((response) => { if (!response.ok) throw new Error("Data belum dapat dimuat."); return response.json(); })
        .then((account) => { if (active) setData(account); })
        .catch(() => { if (active) setError("Data belum dapat dimuat. Coba muat ulang halaman."); });
    } catch { setError("Sesi masuk tidak valid. Silakan masuk kembali."); }
    return () => { active = false; };
  }, []);

  async function logout() {
    await fetch("/api/auth/session", { method: "DELETE" });
    localStorage.removeItem("courseUser");
    location.href = "/kursus";
  }

  const orders = data ? [...data.orders, ...data.payments] : [];
  const completed = (data?.completedLessons?.length || 0) + (data?.flutterCompletedLessons?.length || 0);

  return <main className={styles.page}>
    <nav className={styles.nav}><Link className={styles.brand} href="/kursus"><span className={styles.brandMark}>A</span> Azhar S <span className={styles.brandSub}>LEARNING</span></Link><div><Link href="/kursus">Jelajahi course</Link><button onClick={logout}>Keluar ↗</button></div></nav>
    <div className={styles.shell}>
      <section className={styles.welcome}>
        <div><span className={styles.kicker}>RUANG BELAJAR PRIBADI</span><h1>Belajar hal baru,<br /><em>bangun sesuatu.</em></h1><p>Semua course dan progres belajarmu dalam satu tempat.</p></div>
        <div className={styles.welcomeArt} aria-hidden="true"><div className={styles.orbit} /><div className={styles.artCard}><span>✳</span><b>IDEA</b><small>→ BUILD → SHIP</small></div><span className={styles.sparkle}>✦</span></div>
      </section>
      {error && <p className={styles.error} role="alert">{error}</p>}
      {!data && !error && <section className={styles.loading}>Menyiapkan ruang belajarmu…</section>}
      {data && <>
        <section className={styles.stats}>
          <article><span className={styles.statIcon}>◉</span><div><small>COURSE AKTIF</small><b>02</b><span>program belajar</span></div></article>
          <article><span className={styles.statIcon}>✓</span><div><small>PELAJARAN SELESAI</small><b>{completed}</b><span>terus bertumbuh</span></div></article>
          <article><span className={styles.statIcon}>✧</span><div><small>STATUS AKUN</small><b>{data.hasAccess || data.flutterHasAccess ? "Premium" : "Learner"}</b><span>siap lanjut belajar</span></div></article>
        </section>
        <section className={styles.courseSection}>
          <div className={styles.sectionHeading}><div><span className={styles.kicker}>LANJUTKAN PERJALANAN</span><h2>Course saya</h2></div><span className={styles.email}>{data.user.email}</span></div>
          <div className={styles.courseGrid}>
            <article className={`${styles.courseCard} ${styles.webCard}`}>
              <div className={styles.courseVisual}><span className={styles.courseTag}>01 / WEB</span><div className={styles.webVisual}><i /><i /><i /><b>&lt;web /&gt;</b></div></div>
              <div className={styles.courseBody}><div className={styles.courseMeta}><span>12 MODUL · NEXT.JS</span><span className={data.hasAccess ? styles.premium : styles.preview}>{data.hasAccess ? "PREMIUM" : "PREVIEW"}</span></div><h3>{COURSE.name}</h3><p>Bangun website modern dengan Next.js, Firebase, dan AI coding assistant.</p><Progress value={data.completedLessons.length} total={24} /><Link className={styles.courseLink} href={data.hasAccess ? (data.lastAccessedLessonId ? `/kursus/${data.lastAccessedLessonId}` : "/kursus") : "/kursus#daftar"}>{data.hasAccess ? "Lanjutkan belajar" : `Mulai belajar · ${formatPrice()}`} <span>↗</span></Link></div>
            </article>
            <article className={`${styles.courseCard} ${styles.appCard}`}>
              <div className={styles.courseVisual}><span className={styles.courseTag}>02 / APP</span><div className={styles.phoneVisual}><div><b>✳</b><i /><i /><i /></div></div><span className={styles.visualGlow} /></div>
              <div className={styles.courseBody}><div className={styles.courseMeta}><span>14 MODUL · FLUTTER</span><span className={data.flutterHasAccess ? styles.premium : styles.preview}>{data.flutterHasAccess ? "PREMIUM" : "PREVIEW"}</span></div><h3>{FLUTTER_COURSE.name}</h3><p>Rancang dan bangun aplikasi mobile CatSpot dari ide hingga siap rilis.</p><Progress value={data.flutterCompletedLessons.length} total={28} /><Link className={styles.courseLink} href={data.flutterHasAccess ? (data.flutterLastAccessedLessonId ? `/courses/flutter-firebase-ai/${data.flutterLastAccessedLessonId}` : "/courses/flutter-firebase-ai") : "/courses/flutter-firebase-ai#kurikulum"}>{data.flutterHasAccess ? "Lanjutkan belajar" : "Lihat course"} <span>↗</span></Link></div>
            </article>
          </div>
        </section>
        <section className={styles.history}><div className={styles.sectionHeading}><div><span className={styles.kicker}>AKTIVITAS AKUN</span><h2>Riwayat pembayaran</h2></div><span className={styles.historyCount}>{orders.length} transaksi</span></div>{orders.length ? <div className={styles.orderList}>{orders.map((order) => <article className={styles.order} key={order.id}><span className={styles.orderIcon}>↗</span><div><b>{order.courseId || "Pembelian course"}</b><small>{order.id}</small></div><span className={styles.orderStatus}>{order.paymentStatus}</span><b className={styles.orderPrice}>{formatPrice(Number(order.amount))}</b></article>)}</div> : <div className={styles.empty}><span>✧</span><b>Belum ada transaksi</b><p>Course yang dibeli akan tercatat di sini.</p></div>}</section>
      </>}
      <footer className={styles.footer}><span>AZHAR S. · KEEP LEARNING, KEEP BUILDING.</span><Link href="/kursus">Semua course ↗</Link></footer>
    </div>
  </main>;
}
