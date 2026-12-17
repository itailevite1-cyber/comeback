import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role === 'SCANNER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const { designOptionId } = await req.json();
  const option = await prisma.cardDesignOption.findUnique({
    where: { id: String(designOptionId || '') },
    include: { program: true },
  });

  if (!option || option.program.businessId !== session.businessId) {
    return NextResponse.json({ error: 'אופציית עיצוב לא נמצאה.' }, { status: 404 });
  }

  await prisma.$transaction([
    prisma.cardDesignOption.updateMany({
      where: { programId: option.programId },
      data: { isSelected: false },
    }),
    prisma.cardDesignOption.update({
      where: { id: option.id },
      data: { isSelected: true },
    }),
  ]);

  return NextResponse.json({ ok: true });
}
