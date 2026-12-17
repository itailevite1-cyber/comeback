import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  req: Request,
  context: {
    params: Promise<{ deviceLibraryIdentifier: string; passTypeIdentifier: string }>;
  }
) {
  const { deviceLibraryIdentifier } = await context.params;
  const { searchParams } = new URL(req.url);
  const passesUpdatedSince = searchParams.get('passesUpdatedSince');

  const regs = await prisma.appleDeviceRegistration.findMany({
    where: { deviceLibraryId: deviceLibraryIdentifier },
    include: { pass: true },
  });

  const sinceMs = passesUpdatedSince ? Number(passesUpdatedSince) * 1000 : 0;
  const updatedPasses = regs
    .map((r) => r.pass)
    .filter((p) => p.updatedAt.getTime() > sinceMs);

  if (updatedPasses.length === 0) {
    return new NextResponse(null, { status: 204 });
  }

  const latestTs = Math.max(...updatedPasses.map((p) => p.updatedAt.getTime()));
  return NextResponse.json({
    lastUpdated: Math.floor(latestTs / 1000).toString(),
    serialNumbers: updatedPasses.map((p) => p.serialNumber),
  });
}
