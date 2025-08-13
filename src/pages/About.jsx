// src/pages/About.jsx
export default function About() {
  return (
    <div className="p-8 max-w-4xl mx-auto transition-colors duration-300">
      <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">Tentang Saya</h1>

      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Halo — saya <span className="font-semibold">Marudut H. Panjaitan</span>, seorang Web Developer
          yang berfokus pada <span className="font-medium">React.js</span> di frontend, <span className="font-medium">Java Spring Boot</span> di backend,
          dan integrasi solusi AI di cloud (terutama Azure).
        </p>

        <h2 className="text-xl font-semibold mt-4 mb-2 text-gray-800 dark:text-gray-100">Pengalaman Singkat</h2>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4">
          <li>Freelance — membangun website & aplikasi untuk UMKM dan klien startup.</li>
          <li>Backend / API — membuat RESTful API menggunakan Spring Boot.</li>
          <li>AI Integration — prototipe menggunakan layanan AI cloud (moderation, NLP).</li>
        </ul>

        <h2 className="text-xl font-semibold mt-4 mb-2 text-gray-800 dark:text-gray-100">Minat</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Saya suka mengeksplorasi teknologi baru, berkontribusi pada proyek kecil, dan membuat solusi
          yang membantu pengguna nyata. Di luar teknis, saya menikmati membaca buku teknologi dan ngopi.
        </p>
      </div>
    </div>
  )
}
