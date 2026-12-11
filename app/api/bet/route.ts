// app/api/bet/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { AmbEngine } from '@/lib/amb-engine';
import { BetRequest, BetResponse } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body: BetRequest = await req.json();
    const { userId, amount, gameId, gameType } = body;

    // 1. Ambil data header untuk analisis risiko
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const deviceFp = req.headers.get('x-device-id') || 'default-fp';
    const userAgent = req.headers.get('user-agent') || '';

    // 2. Jalankan Amb Engine
    const riskProfile = AmbEngine.analyze(ip, deviceFp, userAgent);
    AmbEngine.applyToUser(userId, riskProfile);

    if (riskProfile.blocked) {
      return NextResponse.json({
        success: false,
        message: 'Akun Anda diblokir sementara karena aktivitas mencurigakan.',
        riskCheck: riskProfile
      }, { status: 403 });
    }

    // 3. Validasi User & Saldo
    const user = db.getUser(userId);
    if (!user) {
      return NextResponse.json({ error: 'User tidak ditemukan' }, { status: 404 });
    }

    if (user.balance < amount) {
      return NextResponse.json({ error: 'Saldo tidak cukup' }, { status: 400 });
    }

    // 4. Kurangi Saldo
    db.updateUserBalance(userId, -amount);

    // 5. Simulasi Hasil Game (RNG)
    // Ini bisa diganti dengan logika game spesifik (misal: spin reel slot)
    const winChance = 0.45; // 45% peluang menang (house edge 5%)
    const isWin = Math.random() < winChance;
    
    let payout = 0;
    let result: 'WIN' | 'LOSE' = 'LOSE';

    if (isWin) {
      // Misal RTP rata-rata 2x untuk demo
      payout = amount * 2; 
      result = 'WIN';
      db.updateUserBalance(userId, payout);
    }

    // 6. Catat Transaksi
    db.addTransaction({
      userId,
      type: 'BET',
      amount: -amount, // Negatif karena keluar
      status: 'SUCCESS',
      game: gameId,
      metadata: { result, payout }
    });

    if (isWin) {
      db.addTransaction({
        userId,
        type: 'WIN',
        amount: payout,
        status: 'SUCCESS',
        game: gameId
      });
    }

    // Refresh user data untuk response terbaru
    const updatedUser = db.getUser(userId);

    return NextResponse.json({
      success: true,
      transactionId: Math.random().toString(36).substr(2, 9),
      result,
      payout,
      newBalance: updatedUser?.balance || 0,
      riskCheck: { score: riskProfile.score, blocked: riskProfile.blocked }
    });

  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
