import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { syncPassToWallets } from '@/lib/wallet/sync';

export async function POST(
  _req: Request,
  context: { params: Promise<{ serialNumber: string }> }
) {
  try {
    const { serialNumber } = await context.params;
    const pass = await prisma.walletPass.findUnique({
      where: { serialNumber },
      include: { business: true },
    });

    if (!pass) {
      return NextResponse.json({ error: 'כרטיס לא נמצא.' }, { status: 404 });
    }

    if (!pass.business.googleReviewUrl) {
      return NextResponse.json({ error: 'הטבת ביקורת אינה מופעלת בעסק זה.' }, { status: 400 });
    }

    if (pass.reviewBonusClaimed) {
      return NextResponse.json({ error: 'כבר קיבלת את ניקוב הבונוס עבור ביקורת.' }, { status: 409 });
    }

    const updated = await prisma.$transaction(async (tx) => {
      await tx.stampTransaction.create({
        data: {
          businessId: pass.businessId,
          passId: pass.id,
          type: 'EARN',
          delta: 1,
          idempotencyKey: `review-${pass.id}`,
          note: 'בונוס ביקורת גוגל',
        },
      });

      return tx.walletPass.update({
        where: { id: pass.id },
        data: {
          currentBalance: { increment: 1 },
          reviewBonusClaimed: true,
          lastVisitAt: new Date(),
        },
      });
    });

    await syncPassToWallets(serialNumber);

    return NextResponse.json({
      ok: true,
      currentBalance: updated.currentBalance,
    });
  } catch (err) {
    console.error('[Review Bonus Error]', err);
    return NextResponse.json({ error: 'שגיאה בקבלת הבונוס.' }, { status: 500 });
  }
}
