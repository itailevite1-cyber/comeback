import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { syncPassToWallets } from '@/lib/wallet/sync';
import { getCycleReward } from '@/lib/program-helpers';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'יש להתחבר לסורק תחילה.' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const serialNumber = String(body.serialNumber || '').trim();
    const action = body.action === 'REDEEM' ? 'REDEEM' : 'EARN';
    const amount = Math.max(1, Math.min(20, Number(body.amount || 1)));
    const idempotencyKey = String(body.idempotencyKey || '').trim();

    if (!serialNumber || !idempotencyKey) {
      return NextResponse.json({ error: 'חסרים נתוני סריקה.' }, { status: 400 });
    }

    const existingTx = await prisma.stampTransaction.findUnique({
      where: { idempotencyKey },
    });
    if (existingTx) {
      return NextResponse.json({ duplicate: true, message: 'הפעולה כבר בוצעה.' });
    }

    const pass = await prisma.walletPass.findUnique({
      where: { serialNumber },
      include: { program: true, business: true },
    });

    if (!pass || pass.businessId !== session.businessId) {
      return NextResponse.json({ error: 'כרטיס לא תקין או לא שייך לעסק.' }, { status: 403 });
    }

    if (pass.business.status === 'PENDING') {
      return NextResponse.json(
        { error: 'החשבון עדיין ממתין לאישור מנהל המערכת.' },
        { status: 403 }
      );
    }

    if (pass.business.status === 'SUSPENDED') {
      return NextResponse.json(
        { error: 'המנוי של העסק מוקפא — לא ניתן לבצע ניקובים.' },
        { status: 403 }
      );
    }

    // Cooldown guard for EARN
    if (action === 'EARN' && pass.program.cooldownSeconds > 0) {
      const lastEarn = await prisma.stampTransaction.findFirst({
        where: { passId: pass.id, type: 'EARN' },
        orderBy: { createdAt: 'desc' },
      });
      if (lastEarn) {
        const diffSec = (Date.now() - lastEarn.createdAt.getTime()) / 1000;
        if (diffSec < pass.program.cooldownSeconds) {
          const waitSec = Math.ceil(pass.program.cooldownSeconds - diffSec);
          return NextResponse.json(
            { error: `מניעת סריקה כפולה: המתן ${waitSec} שניות לפני הניקוב הבא.` },
            { status: 429 }
          );
        }
      }
    }

    const cycleReward = getCycleReward(pass.program, pass.totalRedeemed);

    if (action === 'REDEEM' && pass.currentBalance < cycleReward.targetCount) {
      return NextResponse.json(
        { error: 'הלקוח עדיין לא הגיע לכמות הנדרשת למימוש ההטבה.' },
        { status: 400 }
      );
    }

    const delta = action === 'REDEEM' ? -cycleReward.targetCount : amount;

    const updated = await prisma.$transaction(async (tx) => {
      await tx.stampTransaction.create({
        data: {
          businessId: session.businessId,
          passId: pass.id,
          staffUserId: session.staffUserId,
          type: action,
          delta,
          idempotencyKey,
        },
      });

      return tx.walletPass.update({
        where: { id: pass.id },
        data: {
          currentBalance: { increment: delta },
          ...(action === 'REDEEM' ? { totalRedeemed: { increment: 1 } } : {}),
          lastVisitAt: new Date(),
        },
      });
    });

    const walletSync = await syncPassToWallets(serialNumber);

    return NextResponse.json({
      ok: true,
      currentBalance: updated.currentBalance,
      targetCount: pass.program.targetCount,
      walletSync,
    });
  } catch (err) {
    console.error('[Scanner Transact Error]', err);
    return NextResponse.json({ error: 'שגיאה בעדכון הניקוב.' }, { status: 500 });
  }
}
