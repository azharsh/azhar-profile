import "server-only";
export const COURSE_CONTENT = Object.fromEntries(Array.from({ length: 12 }, (_, index) => [
  `modul-${index + 1}`,
  {
    [`modul-${index + 1}-1`]: "Dalam pelajaran ini, kita akan menyiapkan tujuan belajar dan memahami konsep inti melalui contoh sederhana.",
    [`modul-${index + 1}-2`]: "Materi premium: ikuti instruksi praktik, susun komponen, hubungkan layanan Firebase, lalu uji hasilnya. Prompt AI: bantu saya mengembangkan fitur ini secara bertahap dan jelaskan setiap keputusan teknis.",
  },
]));
