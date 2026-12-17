import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role === 'SCANNER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const body = await req.json();
  const name = String(body.name || '').trim();
  const phone = String(body.phone || body.emailOrPhone || '').replace(/\s+/g, '').trim();

  if (!name || phone.length < 7) {
    return NextResponse.json(
      { error: 'יש למלא שם מלא ומספר טלפון תקין של העובד.' },
      { status: 400 }
    );
  }

  const staff = await prisma.staffUser.create({
    data: {
      businessId: session.businessId,
      name,
      emailOrPhone: phone,
      role: 'SCANNER',
    },
    select: { id: true, name: true, emailOrPhone: true, role: true, isActive: true },
  });

  return NextResponse.json({ staff });
}
