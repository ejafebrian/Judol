// app/page.tsx
import Link from 'next/link';
import { providers } from '@/lib/payment-gateway';

const categories = [
  { id: 'slot', name: 'Slot Gacor', icon: '🎰', color: 'bg-purple-600' },
  { id: 'live', name: 'Live Casino', icon: '🃏', color: 'bg-red-600' },
  { id: 'sports', name: 'Sportsbook', icon: '⚽', color: 'bg-green-600' },
  { id: 'togel', name: 'Togel', icon: '🔢', color: 'bg-blue-600' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-950">
        <h1 className="text-2xl font-bold text-yellow-400">👑 Royal Judol</h1>
        <div className="space-x-4">
          <Link href="/login" className="px-4 py-2 bg-gray-800 rounded hover:bg-gray-700">Login</Link>
          <Link href="/register" className="px-4 py-2 bg-yellow-500 text-black font-bold rounded hover:bg-yellow-400">Daftar</Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="p-8 text-center bg-gradient-to-b from-gray-900 to-gray-800">
        <h2 className="text-4xl font-bold mb-4">Selamat Datang di Situs Judi Terpercaya</h2>
        <p className="mb-6 text-gray-400">Mainkan ribuan game dari provider terbaik dunia.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          {providers.map(p => (
            <span key={p.id} className="px-3 py-1 bg-gray-800 rounded-full text-sm border border-gray-700">
              {p.name}
            </span>
          ))}
        </div>
      </section>

      {/* Game Categories */}
      <section className="p-8 max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold mb-6">Pilih Kategori Game</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(cat => (
            <Link 
              key={cat.id} 
              href={`/dashboard/${cat.id}`} 
              className={`${cat.color} p-6 rounded-lg shadow-lg hover:scale-105 transition-transform cursor-pointer`}
            >
              <div className="text-4xl mb-2">{cat.icon}</div>
              <h4 className="text-xl font-bold">{cat.name}</h4>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="p-4 text-center text-gray-600 text-sm border-t border-gray-800">
        © 2024 Royal Judol. All rights reserved. Licensed under Virtual Gaming Authority.
      </footer>
    </div>
  );
}
