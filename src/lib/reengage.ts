import { prisma } from '@/lib/prisma';
import { isAppleWalletConfigured, pushApplePassUpdates } from '@/lib/wallet/apple';
import { isGoogleWalletConfigured, sendGooglePushMessage } from '@/lib/wallet/google';

export async function runAutoReengageJob() {
  const businesses = await prisma.business.findMany({
    where: {
      status: { in: ['ACTIVE', 'TRIAL'] },
      autoReengageEnabled: true,
    },
    include: {
      programs: { take: 1 },
    },
  });

  const now = new Date();
  let totalNotified = 0;
  const details: { businessId: string; businessName: string; count: number }[] = [];

  for (const biz of businesses) {
    const program = biz.programs[0];
    if (!program) continue;

    const days = Math.max(1, biz.autoReengageDays || 14);
    const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    const message =
      biz.autoReengageMessage?.trim() ||
      `התגעגענו! עברו כבר ${days} ימים מהביקור האחרון שלך ב-${biz.name} — מחכה לך פינוק בהצגת הכרטיס!`;

    const passes = await prisma.walletPass.findMany({
      where: {
        businessId: biz.id,
        programId: program.id,
        lastVisitAt: { lte: cutoff },
      },
      include: { appleRegistrations: true },
    });

    // Only notify once per inactivity cycle (lastAutoReengageAt is null or older than lastVisitAt)
    const eligible = passes.filter(
      (p) => !p.lastAutoReengageAt || p.lastAutoReengageAt.getTime() < p.lastVisitAt.getTime()
    );

    if (eligible.length === 0) continue;

    const appleTokens: string[] = [];
    for (const pass of eligible) {
      await prisma.walletPass.update({
        where: { id: pass.id },
        data: {
          lastPromoMessage: message,
          lastAutoReengageAt: now,
        },
      });

      for (const reg of pass.appleRegistrations) {
        appleTokens.push(reg.pushToken);
      }

      if (pass.googleObjectId && isGoogleWalletConfigured()) {
        try {
          await sendGooglePushMessage({
            serialNumber: pass.serialNumber,
            header: biz.name,
            body: message,
          });
        } catch (err) {
          console.error('[AutoReengage Google Push Error]', err);
        }
      }
    }

    if (appleTokens.length > 0 && isAppleWalletConfigured()) {
      await pushApplePassUpdates(Array.from(new Set(appleTokens)));
    }

    await prisma.pushCampaign.create({
      data: {
        businessId: biz.id,
        message: `[אוטומטי · ${days} ימים] ${message}`,
        segment: 'INACTIVE_DAYS',
        filterDays: days,
        recipientCount: eligible.length,
      },
    });

    totalNotified += eligible.length;
    details.push({ businessId: biz.id, businessName: biz.name, count: eligible.length });
  }

  return { ok: true, totalNotified, businessesChecked: businesses.length, details };
}
