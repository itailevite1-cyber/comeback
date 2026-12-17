import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const business = await prisma.business.findUnique({
    where: { id: session.businessId },
    include: {
      programs: {
        include: { designOptions: { orderBy: { createdAt: 'asc' } } },
        take: 1,
      },
      customers: {
        include: {
          walletPasses: { take: 1 },
        },
        orderBy: { createdAt: 'desc' },
        take: 100,
      },
      staffUsers: {
        select: { id: true, name: true, emailOrPhone: true, role: true, isActive: true },
        orderBy: { createdAt: 'asc' },
      },
      pushCampaigns: {
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
      _count: {
        select: { customers: true, transactions: true },
      },
    },
  });

  if (!business) {
    return NextResponse.json({ error: 'Business not found' }, { status: 404 });
  }

  const earnTransactions = await prisma.stampTransaction.findMany({
    where: { businessId: session.businessId, type: 'EARN' },
    select: { delta: true, idempotencyKey: true },
  });

  const itemPrice = business.programs[0]?.itemPrice ?? 0;
  const totalEarnedStamps = earnTransactions.reduce((sum, t) => sum + t.delta, 0);
  const repeatEarnedStamps = earnTransactions
    .filter((t) => !t.idempotencyKey.startsWith('join-'))
    .reduce((sum, t) => sum + t.delta, 0);

  return NextResponse.json({
    business,
    revenueStats: {
      itemPrice,
      totalEarnedStamps,
      repeatEarnedStamps,
      estimatedRevenue: Math.round(totalEarnedStamps * itemPrice),
      repeatRevenue: Math.round(repeatEarnedStamps * itemPrice),
    },
  });
}
