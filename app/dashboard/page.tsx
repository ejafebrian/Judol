// app/dashboard/page.tsx
import BetSlip from '@/components/BetSlip';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <header className="w-full max-w-4xl p-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-yellow-400">🎰 Royal Casino</h1>
        <div className="bg-gray-800 px-4 py-2 rounded-full">
          <span className="text-sm">Balance:</span>
          <span className="ml-2 font-bold text-green-400">IDR 1,000,000</span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl px-4">
        <BetSlip />
        
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>Powered by Amb Engine™ | Secure Sandbox Payments</p>
          <p>Lisensi: Virtual Gaming License #88291</p>
        </div>
      </main>
    </div>
  );
}
