import { NextResponse } from 'next/server';
import { buildApplePassBuffer, isAppleWalletConfigured } from '@/lib/wallet/apple';
import { getAppUrl, getPassWithDesign } from '@/lib/wallet/sync';
import { getCycleReward } from '@/lib/program-helpers';

export async function GET(
  _req: Request,
  context: { params: Promise<{ serialNumber: string }> }
) {
  if (!isAppleWalletConfigured()) {
    return NextResponse.json(
      { error: 'Apple Wallet עדיין לא מוגדר בשרת (חסרות תעודות ב-env).' },
      { status: 400 }
    );
  }

  try {
    const { serialNumber } = await context.params;
    const data = await getPassWithDesign(serialNumber);
    if (!data) {
      return NextResponse.json({ error: 'כרטיס לא נמצא.' }, { status: 404 });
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
        'Content-Disposition': `attachment; filename="${pass.serialNumber}.pkpass"`,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[Apple Pass Error]', err);
    return NextResponse.json(
      {
        error: message,
        diag: {
          wwdrB64Len: process.env.APPLE_WWDR_CERT_BASE64?.length ?? 0,
          certB64Len: process.env.APPLE_SIGNER_CERT_BASE64?.length ?? 0,
          keyB64Len: process.env.APPLE_SIGNER_KEY_BASE64?.length ?? 0,
        },
      },
      { status: 500 }
    );
  }
}
