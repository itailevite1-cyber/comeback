import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import type { RewardTier } from '@/lib/program-helpers';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role === 'SCANNER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const rawTiers = Array.isArray(body.tiers) ? body.tiers : [];
    const tiers: RewardTier[] = rawTiers
      .map((t: { targetCount?: number; rewardTitle?: string }, idx: number) => ({
        cycle: idx + 1,
        targetCount: Math.min(30, Math.max(2, Number(t.targetCount || 10))),
        rewardTitle: String(t.rewardTitle || '').trim(),
      }))
      .filter((t: RewardTier) => t.rewardTitle.length > 0);

    if (tiers.length === 0) {
      return NextResponse.json({ error: 'יש להגדיר לפחות מתנה אחת.' }, { status: 400 });
    }

    const program = await prisma.loyaltyProgram.findFirst({
      where: { businessId: session.businessId },
    });
    if (!program) {
      return NextResponse.json({ error: 'Program not found' }, { status: 404 });
    }

    await prisma.loyaltyProgram.update({
      where: { id: program.id },
      data: {
        rewardTitle: tiers[0].rewardTitle,
        targetCount: tiers[0].targetCount,
        rewardTiers: tiers as unknown as object,
      },
    });

    return NextResponse.json({ ok: true, tiers });
  } catch (err) {
    console.error('[Rewards Update Error]', err);
    return NextResponse.json({ error: 'שגיאה בשמירת המתנות.' }, { status: 500 });
  }
}
