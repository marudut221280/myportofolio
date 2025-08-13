// src/pages/Contact.jsx
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Sementara: tampilkan notifikasi. Nanti bisa hubungkan ke backend / layanan email.
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 3500)
  }

  return (
    <div className="p-8 max-w-3xl mx-auto transition-colors duration-300">
      <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">Kontak</h1>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        Ingin bekerja sama atau bertanya? Isi form di bawah atau hubungi via email.
      </p>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm space-y-4">
        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Nama</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-white"
            placeholder="Nama Anda"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-white"
            placeholder="email@domain.com"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Pesan</label>
          <textarea
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-white"
            placeholder="Tulis pesanmu..."
          />
        </div>

        <div className="flex items-center justify-between">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded" type="submit">
            Kirim Pesan
          </button>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            atau email langsung: <a href="mailto:marudut.hizkia.panjaitan@gmail.com" className="text-blue-600 dark:text-blue-400">marudut.hizkia.panjaitan@gmail.com</a>
          </div>
        </div>

        {sent && (
          <div className="mt-3 text-green-600 dark:text-green-400">
            ✅ Terima kasih — pesan Anda telah dikirim (simulasi).
          </div>
        )}
      </form>
    </div>
  )
}
