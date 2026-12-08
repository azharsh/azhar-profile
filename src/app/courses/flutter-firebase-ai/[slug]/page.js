import Link from "next/link";
import { cookies } from "next/headers";
import { FLUTTER_COURSE, getFlutterLesson, isFlutterLessonFree } from "@/lib/flutter-course";
import { FLUTTER_COURSE_CONTENT } from "@/lib/flutter-course-content";
import { formatPrice } from "@/lib/course";
import { firestore, requestUser } from "@/lib/server";
import styles from "../course.module.css";
export default async function LessonPage({params}) {
  const {slug}=await params; const result=getFlutterLesson(slug);
  const setupLessons={"flutter-setup":{title:"Instal VS Code, Flutter SDK, Android Studio, dan emulator",description:"Siapkan perangkat kerja dan toolchain Flutter."},"flutter-setup-project":{title:"Login Codex, Buat Project Flutter, dan Setup Firebase",description:"Mulai aplikasi CatSpot dan hubungkan Firebase."}};
  if(!result&&!setupLessons[slug])return <main className={styles.page}><h1>Pelajaran tidak ditemukan</h1><Link href="/courses/flutter-firebase-ai">Kembali ke course</Link></main>;
  const {moduleIndex,lessonIndex,lesson,module}=result||{moduleIndex:0,lessonIndex:0,lesson:{...setupLessons[slug],id:slug},module:{title:"Instalasi dan Setup Project Flutter"}}; let unlocked=Boolean(setupLessons[slug])||isFlutterLessonFree(moduleIndex);
  if(!unlocked){const jar=await cookies();const user=await requestUser({cookies:jar,headers:new Headers()});if(user){const access=await firestore("GET",`/courseAccess/${user.uid}_${FLUTTER_COURSE.id}`);unlocked=access.values.isPremium===true||access.values.isPremium==="true"||access.values.accessGranted===true||access.values.accessGranted==="true";}}
  return <main className={styles.page}><nav className={styles.nav}><Link href="/courses/flutter-firebase-ai">← Kembali ke course</Link></nav><article className={styles.curriculum}><span className={styles.eyebrow}>{unlocked?setupLessons[slug]?"PERSIAPAN COURSE • FLUTTER":`MODUL ${moduleIndex + 1} • ${module.title}`:"PREMIUM • TERKUNCI"}</span><h1>{lesson.title}</h1><p>{lesson.description}</p>{unlocked?<div className={styles.lessonContent} dangerouslySetInnerHTML={{__html: renderLessonContent(FLUTTER_COURSE_CONTENT[lesson.id])}}/>:<aside className={styles.card}><h2>Pelajaran premium</h2><p>Materi implementasi lengkap tersedia setelah pembayaran course diverifikasi.</p><strong>{formatPrice()}</strong><Link className={styles.primary} href="/courses/flutter-firebase-ai">Beli Full Course</Link></aside>}</article></main>;
}

function renderLessonContent(content) {
  let inCode = false;
  let code = [];
  return content.split("\n").map((line) => {
    if (line.startsWith("```")) {
      if (inCode) {
        const block = `<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`;
        code = [];
        inCode = false;
        return block;
      }
      inCode = true;
      return "";
    }
    if (inCode) {
      code.push(line);
      return "";
    }
    if (line.startsWith("## ")) return `<h2>${escapeHtml(line.slice(3))}</h2>`;
    if (line.startsWith("**") && line.endsWith("**")) return `<h3>${escapeHtml(line.slice(2, -2))}</h3>`;
    if (line.startsWith("> ")) return `<blockquote>${escapeHtml(line.slice(2))}</blockquote>`;
    if (line.startsWith("[")) {
      const match = line.match(/^\- \[([^\]]+)\]\((https:\/\/[^)]+)\)$/);
      return match ? `<p><a href="${match[2]}" target="_blank" rel="noreferrer">${escapeHtml(match[1])} ↗</a></p>` : "";
    }
    if (line.startsWith("- ")) return `<ul><li>${formatInline(line.slice(2))}</li></ul>`;
    if (!line.trim()) return "";
    return `<p>${formatInline(line)}</p>`;
  }).join("");
}

function formatInline(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
