import { COURSE, formatPrice, isFreeLesson } from "@/lib/course";

const modules = [
  ["Pengenalan AI App Development", ["Cara belajar membangun aplikasi dengan AI", "Menyiapkan alur kerja Codex dan Claude Code"]],
  ["Instalasi Development Tools", ["Memahami Flutter dan alat pengembang", "Menyiapkan Flutter, Android Studio, dan perangkat"]],
  ["Membuat Aplikasi Flutter dengan AI", ["Membuat proyek Flutter pertama", "Mendesain halaman aplikasi lewat prompt bertahap"]],
  ["Konfigurasi Firebase", ["Membuat proyek Firebase", "Menghubungkan Flutter dengan Firebase"]],
  ["Firebase Authentication", ["Memilih metode autentikasi", "Membangun alur daftar dan masuk dengan AI"]],
  ["Cloud Firestore", ["Merancang koleksi dan dokumen", "Menyimpan serta membaca data aplikasi"]],
  ["Firebase Storage", ["Menyiapkan penyimpanan file", "Mengunggah dan menampilkan gambar"]],
  ["Integrasi Google Maps", ["Menyiapkan Google Maps Platform", "Menambahkan peta dan penanda lokasi"]],
  ["Keamanan Aplikasi", ["Memahami aturan akses Firestore", "Memvalidasi dan mengamankan data pengguna"]],
  ["GitHub dan Version Control", ["Membuat repository GitHub", "Mengelola perubahan dan meminta bantuan AI"]],
  ["Testing dan Debugging", ["Membaca error Flutter dan Firebase", "Meminta AI menganalisis serta memperbaiki bug"]],
  ["Membangun APK dan Publikasi", ["Menyiapkan build Android", "Membuat APK dan memahami proses publikasi"]],
  ["Advanced AI Prompting", ["Prompt engineering untuk perubahan multi-file", "Meninjau hasil AI dan mencegah regresi"]],
  ["Proyek Akhir: CatSpot", ["Menyusun kebutuhan aplikasi CatSpot", "Membangun dan merilis CatSpot secara bertahap"]],
];

export const FLUTTER_COURSE = {
  id: "flutter-firebase-ai",
  name: "Flutter + Firebase Development with AI",
  description: "Belajar membangun aplikasi mobile dengan Flutter dan Firebase menggunakan AI coding agent seperti OpenAI Codex atau Claude Code, tanpa perlu menulis kode secara manual.",
  price: COURSE.price,
  currency: "IDR",
  freePercent: 50,
  instructor: { name: "Azhar S", bio: "Full Stack Engineer dengan pengalaman mengembangkan aplikasi mobile, web, dan produk digital." },
  objectives: ["Memahami alur kerja membangun aplikasi mobile dengan Flutter dan AI", "Menghubungkan aplikasi dengan Firebase Authentication, Firestore, dan Storage", "Mengintegrasikan Google Maps dan menyiapkan keamanan aplikasi", "Menguji, membangun APK, dan mengerjakan proyek CatSpot"],
  benefits: ["Ramah untuk pemula", "Alur kerja dibantu AI coding agent", "Latihan membangun aplikasi nyata", "Akses permanen setelah pembelian terverifikasi"],
  modules: modules.map(([title, lessonNames], moduleIndex) => ({
    id: `flutter-modul-${moduleIndex}`,
    title,
    lessons: lessonNames.map((lessonTitle, lessonIndex) => ({
      id: `flutter-${moduleIndex}-${lessonIndex}`,
      title: lessonTitle,
      description: `Pelajari ${lessonTitle.toLowerCase()} melalui demonstrasi dan panduan praktik yang terstruktur.`,
    })),
  })),
  faqs: [
    ["Apakah harus bisa coding?", "Tidak. Course ini dirancang agar pemula dapat mengikuti alur kerja dengan bantuan AI coding agent. Anda tetap akan belajar memahami hasil dan keputusan yang dibuat AI."],
    ["AI apa yang digunakan?", "Materi dirancang untuk OpenAI Codex atau Claude Code. Ketersediaan produk AI mengikuti akun dan layanan masing-masing."],
    ["Apakah harga course sudah tersedia?", formatPrice()],
    ["Kapan materi premium terbuka?", "Setelah pembayaran diverifikasi oleh notifikasi server Midtrans."],
  ],
};

export function isFlutterLessonFree(moduleIndex, lessonIndex) {
  return isFreeLesson(moduleIndex, lessonIndex);
}

export function getFlutterLesson(slug) {
  for (let moduleIndex = 0; moduleIndex < FLUTTER_COURSE.modules.length; moduleIndex++) {
    const lessonIndex = FLUTTER_COURSE.modules[moduleIndex].lessons.findIndex((lesson) => lesson.id === slug);
    if (lessonIndex >= 0) {
      return { moduleIndex, lessonIndex, module: FLUTTER_COURSE.modules[moduleIndex], lesson: FLUTTER_COURSE.modules[moduleIndex].lessons[lessonIndex] };
    }
  }
  return null;
}
