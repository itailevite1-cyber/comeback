import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role === 'SCANNER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const body = await req.json();
  const bgColor = String(body.bgColor || '#1E1B18');
  const accentColor = String(body.accentColor || '#D4A373');
  const textColor = String(body.textColor || '#FFFFFF');

  const program = await prisma.loyaltyProgram.findFirst({
    where: { businessId: session.businessId },
    include: { designOptions: true },
  });

  if (!program) {
    return NextResponse.json({ error: 'Program not found' }, { status: 404 });
  }

  const active = program.designOptions.find((d) => d.isSelected) ?? program.designOptions[0];
  if (!active) {
    return NextResponse.json({ error: 'Design option not found' }, { status: 404 });
  }

  await prisma.cardDesignOption.update({
    where: { id: active.id },
    data: { bgColor, accentColor, textColor },
  });

  return NextResponse.json({ ok: true });
}
