import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { decryptForAdmin, encryptForAdmin, hashSecret } from '@/lib/auth';

function isAdminAuthorized(req: Request): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false;
  return req.headers.get('x-admin-secret') === secret;
}

export async function GET(req: Request) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'סיסמת אדמין שגויה.' }, { status: 401 });
  }

  const businesses = await prisma.business.findMany({
    include: {
      programs: {
        include: { designOptions: true },
        take: 1,
      },
      staffUsers: {
        where: { role: 'OWNER' },
        select: { id: true, name: true, emailOrPhone: true, encryptedPassword: true },
        take: 1,
      },
      customers: {
        select: {
          id: true,
          fullName: true,
          phone: true,
          createdAt: true,
          walletPasses: {
            select: {
              serialNumber: true,
              currentBalance: true,
              totalRedeemed: true,
            },
            take: 1,
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 50,
      },
      _count: {
        select: {
          customers: true,
          transactions: true,
          staffUsers: true,
          walletPasses: true,
          pushCampaigns: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  const formatted = businesses.map((b) => {
    const owner = b.staffUsers[0];
    return {
      ...b,
      staffUsers: owner
        ? [
            {
              id: owner.id,
              name: owner.name,
              emailOrPhone: owner.emailOrPhone,
              plainPassword: decryptForAdmin(owner.encryptedPassword),
            },
          ]
        : [],
    };
  });

  const totals = {
    businesses: businesses.length,
    activeBusinesses: businesses.filter((b) => b.status === 'ACTIVE' || b.status === 'TRIAL').length,
    pending: businesses.filter((b) => b.status === 'PENDING').length,
    newLeads: businesses.filter((b) => b.leadStatus === 'NEW').length,
    signedAgreements: businesses.filter((b) => Boolean(b.agreementSignedAt)).length,
    customers: businesses.reduce((acc, b) => acc + b._count.customers, 0),
    walletPasses: businesses.reduce((acc, b) => acc + b._count.walletPasses, 0),
    transactions: businesses.reduce((acc, b) => acc + b._count.transactions, 0),
  };

  return NextResponse.json({ businesses: formatted, totals });
}

export async function POST(req: Request) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'סיסמת אדמין שגויה.' }, { status: 401 });
  }

  const body = await req.json();

  if (body.action === 'updateStatus') {
    const status = body.status;
    if (!['PENDING', 'TRIAL', 'ACTIVE', 'SUSPENDED'].includes(status)) {
      return NextResponse.json({ error: 'סטטוס לא תקין.' }, { status: 400 });
    }
    await prisma.business.update({
      where: { id: String(body.businessId) },
      data: { status },
    });
    return NextResponse.json({ ok: true });
  }

  if (body.action === 'addDesignOption') {
    const programId = String(body.programId || '');
    const title = String(body.title || 'עיצוב מותאם').trim();
    const bgColor = String(body.bgColor || '#1E1B18');
    const accentColor = String(body.accentColor || '#D4A373');
    const stampIcon = String(body.stampIcon || 'coffee');

    if (!programId) {
      return NextResponse.json({ error: 'חסר programId.' }, { status: 400 });
    }

    const option = await prisma.cardDesignOption.create({
      data: {
        programId,
        title,
        bgColor,
        accentColor,
        textColor: '#FFFFFF',
        stampIcon,
        isSelected: Boolean(body.makeActive),
      },
    });

    if (body.makeActive) {
      await prisma.cardDesignOption.updateMany({
        where: { programId, id: { not: option.id } },
        data: { isSelected: false },
      });
    }

    return NextResponse.json({ ok: true, option });
  }

  if (body.action === 'resetPassword') {
    const ownerId = String(body.ownerId || '');
    const newPassword = String(body.newPassword || '');
    if (!ownerId || newPassword.length < 6) {
      return NextResponse.json(
        { error: 'סיסמה חדשה חייבת להיות לפחות 6 תווים.' },
        { status: 400 }
      );
    }
    await prisma.staffUser.update({
      where: { id: ownerId },
      data: {
        passwordHash: hashSecret(newPassword),
        encryptedPassword: encryptForAdmin(newPassword),
      },
    });
    return NextResponse.json({ ok: true });
  }

  if (body.action === 'updateLead') {
    const leadStatus = String(body.leadStatus || 'NEW');
    if (!['NEW', 'CONTACTED', 'CONVERTED', 'ARCHIVED'].includes(leadStatus)) {
      return NextResponse.json({ error: 'סטטוס ליד לא תקין.' }, { status: 400 });
    }
    await prisma.business.update({
      where: { id: String(body.businessId) },
      data: {
        leadStatus,
        leadNotes: typeof body.leadNotes === 'string' ? body.leadNotes.trim() : undefined,
      },
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'פעולה לא מוכרת.' }, { status: 400 });
}
