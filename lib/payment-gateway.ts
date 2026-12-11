// lib/payment-gateway.ts

export interface PaymentProvider {
  id: string;
  name: string;
  type: 'e-wallet' | 'bank' | 'credit_card';
  fee: number; // Persentase biaya admin
}

export const providers: PaymentProvider[] = [
  { id: 'gopay', name: 'GoPay', type: 'e-wallet', fee: 0.5 },
  { id: 'ovo', name: 'OVO', type: 'e-wallet', fee: 0.5 },
  { id: 'dana', name: 'Dana', type: 'e-wallet', fee: 0.5 },
  { id: 'bca', name: 'BCA Virtual Account', type: 'bank', fee: 1.0 },
  { id: 'mandiri', name: 'Mandiri VA', type: 'bank', fee: 1.0 },
];

export async function processDeposit(providerId: string, amount: number, userId: string) {
  // Simulasi delay jaringan
  await new Promise(resolve => setTimeout(resolve, 1000));

  const provider = providers.find(p => p.id === providerId);
  if (!provider) throw new Error('Provider tidak ditemukan');

  const fee = (amount * provider.fee) / 100;
  const totalPaid = amount + fee;

  // Simulasi sukses pembayaran (95% chance sukses)
  const isSuccess = Math.random() > 0.05;

  if (!isSuccess) {
    return {
      success: false,
      message: 'Pembayaran gagal diverifikasi oleh bank.',
      transactionId: Math.random().toString(36).substr(2, 9)
    };
  }

  return {
    success: true,
    transactionId: Math.random().toString(36).substr(2, 9),
    data: {
      finalAmount: amount,
      fee,
      totalPaid,
      providerName: provider.name
    }
  };
}
