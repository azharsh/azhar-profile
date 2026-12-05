export const COURSE = {
  id: "nextjs-firebase-ai",
  name: "AI Website Development dengan Next.js dan Firebase",
  description: "Bangun website modern dengan Next.js, Firebase, dan AI melalui panduan praktik bertahap.",
  price: process.env.COURSE_PRICE_IDR ? Number(process.env.COURSE_PRICE_IDR) : 50000,
  currency: "IDR",
  freePercent: Math.min(100, Math.max(0, Number(process.env.COURSE_FREE_PERCENT || 50))),
  modules: Array.from({ length: 12 }, (_, index) => ({
    id: `modul-${index + 1}`,
    title: ["Persiapan dan fondasi", "Mengenal Next.js", "Membangun antarmuka", "Komponen dan tata letak", "Dasar Firebase", "Autentikasi pengguna", "Database Firestore", "Fitur AI", "Keamanan aplikasi", "Optimasi dan SEO", "Deployment", "Proyek akhir"][index],
    lessons: [
      { id: `modul-${index + 1}-1`, title: `Tujuan Modul ${index + 1}`, description: "Kenali tujuan dan hasil belajar pada modul ini.", preview: true },
      { id: `modul-${index + 1}-2`, title: `Praktik Modul ${index + 1}`, description: "Terapkan materi melalui latihan membangun website.", preview: false },
    ],
  })),
};
export const isFreeLesson = (moduleIndex, lessonIndex) => moduleIndex * 2 + lessonIndex < Math.round(24 * COURSE.freePercent / 100);
export const formatPrice = (amount = COURSE.price) => Number.isFinite(Number(amount)) && Number(amount) > 0 ? new Intl.NumberFormat("id-ID", { style: "currency", currency: COURSE.currency, maximumFractionDigits: 0 }).format(Number(amount)) : "Harga belum ditentukan";
