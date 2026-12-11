// app/api/bet/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { AmbEngine } from '@/lib/amb-engine';

// Simulasi Database
const users = {
  user1: { balance: 1000000, id: 'user1' }, // Rp 1.000.000
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, amount, game, odds } = body;
    
    // 1. Ambil data dari header (simulasi IP dan Device ID)
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const deviceFingerprint = req.headers.get('x-device-id') || 'default-fp';

    // 2. Jalankan Amb Engine
    const riskProfile = AmbEngine.analyzeRisk(ip, deviceFingerprint);
    
    if (riskProfile.isBlocked) {
      return NextResponse.json(
        { error: 'Terdeteksi aktivitas mencurigakan', riskScore: riskProfile.riskScore },
        { status: 403 }
      );
    }

    // 3. Validasi User & Saldo
    const user = users[userId];
    if (!user) {
      return NextResponse.json({ error: 'User tidak ditemukan' }, { status: 404 });
    }

    if (user.balance < amount) {
      return NextResponse.json({ error: 'Saldo tidak cukup' }, { status: 400 });
    }

    // 4. Simulasi Payment Gateway Sandbox
    // Dalam realita, ini akan memanggil API Stripe/PayPal
    const paymentSuccess = await simulatePaymentGateway(amount, userId);
    
    if (!paymentSuccess) {
      return NextResponse.json({ error: 'Pembayaran gagal' }, { status: 500 });
    }

    // 5. Proses Taruhan
    user.balance -= amount;
    
    // Simulasi hasil permainan (50% menang)
    const isWin = Math.random() > 0.5;
    let winnings = 0;
    
    if (isWin) {
      winnings = Math.floor(amount * odds);
      user.balance += winnings;
    }

    return NextResponse.json({
      success: true,
      transactionId: Math.random().toString(36).substr(2, 9),
      result: isWin ? 'MENANG' : 'KALAH',
      winnings,
      newBalance: user.balance,
      riskProfile: { score: riskProfile.riskScore, blocked: riskProfile.isBlocked }
    });

  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Sandbox Payment Gateway Simulator
async function simulatePaymentGateway(amount: number, userId: string): Promise<boolean> {
  // Simulasi delay jaringan
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Logika sederhana: Selalu sukses kecuali jumlah ganjil (untuk demo error)
  if (amount % 2 !== 0) return false;
  
  console.log(`[SANDBOX] Pembayaran ${amount} dari ${userId} berhasil disetujui.`);
  return true;
}
