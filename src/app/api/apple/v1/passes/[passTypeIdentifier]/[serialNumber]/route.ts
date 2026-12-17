import { NextResponse } from 'next/server';
import { buildApplePassBuffer, isAppleWalletConfigured } from '@/lib/wallet/apple';
import { getAppUrl, getPassWithDesign } from '@/lib/wallet/sync';
import { getCycleReward } from '@/lib/program-helpers';

export async function GET(
  req: Request,
  context: { params: Promise<{ passTypeIdentifier: string; serialNumber: string }> }
) {
  if (!isAppleWalletConfigured()) {
    return new NextResponse(null, { status: 500 });
  }

  const { serialNumber } = await context.params;
  const authHeader = req.headers.get('authorization') || '';

  const data = await getPassWithDesign(serialNumber);
  if (!data || authHeader !== `ApplePass ${data.pass.authToken}`) {
    return new NextResponse(null, { status: 401 });
  }

  const { pass, selectedDesign } = data;
  const cycleReward = getCycleReward(pass.program, pass.totalRedeemed);
  const buffer = await buildApplePassBuffer({
    serialNumber: pass.serialNumber,
    authToken: pass.authToken,
    customerName: pass.customer.fullName,
    businessName: pass.business.name,
    rewardTitle: cycleReward.rewardTitle,
    currentBalance: pass.currentBalance,
    targetCount: cycleReward.targetCount,
    bgColor: selectedDesign.bgColor,
    accentColor: selectedDesign.accentColor,
    textColor: selectedDesign.textColor,
    appUrl: getAppUrl(),
    promoMessage: pass.lastPromoMessage,
    logoUrl: selectedDesign.logoUrl,
    stampIcon: selectedDesign.stampIcon,
    location:
      pass.business.latitude != null && pass.business.longitude != null
        ? {
            latitude: pass.business.latitude,
            longitude: pass.business.longitude,
            relevantText: pass.business.geofenceMessage,
          }
        : null,
  });

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'application/vnd.apple.pkpass',
      'Last-Modified': pass.updatedAt.toUTCString(),
    },
  });
}
