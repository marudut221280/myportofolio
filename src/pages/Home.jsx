import profile from '../assets/profile.jpeg'

export default function Home() {
  return (
    <div className="p-8 font-sans max-w-4xl mx-auto space-y-8 text-gray-800 dark:text-gray-200">
      {/* Profil */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        <img
          src={profile}
          alt="Foto Profil"
          className="w-28 h-28 rounded-full shadow-lg object-cover border-4 border-blue-500"
        />
        <div>
          <h1 className="text-3xl font-bold">Marudut H. Panjaitan</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Web Developer | React, Spring Boot & AI
          </p>
        </div>
      </div>

      {/* Keahlian */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Keahlian</h2>
        <ul className="grid grid-cols-2 gap-2 list-disc list-inside">
          <li>React.js & Frontend</li>
          <li>Java & Spring Boot</li>
          <li>Azure AI & DevOps</li>
          <li>Docker & WSL</li>
        </ul>
      </section>

      {/* Portofolio */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Proyek Portofolio</h2>
        <ul className="space-y-2">
          <li><a href="#" className="text-blue-600 dark:text-blue-400 underline">Website Toko Online</a> – E-commerce sederhana</li>
          <li><a href="#" className="text-blue-600 dark:text-blue-400 underline">Aplikasi Deteksi Konten</a> – Azure Content Safety</li>
          <li><a href="#" className="text-blue-600 dark:text-blue-400 underline">Game Tebak Dadu</a> – Proyek JavaScript</li>
        </ul>
      </section>

      {/* Kontak */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Kontak</h2>
        <p>Email: <a href="mailto:marudut.hizkia.panjaitan@gmail.com" className="text-blue-600 dark:text-blue-400">marudut.hizkia.panjaitan@gmail.com</a></p>
        <p>GitHub: <a href="https://github.com/marudutpanjaitan" target="_blank" className="text-blue-600 dark:text-blue-400">marudutpanjaitan</a></p>
      </section>
    </div>
  )
}
