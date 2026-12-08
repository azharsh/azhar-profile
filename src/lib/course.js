const moduleContent = [
  ["Instalasi dan Setup Project Next.js", ["Instal VS Code, Node.js LTS, Git, dan login Codex di VS Code", "Buat project Next.js, jalankan lokal, dan hubungkan Firebase"]],
  ["Fondasi Web dan Alur Kerja dengan AI", ["Frontend, backend, database, dan perjalanan sebuah halaman web", "Ruang lingkup portal berita, pengguna, fitur inti, dan alur kerja AI"]],
  ["AI Coding Assistant dan Prompt Engineering", ["Memilih Codex atau Claude Code serta menyusun prompt berkonteks", "Master prompt, tugas bertahap, review perubahan, dan penggunaan AI yang aman"]],
  ["Menyiapkan Perangkat Development", ["Memasang VS Code, Node.js, npm, Git, dan memeriksa versinya", "GitHub, coding assistant, terminal, dan diagnosis environment"]],
  ["Membangun Website Pertama dengan Next.js", ["Mengenal React dan membuat project Next.js App Router", "Menjalankan website, memahami struktur folder, dan mengubah halaman pertama"]],
  ["UI, Design System, dan Responsive Design", ["Menyusun layout editorial, komponen reusable, warna, dan tipografi", "Membuat desain mobile-first serta meninjau tampilan dengan feedback visual"]],
  ["Konsep Next.js untuk Membangun Fitur", ["Route, page, layout, komponen, props, state, dan interaksi", "Server dan Client Components, API, serta membaca alur data project"]],
  ["Membuat Pengalaman Membaca Artikel", ["Menyusun homepage, daftar artikel, kategori, dan detail artikel", "Search, filter, pagination, empty state, dan pemeriksaan navigasi"]],
  ["Firebase dan Integrasi dengan Next.js", ["Membuat Firebase project, mendaftarkan aplikasi web, dan memilih layanan", "Environment variables, inisialisasi SDK, dan verifikasi koneksi Firebase"]],
  ["Firestore, Model Data, dan Operasi CRUD", ["Collection, document, model artikel, query, dan indeks dasar", "Membuat, membaca, mengubah, menghapus data, serta merancang Security Rules"]],
  ["Authentication dan Dashboard Admin", ["Login, logout, sesi pengguna, dan perlindungan route admin", "Ringkasan dashboard, CRUD artikel, status draft/published, dan pemeriksaan role"]],
  ["Upload Media, SEO, dan Keamanan", ["Firebase Storage, validasi file, progress upload, dan gambar artikel", "Metadata, sitemap, robots, validasi input, Rules, dan perlindungan secret"]],
  ["Quality Check, Debugging, dan Deployment", ["Skenario pengujian, audit responsif, membaca error, dan debugging bersama AI", "Build production, environment Vercel, domain, dan checklist pasca-deploy"]],
];

export const COURSE = {
  id: "nextjs-firebase-ai",
  name: "Modern Web Development dengan AI",
  description: "Bangun website portal berita dengan CMS admin menggunakan Next.js, Firebase, dan AI coding assistant melalui panduan bertahap untuk pemula.",
  price: 250000,
  currency: "IDR",
  freePercent: Math.min(100, Math.max(0, Number(process.env.COURSE_FREE_PERCENT || 50))),
  modules: moduleContent.map(([title, lessons], index) => ({
    id: `modul-${index + 1}`,
    title,
    lessons: lessons.map((lessonTitle, lessonIndex) => ({
      id: `modul-${index + 1}-${lessonIndex + 1}`,
      title: lessonTitle,
      description: `Pelajari ${lessonTitle.toLowerCase()} untuk membangun portal berita dengan Next.js dan Firebase.`,
    })),
  })),
  finalProject: {
    title: "Membangun Website Portal Berita",
    description: "Website artikel dengan homepage, kategori, pencarian, detail artikel, dashboard admin, Firebase, SEO, dan deployment.",
    publicFeatures: ["Homepage dan featured articles", "Latest articles dan navigasi kategori", "Search dan detail artikel", "Related articles dan responsive design", "SEO metadata"],
    adminFeatures: ["Login admin dan dashboard overview", "Create, edit, dan delete artikel", "Status draft dan published", "Upload gambar dan logout"],
    criteria: ["Website dapat diakses online", "Artikel, detail, search, dan filter berfungsi", "Admin dapat login dan mengelola artikel", "Upload gambar dan penyimpanan Firebase berfungsi", "Security Rules telah diperiksa", "Website responsive dan memiliki metadata SEO"],
  },
};

export const isFreeLesson = (moduleIndex, lessonIndex) => moduleIndex === 0 || moduleIndex * 2 + lessonIndex - 2 < Math.round(24 * COURSE.freePercent / 100);
export const formatPrice = (amount = COURSE.price) => Number.isFinite(Number(amount)) && Number(amount) > 0 ? new Intl.NumberFormat("id-ID", { style: "currency", currency: COURSE.currency, maximumFractionDigits: 0 }).format(Number(amount)) : "Harga belum ditentukan";
