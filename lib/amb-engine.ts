// lib/amb-engine.ts
import { User } from '@/types';

interface RiskProfile {
  score: number;
  blocked: boolean;
  reason?: string;
}

export class AmbEngine {
  /**
   * Menganalisis risiko berdasarkan konteks request
   */
  static analyze(ip: string, deviceFingerprint: string, userAgent: string): RiskProfile {
    let score = 10; // Base score
    let reasons: string[] = [];

    // 1. Cek IP Anomali
    if (ip.startsWith('192.168.') || ip === '127.0.0.1') {
      score += 5; // Localhost/Internal
    } else {
      // Simulasi deteksi proxy/vpn sederhana
      if (Math.random() > 0.9) {
        score += 20;
        reasons.push("Potential Proxy Detected");
      }
    }

    // 2. Device Fingerprint Duplikat
    // Dalam realita, kita cek ke database jika fingerprint ini sudah dipakai user lain
    // Di sini kita simulasikan risiko tinggi jika fingerprint "aneh"
    if (deviceFingerprint.length < 10) {
      score += 15;
      reasons.push("Weak Device Fingerprint");
    }

    // 3. User Agent Analysis
    if (userAgent.includes('Bot') || userAgent.includes('Headless')) {
      score += 30;
      reasons.push("Automated Client Detected");
    }

    const isBlocked = score > 80;
    
    return {
      score,
      blocked: isBlocked,
      reason: reasons.length > 0 ? reasons.join(', ') : undefined
    };
  }

  /**
   * Update profil risiko user di database
   */
  static applyToUser(userId: string, profile: RiskProfile) {
    // Import db secara dinamis atau gunakan singleton pattern
    // Untuk simplicity, kita asumsikan ada fungsi global update
    console.log(`[AMB ENGINE] User ${userId} Risk Score: ${profile.score}, Blocked: ${profile.blocked}`);
    // Di implementasi nyata, panggil db.updateRiskScore(userId, profile.score)
  }
}
