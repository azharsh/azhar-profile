import { COURSE, formatPrice } from "@/lib/course";

const modules = [
  ["Introduction to Flutter Development with AI", ["Apa itu Flutter dan AI Coding Assistant", "Workflow pengembangan CatSpot dengan AI"]],
  ["Development Environment Setup", ["Install Flutter, Android Studio, VS Code, dan Git", "Verifikasi environment dan jalankan aplikasi Flutter"]],
  ["Understanding Dart Fundamentals", ["Variables, functions, conditions, dan classes", "Async, null safety, dan JSON untuk CatSpot"]],
  ["Flutter Fundamentals and Widget System", ["Widget, widget tree, dan state", "Layout, theme, dan UI beranda CatSpot"]],
  ["Building Your First Flutter Application", ["Membuat proyek dan struktur aplikasi CatSpot", "Screens, navigasi, komponen reusable, dan debugging AI"]],
  ["Understanding Firebase and Backend Services", ["Backend, Firebase, dan layanan yang digunakan CatSpot", "Membuat proyek Firebase dan konfigurasi FlutterFire"]],
  ["User Authentication with Firebase", ["Konsep autentikasi dan Firebase Authentication", "Register, login, profil, reset password, dan sesi pengguna"]],
  ["Cloud Firestore and Database Management", ["Collection, document, dan model data CatSpot", "CRUD, query, filtering, dan realtime updates"]],
  ["Firebase Storage and Image Upload", ["Storage, image picker, dan validasi gambar", "Upload, optimasi, tampilkan, dan hapus foto"]],
  ["Maps and Location Integration", ["GPS, koordinat, izin lokasi, dan Google Maps", "Lokasi terkini, marker kucing, dan pencarian sekitar"]],
  ["Application Architecture and State Management", ["Separation of concerns dan state aplikasi", "Repository pattern, feature structure, dan BLoC"]],
  ["Firebase Security and Application Protection", ["Authentication, authorization, dan Security Rules", "Storage Rules, App Check, secret, dan audit keamanan"]],
  ["Push Notifications and Testing", ["Firebase Cloud Messaging dan notifikasi", "Unit, widget, integration testing, dan Crashlytics"]],
  ["Build, Deployment, and Publishing", ["Konfigurasi aplikasi dan release build Android", "Signing, Play Store, iOS, dan production checklist"]],
];

export const FLUTTER_COURSE = {
  id: "flutter-firebase-ai",
  name: "Flutter + Firebase Development with AI",
  description: "Bangun aplikasi CatSpot dari nol hingga siap dirilis dengan Flutter, Firebase, dan AI coding assistant seperti Codex atau Claude Code.",
  price: COURSE.price,
  currency: "IDR",
  freePercent: 50,
  freeModuleCount: 7,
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
    ["Kapan materi premium terbuka?", "Modul 1–7 tersedia sebagai preview. Modul 8–14 terbuka setelah pembayaran diverifikasi oleh notifikasi server Midtrans."],
  ],
};

export function isFlutterLessonFree(moduleIndex, _lessonIndex) {
  return moduleIndex < FLUTTER_COURSE.freeModuleCount;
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
