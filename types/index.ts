// types/index.ts

export interface User {
  id: string;
  username: string;
  email: string;
  balance: number; // Dalam Rupiah
  riskScore: number;
  isBlocked: boolean;
  role: 'user' | 'admin';
  lastLogin: Date;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'DEPOSIT' | 'BET' | 'WIN' | 'WITHDRAW';
  amount: number;
  status: 'PENDING' | 'SUCCESS' | 'FAILED';
  provider?: string; // Nama payment gateway
  timestamp: Date;
  metadata?: any;
}

export interface GameProvider {
  id: string;
  name: string;
  category: 'slot' | 'live' | 'sports' | 'togel';
  games: Game[];
}

export interface Game {
  id: string;
  name: string;
  providerId: string;
  rtp: number; // Return to Player %
  volatility: 'low' | 'medium' | 'high';
  image: string;
}

export interface BetRequest {
  userId: string;
  gameId: string;
  amount: number;
  gameType: string;
  options?: any; // Opsional, tergantung jenis game
}

export interface BetResponse {
  success: boolean;
  transactionId: string;
  result?: 'WIN' | 'LOSE' | 'PUSH';
  payout?: number;
  newBalance: number;
  riskCheck?: { score: number; blocked: boolean };
  }
