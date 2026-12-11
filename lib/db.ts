// lib/db.ts
import { User, Transaction } from '@/types';

// State Global
let users: Record<string, User> = {
  'admin_01': {
    id: 'admin_01',
    username: 'SuperAdmin',
    email: 'admin@judol.com',
    balance: 999999999999,
    riskScore: 5,
    isBlocked: false,
    role: 'admin',
    lastLogin: new Date()
  },
  'user_01': {
    id: 'user_01',
    username: 'PlayerOne',
    email: 'player@example.com',
    balance: 1000000, // Rp 1 Juta
    riskScore: 10,
    isBlocked: false,
    role: 'user',
    lastLogin: new Date()
  }
};

let transactions: Transaction[] = [];

export const db = {
  getUser: (id: string) => users[id] || null,
  
  createUser: (data: Partial<User>) => {
    const newUser: User = {
      id: `user_${Date.now()}`,
      username: data.username || '',
      email: data.email || '',
      balance: 0,
      riskScore: 10,
      isBlocked: false,
      role: 'user',
      lastLogin: new Date()
    };
    users[newUser.id] = newUser;
    return newUser;
  },

  updateUserBalance: (id: string, amount: number): boolean => {
    if (!users[id]) return false;
    users[id].balance += amount;
    return true;
  },

  addTransaction: (tx: Omit<Transaction, 'id' | 'timestamp'>): Transaction => {
    const newTx: Transaction = {
      ...tx,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date()
    };
    transactions.unshift(newTx);
    return newTx;
  },

  getTransactions: (userId: string) => 
    transactions.filter(t => t.userId === userId),

  getAllUsers: () => Object.values(users),
  
  updateRiskScore: (userId: string, score: number) => {
    if (users[userId]) {
      users[userId].riskScore = score;
      users[userId].isBlocked = score > 80;
    }
  }
};
