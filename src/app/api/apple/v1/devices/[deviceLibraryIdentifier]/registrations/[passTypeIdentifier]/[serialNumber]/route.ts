import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  req: Request,
  context: {
    params: Promise<{
      deviceLibraryIdentifier: string;
      passTypeIdentifier: string;
      serialNumber: string;
    }>;
  }
) {
  const { deviceLibraryIdentifier, serialNumber } = await context.params;
  const authHeader = req.headers.get('authorization') || '';

  const pass = await prisma.walletPass.findUnique({ where: { serialNumber } });
  if (!pass || authHeader !== `ApplePass ${pass.authToken}`) {
    return new NextResponse(null, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const pushToken = String(body.pushToken || '');
  if (!pushToken) {
    return new NextResponse(null, { status: 400 });
  }

  const existing = await prisma.appleDeviceRegistration.findUnique({
    where: { passId_deviceLibraryId: { passId: pass.id, deviceLibraryId: deviceLibraryIdentifier } },
  });

  await prisma.appleDeviceRegistration.upsert({
    where: { passId_deviceLibraryId: { passId: pass.id, deviceLibraryId: deviceLibraryIdentifier } },
    update: { pushToken },
    create: {
      passId: pass.id,
      deviceLibraryId: deviceLibraryIdentifier,
      pushToken,
    },
  });

  return new NextResponse(null, { status: existing ? 200 : 201 });
}

export async function DELETE(
  req: Request,
  context: {
    params: Promise<{
      deviceLibraryIdentifier: string;
      passTypeIdentifier: string;
      serialNumber: string;
    }>;
  }
) {
  const { deviceLibraryIdentifier, serialNumber } = await context.params;
  const authHeader = req.headers.get('authorization') || '';

  const pass = await prisma.walletPass.findUnique({ where: { serialNumber } });
  if (!pass || authHeader !== `ApplePass ${pass.authToken}`) {
    return new NextResponse(null, { status: 401 });
  }

  await prisma.appleDeviceRegistration.deleteMany({
    where: { passId: pass.id, deviceLibraryId: deviceLibraryIdentifier },
  });

  return new NextResponse(null, { status: 200 });
}
