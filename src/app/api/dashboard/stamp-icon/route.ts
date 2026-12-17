import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role === 'SCANNER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const { stampIcon } = await req.json();
  const program = await prisma.loyaltyProgram.findFirst({
    where: { businessId: session.businessId },
  });
  if (!program) {
    return NextResponse.json({ error: 'Program not found' }, { status: 404 });
  }

  await prisma.cardDesignOption.updateMany({
    where: { programId: program.id },
    data: { stampIcon: String(stampIcon || 'coffee') },
  });

  return NextResponse.json({ ok: true });
}
