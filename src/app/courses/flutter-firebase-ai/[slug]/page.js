import Link from "next/link";
import { cookies } from "next/headers";
import { FLUTTER_COURSE, getFlutterLesson, isFlutterLessonFree } from "@/lib/flutter-course";
import { FLUTTER_COURSE_CONTENT } from "@/lib/flutter-course-content";
import { formatPrice } from "@/lib/course";
import { firestore, requestUser } from "@/lib/server";
import LessonProgress from "@/app/kursus/LessonProgress";
import styles from "../course.module.css";
export default async function LessonPage({params}) {
  const {slug}=await params; const result=getFlutterLesson(slug);
  if(!result)return <main className={styles.page}><h1>Pelajaran tidak ditemukan</h1><Link href="/courses/flutter-firebase-ai">Kembali ke course</Link></main>;
  const {moduleIndex,lessonIndex,lesson,module}=result; let unlocked=isFlutterLessonFree(moduleIndex,lessonIndex);
  if(!unlocked){const jar=await cookies();const user=await requestUser({cookies:jar,headers:new Headers()});if(user){const access=await firestore("GET",`/courseAccess/${user.uid}_${FLUTTER_COURSE.id}`);unlocked=access.values.isPremium===true||access.values.isPremium==="true"||access.values.accessGranted===true||access.values.accessGranted==="true";}}
  return <main className={styles.page}><nav className={styles.nav}><Link href="/courses/flutter-firebase-ai">← Kembali ke course</Link></nav><article className={styles.curriculum}><span className={styles.eyebrow}>{unlocked?module.title:"PREMIUM • TERKUNCI"}</span><h1>{lesson.title}</h1><p>{lesson.description}</p>{unlocked?<div className={styles.module}><p>{FLUTTER_COURSE_CONTENT[lesson.id]}</p><LessonProgress lessonId={lesson.id} courseId={FLUTTER_COURSE.id}/></div>:<aside className={styles.card}><h2>Pelajaran premium</h2><p>Pelajaran ini mencakup panduan praktik lengkap dan prompt AI. Materi akan tersedia setelah pembayaran course diverifikasi.</p><strong>{formatPrice()}</strong><Link className={styles.primary} href="/courses/flutter-firebase-ai">Beli Full Course</Link></aside>}</article></main>;
}
