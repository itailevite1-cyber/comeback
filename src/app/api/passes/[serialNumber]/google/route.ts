import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createGoogleSaveUrl, isGoogleWalletConfigured } from '@/lib/wallet/google';
import { getAppUrl, getPassWithDesign } from '@/lib/wallet/sync';
import { getCycleReward } from '@/lib/program-helpers';

export async function GET(
  _req: Request,
  context: { params: Promise<{ serialNumber: string }> }
) {
  if (!isGoogleWalletConfigured()) {
    return NextResponse.json(
      { error: 'Google Wallet עדיין לא מוגדר בשרת (חסרים מפתחות ב-env).' },
      { status: 400 }
    );
  }

  const { serialNumber } = await context.params;
  const data = await getPassWithDesign(serialNumber);
  if (!data) {
    return NextResponse.json({ error: 'כרטיס לא נמצא.' }, { status: 404 });
  }

  const { pass, selectedDesign } = data;
  const cycleReward = getCycleReward(pass.program, pass.totalRedeemed);
  const { saveUrl, objectId } = await createGoogleSaveUrl({
    businessSlug: pass.business.slug,
    businessName: pass.business.name,
    programName: pass.program.name,
    rewardTitle: cycleReward.rewardTitle,
    bgColor: selectedDesign.bgColor,
    logoUrl: selectedDesign.logoUrl?.startsWith('https://') ? selectedDesign.logoUrl : null,
    serialNumber: pass.serialNumber,
    customerName: pass.customer.fullName,
    currentBalance: pass.currentBalance,
    targetCount: cycleReward.targetCount,
    appUrl: getAppUrl(),
    location:
      pass.business.latitude != null && pass.business.longitude != null
        ? { latitude: pass.business.latitude, longitude: pass.business.longitude }
        : null,
  });

  if (pass.googleObjectId !== objectId) {
    await prisma.walletPass.update({
      where: { id: pass.id },
      data: { googleObjectId: objectId },
    });
  }

  return NextResponse.json({ saveUrl });
}
