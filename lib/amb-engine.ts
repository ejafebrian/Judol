// lib/amb-engine.ts

interface UserRiskProfile {
  userId: string;
  ipHash: string;
  deviceFingerprint: string;
  riskScore: number; // 0-100
  isBlocked: boolean;
}

const riskProfiles = new Map<string, UserRiskProfile>();

export class AmbEngine {
  /**
   * Analisis risiko berdasarkan IP dan Device Fingerprint
   */
  static analyzeRisk(ip: string, deviceFingerprint: string): UserRiskProfile {
    const ipHash = this.hashString(ip);
    const key = `${ipHash}-${deviceFingerprint}`;
    
    if (riskProfiles.has(key)) {
      return riskProfiles.get(key)!;
    }

    // Logika sederhana: Jika IP sama tapi device berbeda, risiko tinggi
    let riskScore = 10;
    const existingProfiles = Array.from(riskProfiles.values()).filter(p => p.ipHash === ipHash);
    
    if (existingProfiles.length > 0) {
      riskScore += 50; // Duplicate IP
    }

    const profile: UserRiskProfile = {
      userId: Math.random().toString(36).substr(2, 9),
      ipHash,
      deviceFingerprint,
      riskScore,
      isBlocked: riskScore > 80
    };

    riskProfiles.set(key, profile);
    return profile;
  }

  private static hashString(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash |= 0;
    }
    return Math.abs(hash).toString();
  }

  static getProfile(userId: string): UserRiskProfile | undefined {
    return Array.from(riskProfiles.values()).find(p => p.userId === userId);
  }
}
