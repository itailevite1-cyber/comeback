import { prisma } from '@/lib/prisma';
import { isAppleWalletConfigured, pushApplePassUpdates } from './apple';
import { isGoogleWalletConfigured, updateGooglePassBalance } from './google';

export function getAppUrl(): string {
  const pub = process.env.NEXT_PUBLIC_APP_URL || '';
  if (pub && !pub.includes('localhost')) return pub.replace(/\/$/, '');
  if (process.env.URL) return process.env.URL.replace(/\/$/, '');
  return (pub || 'http://localhost:3005').replace(/\/$/, '');
}

export async function getPassWithDesign(serialNumber: string) {
  const pass = await prisma.walletPass.findUnique({
    where: { serialNumber },
    include: {
      customer: true,
      business: true,
      program: {
        include: {
          designOptions: true,
        },
      },
      appleRegistrations: true,
    },
  });

  if (!pass) return null;

  const selectedDesign =
    pass.program.designOptions.find((d) => d.isSelected) ??
    pass.program.designOptions[0] ?? {
      bgColor: '#1E1B18',
      accentColor: '#D4A373',
      textColor: '#FFFFFF',
      stampIcon: 'coffee',
      logoUrl: null,
    };

  return { pass, selectedDesign };
}

export async function syncPassToWallets(serialNumber: string) {
  const data = await getPassWithDesign(serialNumber);
  if (!data) return { apple: null, google: null };

  const { pass } = data;
  const appUrl = getAppUrl();

  const results: { apple: unknown; google: unknown } = { apple: null, google: null };

  const pushTokens = pass.appleRegistrations.map((r) => r.pushToken);
  if (pushTokens.length > 0 && isAppleWalletConfigured()) {
    try {
      results.apple = await pushApplePassUpdates(pushTokens);
    } catch (err) {
      console.error('[Apple APNs Sync Error]', err);
      results.apple = { error: true };
    }
  }

  if (pass.googleObjectId && isGoogleWalletConfigured()) {
    try {
      results.google = await updateGooglePassBalance({
        serialNumber: pass.serialNumber,
        currentBalance: pass.currentBalance,
        targetCount: pass.program.targetCount,
        appUrl,
      });
    } catch (err) {
      console.error('[Google Sync Error]', err);
      results.google = { error: true };
    }
  }

  return results;
}
