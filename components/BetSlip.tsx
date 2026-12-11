// components/BetSlip.tsx
'use client';

import { useState } from 'react';

export default function BetSlip() {
  const [betAmount, setBetAmount] = useState('');
  const [odds, setOdds] = useState(2.0);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleBet = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/bet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-forwarded-for': '192.168.1.100', // Simulasi IP
          'x-device-id': 'device-abc-123'      // Simulasi Device ID
        },
        body: JSON.stringify({
          userId: 'user1',
          amount: parseInt(betAmount),
          game: 'Roulette',
          odds
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ error: 'Terjadi kesalahan' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded shadow-lg max-w-md mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Place Your Bet</h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Jumlah Taruhan (IDR)</label>
        <input
          type="number"
          value={betAmount}
          onChange={(e) => setBetAmount(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Min: 1000"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Odds (Multiplier)</label>
        <input
          type="number"
          value={odds}
          onChange={(e) => setOdds(parseFloat(e.target.value))}
          className="w-full p-2 border rounded"
          step="0.1"
        />
      </div>

      <button
        onClick={handleBet}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Processing...' : 'BET NOW'}
      </button>

      {result && (
        <div className={`mt-4 p-3 rounded ${result.error ? 'bg-red-100' : 'bg-green-100'}`}>
          <p><strong>Status:</strong> {result.result || result.error}</p>
          {result.winnings > 0 && <p><strong>Winnings:</strong> IDR {result.winnings.toLocaleString()}</p>}
          <p><strong>New Balance:</strong> IDR {result.newBalance?.toLocaleString()}</p>
          {result.riskProfile && (
            <p className="text-xs mt-2 text-gray-600">
              Risk Score: {result.riskProfile.score} | Blocked: {result.riskProfile.blocked}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
