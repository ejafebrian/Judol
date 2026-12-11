// app/dashboard/slot/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const symbols = ['🍒', '🍋', '🍇', '💎', '7️⃣'];

export default function SlotPage() {
  const [reels, setReels] = useState(['❓', '❓', '❓']);
  const [spinning, setSpinning] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const spin = async () => {
    if (spinning) return;
    setSpinning(true);
    setMessage('');

    // Animasi spin sederhana
    const interval = setInterval(() => {
      setReels([
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)]
      ]);
    }, 100);

    setTimeout(async () => {
      clearInterval(interval);
      
      // Hasil akhir
      const finalReels = [
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)]
      ];
      setReels(finalReels);
      setSpinning(false);

      // Cek kemenangan sederhana (3 simbol sama)
      if (finalReels[0] === finalReels[1] && finalReels[1] === finalReels[2]) {
        setMessage('🎉 JACKPOT! Anda Menang!');
      } else {
        setMessage('Coba lagi!');
      }
    }, 2000);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-gray-800 rounded-xl shadow-2xl mt-10">
      <h2 className="text-2xl font-bold text-center mb-6 text-yellow-400">🎰 Super Slots</h2>
      
      <div className="flex justify-center gap-2 mb-6 bg-black p-4 rounded-lg border-4 border-yellow-600">
        {reels.map((symbol, i) => (
          <div key={i} className="w-16 h-16 flex items-center justify-center text-4xl bg-gray-200 rounded shadow-inner">
            {symbol}
          </div>
        ))}
      </div>

      <button
        onClick={spin}
        disabled={spinning}
        className="w-full py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg disabled:opacity-50 transition-colors"
      >
        {spinning ? 'Memutar...' : 'PUTAR (Rp 10.000)'}
      </button>

      {message && (
        <p className={`text-center mt-4 font-bold ${message.includes('Menang') ? 'text-green-400' : 'text-gray-400'}`}>
          {message}
        </p>
      )}
    </div>
  );
}
