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

  return NextResponse.json({ business });
}
