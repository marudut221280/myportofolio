import { Link, useLocation } from 'react-router-dom'
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid'

export default function Navbar({ darkMode, setDarkMode }) {
  const location = useLocation()
  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Proyek', path: '/projects' },
    { name: 'Tentang', path: '/about' },
    { name: 'Kontak', path: '/contact' }
  ]

  return (
    <nav className="bg-blue-600 dark:bg-gray-800 text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold">Marudut Panjaitan</h1>
      <div className="flex items-center space-x-4">
        {navLinks.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`hover:underline ${location.pathname === link.path ? 'font-semibold underline' : ''}`}
          >
            {link.name}
          </Link>
        ))}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-blue-500 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? (
            <SunIcon className="h-5 w-5 text-yellow-400" />
          ) : (
            <MoonIcon className="h-5 w-5 text-gray-200" />
          )}
        </button>
      </div>
    </nav>
  )
}
