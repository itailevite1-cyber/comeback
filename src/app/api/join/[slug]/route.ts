import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const business = await prisma.business.findUnique({
    where: { slug },
    include: {
      programs: {
        include: { designOptions: true },
        take: 1,
      },
    },
  });

  if (!business || business.programs.length === 0) {
    return NextResponse.json({ error: 'מועדון לא נמצא.' }, { status: 404 });
  }

  const program = business.programs[0];
  const design =
    program.designOptions.find((d) => d.isSelected) ?? program.designOptions[0] ?? null;

  return NextResponse.json({
    business: { id: business.id, name: business.name, slug: business.slug },
    program: {
      id: program.id,
      name: program.name,
      targetCount: program.targetCount,
      rewardTitle: program.rewardTitle,
    },
    design,
  });
}

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const body = await req.json();
    const fullName = String(body.fullName || '').trim();
    const phone = String(body.phone || '').replace(/\s+/g, '');

    if (!fullName || phone.length < 7) {
      return NextResponse.json({ error: 'יש להזין שם מלא ומספר טלפון תקין.' }, { status: 400 });
    }

    const business = await prisma.business.findUnique({
      where: { slug },
      include: { programs: { take: 1 } },
    });

    if (!business || business.programs.length === 0) {
      return NextResponse.json({ error: 'מועדון לא נמצא.' }, { status: 404 });
    }

    if (business.status === 'PENDING') {
      return NextResponse.json({ error: 'המועדון ממתין לאישור מנהל המערכת.' }, { status: 403 });
    }

    if (business.status === 'SUSPENDED') {
      return NextResponse.json({ error: 'מועדון זה מושהה זמנית.' }, { status: 403 });
    }

    const program = business.programs[0];

    const customer = await prisma.customer.upsert({
      where: { businessId_phone: { businessId: business.id, phone } },
      update: { fullName },
      create: {
        businessId: business.id,
        fullName,
        phone,
      },
    });

    let pass = await prisma.walletPass.findUnique({
      where: { customerId_programId: { customerId: customer.id, programId: program.id } },
    });

    if (!pass) {
      const serialNumber = `CB-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
      const authToken = crypto.randomBytes(16).toString('hex');
      pass = await prisma.$transaction(async (tx) => {
        const created = await tx.walletPass.create({
          data: {
            businessId: business.id,
            customerId: customer.id,
            programId: program.id,
            serialNumber,
            authToken,
            currentBalance: 1,
          },
        });
        await tx.stampTransaction.create({
          data: {
            businessId: business.id,
            passId: created.id,
            type: 'EARN',
            delta: 1,
            idempotencyKey: `join-${created.id}`,
            note: 'ניקוב ראשון בהצטרפות',
          },
        });
        return created;
      });
    }

    return NextResponse.json({
      serialNumber: pass.serialNumber,
      cardUrl: `/card/${pass.serialNumber}`,
    });
  } catch (err) {
    console.error('[Customer Join Error]', err);
    return NextResponse.json({ error: 'שגיאה בהצטרפות למועדון.' }, { status: 500 });
  }
}
