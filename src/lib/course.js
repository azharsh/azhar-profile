const moduleContent = [
  ["Mengenal Website dan Cara Kerjanya", ["Frontend, backend, database, dan teknologi course", "Alur kerja AI dan final project portal berita"]],
  ["Mengenal AI Coding dan Teknik Prompting", ["Codex, Claude Code, dan prompt yang baik", "Master prompt dan workflow aman bersama AI"]],
  ["Persiapan Development Environment", ["VS Code, Node.js, npm, dan Git", "GitHub, AI coding assistant, dan pemeriksaan environment"]],
  ["Membuat Website Pertama dengan AI", ["Mengenal Next.js dan membuat project App Router", "Menjalankan website serta memahami struktur project"]],
  ["Mendesain Website Menggunakan Prompt", ["Komponen dan design system portal berita", "Membuat desain responsive dan memberi feedback visual"]],
  ["Memahami Next.js Tanpa Coding Manual", ["Routing, component, state, dan API", "Server/client serta menganalisis project Next.js"]],
  ["Membangun Fitur Website Menggunakan AI", ["Daftar artikel dan detail artikel", "Search, filter, pagination, dan pemeriksaan fitur"]],
  ["Setup Firebase dan Integrasi Next.js", ["Membuat Firebase project dan Web App", "Environment variables dan integrasi SDK Firebase"]],
  ["Database Firestore dan CRUD", ["Firestore, struktur artikel, dan operasi CRUD", "Security Rules dan akses artikel portal berita"]],
  ["Authentication dan Admin Dashboard", ["Login admin dengan Firebase Authentication", "Dashboard, CRUD artikel, dan hak akses admin"]],
  ["Firebase Storage, SEO, dan Security", ["Upload gambar artikel dengan Firebase Storage", "SEO metadata, sitemap, robots, dan keamanan"]],
  ["Testing, Debugging, dan Deployment", ["Testing, audit final, dan debugging dengan AI", "Environment production, Vercel, dan custom domain"]],
];

export const COURSE = {
  id: "nextjs-firebase-ai",
  name: "Membangun Website dengan Next.js + Firebase Menggunakan AI",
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

export const isFreeLesson = (moduleIndex, lessonIndex) => moduleIndex * 2 + lessonIndex < Math.round(24 * COURSE.freePercent / 100);
export const formatPrice = (amount = COURSE.price) => Number.isFinite(Number(amount)) && Number(amount) > 0 ? new Intl.NumberFormat("id-ID", { style: "currency", currency: COURSE.currency, maximumFractionDigits: 0 }).format(Number(amount)) : "Harga belum ditentukan";
