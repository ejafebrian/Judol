// app/admin/page.tsx
import { db } from '@/lib/db';

export default function AdminDashboard() {
  const users = db.getAllUsers();
  
  // Ambil beberapa transaksi terakhir (mock)
  const recentTransactions = [
    { id: 'tx_001', user: 'user_01', amount: 100000, type: 'BET', date: new Date().toISOString() },
    { id: 'tx_002', user: 'user_01', amount: 200000, type: 'WIN', date: new Date().toISOString() },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-white">Admin Dashboard</h1>

      {/* Statistik Singkat */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-800 p-4 rounded shadow">
          <h3 className="text-gray-400">Total Users</h3>
          <p className="text-2xl font-bold">{users.length}</p>
        </div>
        <div className="bg-gray-800 p-4 rounded shadow">
          <h3 className="text-gray-400">Active Sessions</h3>
          <p className="text-2xl font-bold">12</p>
        </div>
        <div className="bg-gray-800 p-4 rounded shadow">
          <h3 className="text-gray-400">System Status</h3>
          <p className="text-2xl font-bold text-green-500">Online</p>
        </div>
      </div>

      {/* Tabel User */}
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow mb-8">
        <table className="w-full text-left">
          <thead className="bg-gray-700 text-gray-300">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Username</th>
              <th className="p-4">Balance</th>
              <th className="p-4">Risk Score</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b border-gray-700 hover:bg-gray-750">
                <td className="p-4">{user.id}</td>
                <td className="p-4">{user.username}</td>
                <td className="p-4">Rp {user.balance.toLocaleString()}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${user.riskScore > 50 ? 'bg-red-500' : 'bg-green-500'}`}>
                    {user.riskScore}
                  </span>
                </td>
                <td className="p-4">
                  {user.isBlocked ? (
                    <span className="text-red-400 font-bold">BLOCKED</span>
                  ) : (
                    <span className="text-green-400">Active</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Riwayat Transaksi Terakhir */}
      <div className="bg-gray-800 rounded-lg p-4 shadow">
        <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
        <ul className="space-y-2">
          {recentTransactions.map(tx => (
            <li key={tx.id} className="flex justify-between p-2 bg-gray-700 rounded">
              <span>{tx.user}</span>
              <span className={tx.type === 'WIN' ? 'text-green-400' : 'text-red-400'}>
                {tx.type}: Rp {tx.amount.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
        }
