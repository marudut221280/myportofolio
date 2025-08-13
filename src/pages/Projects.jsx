// src/pages/Projects.jsx
export default function Projects() {
  const projects = [
    {
      title: 'Website Toko Online',
      desc: 'E-commerce sederhana dengan React, Tailwind, dan integrasi pembayaran (mock).',
      tags: ['React', 'Tailwind', 'Node.js'],
      link: '#'
    },
    {
      title: 'Aplikasi Deteksi Konten',
      desc: 'Sistem moderasi konten menggunakan Azure Content Safety (prototipe).',
      tags: ['Azure', 'React', 'Python'],
      link: '#'
    },
    {
      title: 'Game Tebak Dadu',
      desc: 'Game interaktif berbasis JavaScript untuk belajar logika dan probabilitas.',
      tags: ['JavaScript', 'HTML', 'CSS'],
      link: '#'
    }
  ]

  return (
    <div className="p-8 max-w-5xl mx-auto transition-colors duration-300">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Proyek Portofolio</h1>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, idx) => (
          <article
            key={idx}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">{p.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">{p.desc}</p>

            <div className="flex flex-wrap gap-2 mt-4">
              {p.tags.map((t, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={p.link}
              className="inline-block mt-4 text-blue-600 dark:text-blue-400 hover:underline"
              aria-label={`Lihat detail ${p.title}`}
            >
              Lihat Detail →
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
