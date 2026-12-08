import { COURSE, formatPrice } from "@/lib/course";

const modules = [
  ["Instalasi dan Setup Project Flutter", ["Instal VS Code, Flutter SDK, Android Studio, emulator, dan login Codex", "Buat project Flutter baru dan setup Firebase untuk aplikasi"]],
  ["Fondasi Mobile Modern dan Workflow AI", ["Flutter, Dart, platform target, dan arsitektur aplikasi lintas platform", "Menentukan pengguna, kebutuhan CatSpot, fitur MVP, dan workflow AI bertahap"]],
  ["Setup Flutter dan Perangkat Kerja", ["Memasang Flutter SDK, Android Studio, VS Code, dan Git sesuai platform", "Membaca flutter doctor, mengonfigurasi emulator, dan menjalankan aplikasi contoh"]],
  ["Dasar Dart untuk Aplikasi", ["Variabel, tipe data, fungsi, kondisi, perulangan, dan class", "Null safety, Future/async-await, koleksi, dan parsing JSON"]],
  ["Flutter UI dan Sistem Widget", ["Widget tree, StatelessWidget, StatefulWidget, dan siklus pembaruan UI", "Layout, ThemeData, form, daftar, dan merancang beranda CatSpot"]],
  ["Membangun Fondasi Aplikasi CatSpot", ["Struktur project, routing, screen, dan navigasi aplikasi", "Reusable widget, state antarlayar, debugging, dan iterasi desain dengan AI"]],
  ["Backend Firebase dan Konfigurasi FlutterFire", ["Peran backend, Firebase, Authentication, Firestore, dan Storage", "Membuat project Firebase, konfigurasi platform, serta inisialisasi SDK"]],
  ["Autentikasi dan Profil Pengguna", ["Mendesain alur onboarding dan validasi form registrasi", "Login, logout, profil, reset password, dan penanganan sesi pengguna"]],
  ["Firestore dan Data CatSpot", ["Merancang collection, document, model, dan relasi data", "CRUD, query, filter, pagination, realtime stream, dan empty/loading state"]],
  ["Foto, Firebase Storage, dan Media", ["Image picker, izin perangkat, batas ukuran, dan validasi tipe file", "Upload dengan progress, optimasi, tampilan foto, dan penghapusan data terkait"]],
  ["Peta dan Fitur Berbasis Lokasi", ["GPS, koordinat, izin lokasi, dan konfigurasi Google Maps", "Menampilkan lokasi saat ini, marker, detail lokasi, dan pencarian kucing sekitar"]],
  ["Arsitektur Aplikasi dan State Management", ["Memisahkan UI, domain, dan akses data untuk project yang mudah dirawat", "Repository, feature folders, alur state, dan pengenalan BLoC"]],
  ["Keamanan Firebase dan Perlindungan Data", ["Authentication versus authorization, prinsip least privilege, dan Firestore Rules", "Storage Rules, App Check, validasi sisi server, secret, dan audit keamanan"]],
  ["Notifikasi, Observability, dan Pengujian", ["Firebase Cloud Messaging, izin notifikasi, dan alur token perangkat", "Unit/widget/integration test, Crashlytics, serta analisis error yang terukur"]],
  ["Release, Deployment, dan Publikasi Aplikasi", ["Konfigurasi production, identitas aplikasi, versi, dan Android App Bundle", "Signing aman, persiapan Play Store/iOS, privasi, dan checklist rilis"]],
];

export const FLUTTER_COURSE = {
  id: "flutter-firebase-ai",
  name: "Modern App Development dengan AI",
  description: "Bangun aplikasi CatSpot dari nol hingga siap dirilis dengan Flutter, Firebase, dan AI coding assistant seperti Codex atau Claude Code.",
  price: COURSE.price,
  currency: "IDR",
  freePercent: 50,
  freeModuleCount: 8,
  instructor: { name: "Azhar S", bio: "Full Stack Engineer dengan pengalaman mengembangkan aplikasi mobile, web, dan produk digital." },
  objectives: ["Memahami alur kerja membangun aplikasi mobile dengan Flutter dan AI", "Menghubungkan aplikasi dengan Firebase Authentication, Firestore, dan Storage", "Mengintegrasikan Google Maps dan menyiapkan keamanan aplikasi", "Menguji, membangun APK, dan mengerjakan proyek CatSpot"],
  benefits: ["Ramah untuk pemula", "Alur kerja dibantu AI coding agent", "Latihan membangun aplikasi nyata", "Akses permanen setelah pembelian terverifikasi"],
  modules: modules.map(([title, lessonNames], moduleIndex) => ({
    id: `flutter-modul-${moduleIndex + 1}`,
    title,
    lessons: lessonNames.map((lessonTitle, lessonIndex) => ({
      id: `flutter-${moduleIndex}-${lessonIndex}`,
      title: lessonTitle,
      description: `Pelajari ${lessonTitle.toLowerCase()} dengan materi, praktik, dan prompt AI untuk proyek CatSpot.`,
    })),
  })),
  capstone: {
    title: "Final Project: Build CatSpot",
    description: "Selesaikan aplikasi CatSpot dengan authentication, profil, penemuan dan detail kucing, upload foto, lokasi dan peta, favorit, Firestore, notifikasi, security rules, serta release build Android.",
    criteria: ["Aplikasi berjalan pada emulator atau perangkat", "Register, login, dan logout berfungsi", "Data dan foto tersimpan di Firebase", "Lokasi kucing tampil pada peta", "Fitur utama dapat diuji tanpa error kritis", "Release build Android berhasil dibuat"],
  },
  resources: [
    ["Flutter documentation", "https://docs.flutter.dev/"], ["Dart documentation", "https://dart.dev/guides"],
    ["FlutterFire", "https://firebase.google.com/docs/flutter/setup"], ["Firebase Console", "https://console.firebase.google.com/"],
    ["Google Maps for Flutter", "https://developers.google.com/maps/flutter-package/overview"], ["pub.dev", "https://pub.dev/"],
    ["Flutter BLoC", "https://bloclibrary.dev/"], ["Flutter testing", "https://docs.flutter.dev/testing"],
  ],
  faqs: [
    ["Apakah harus bisa coding?", "Tidak. Course ini dirancang agar pemula dapat mengikuti alur kerja dengan bantuan AI coding agent. Anda tetap akan belajar memahami dan memeriksa hasilnya."],
    ["AI apa yang digunakan?", "Materi dirancang untuk OpenAI Codex atau Claude Code. Ketersediaan produk AI mengikuti akun dan layanan masing-masing."],
    ["Apakah harga course sudah tersedia?", formatPrice()],
    ["Kapan materi premium terbuka?", "Modul setup dan 1–7 tersedia sebagai preview. Modul 8–14 terbuka setelah pembayaran diverifikasi oleh notifikasi server Midtrans."],
  ],
};

export function isFlutterLessonFree(moduleIndex, _lessonIndex) {
  return moduleIndex === 0 || moduleIndex < FLUTTER_COURSE.freeModuleCount;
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
