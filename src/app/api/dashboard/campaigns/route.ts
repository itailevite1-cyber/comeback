import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { isAppleWalletConfigured, pushApplePassUpdates } from '@/lib/wallet/apple';
import { isGoogleWalletConfigured, sendGooglePushMessage } from '@/lib/wallet/google';

type SegmentType = 'ALL' | 'INACTIVE_DAYS' | 'CLOSE_TO_REWARD' | 'BIRTHDAY_MONTH';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role === 'SCANNER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const body = await req.json();
  const segment: SegmentType =
    body.segment === 'INACTIVE_DAYS' ||
    body.segment === 'CLOSE_TO_REWARD' ||
    body.segment === 'BIRTHDAY_MONTH'
      ? body.segment
      : 'ALL';
  const filterDays = Math.max(1, Number(body.filterDays || 14));
  const filterRemainingStamps = Math.max(1, Number(body.filterRemainingStamps || 2));
  const message = String(body.message || '').trim();
  const dryRun = Boolean(body.dryRun);

  const business = await prisma.business.findUnique({
    where: { id: session.businessId },
    include: { programs: { take: 1 } },
  });
  if (!business || business.programs.length === 0) {
    return NextResponse.json({ error: 'Business not found' }, { status: 404 });
  }

  if (!dryRun && (business.status === 'PENDING' || business.status === 'SUSPENDED')) {
    return NextResponse.json(
      { error: 'החשבון עדיין לא מאושר או מוקפא — לא ניתן לשלוח התראות.' },
      { status: 403 }
    );
  }

  const program = business.programs[0];
  const passes = await prisma.walletPass.findMany({
    where: { businessId: session.businessId, programId: program.id },
    include: {
      appleRegistrations: true,
      customer: { select: { birthMonth: true, birthDay: true } },
    },
  });

  const now = Date.now();
  const currentMonth = new Date().getMonth() + 1;
  const matched = passes.filter((p) => {
    if (segment === 'INACTIVE_DAYS') {
      const daysSince = (now - p.lastVisitAt.getTime()) / (1000 * 60 * 60 * 24);
      return daysSince >= filterDays;
    }
    if (segment === 'CLOSE_TO_REWARD') {
      const remaining = program.targetCount - p.currentBalance;
      return remaining > 0 && remaining <= filterRemainingStamps;
    }
    if (segment === 'BIRTHDAY_MONTH') {
      return p.customer.birthMonth === currentMonth;
    }
    return true;
  });

  if (dryRun) {
    return NextResponse.json({ recipientCount: matched.length });
  }

  if (!message) {
    return NextResponse.json({ error: 'יש לכתוב תוכן להודעה.' }, { status: 400 });
  }

  // Update lastPromoMessage and dispatch pushes
  const appleTokens: string[] = [];
  for (const pass of matched) {
    await prisma.walletPass.update({
      where: { id: pass.id },
      data: { lastPromoMessage: message },
    });

    for (const reg of pass.appleRegistrations) {
      appleTokens.push(reg.pushToken);
    }

    if (pass.googleObjectId && isGoogleWalletConfigured()) {
      try {
        await sendGooglePushMessage({
          serialNumber: pass.serialNumber,
          header: business.name,
          body: message,
        });
      } catch (err) {
        console.error('[Google Campaign Push Error]', err);
      }
    }
  }

  if (appleTokens.length > 0 && isAppleWalletConfigured()) {
    try {
      await pushApplePassUpdates(appleTokens);
    } catch (err) {
      console.error('[Apple Campaign Push Error]', err);
    }
  }

  const campaign = await prisma.pushCampaign.create({
    data: {
      businessId: session.businessId,
      message,
      segment,
      filterDays: segment === 'INACTIVE_DAYS' ? filterDays : null,
      filterRemainingStamps: segment === 'CLOSE_TO_REWARD' ? filterRemainingStamps : null,
      recipientCount: matched.length,
    },
  });

  return NextResponse.json({ ok: true, campaign });
}
