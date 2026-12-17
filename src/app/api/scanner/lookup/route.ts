import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { getCycleReward } from '@/lib/program-helpers';

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'יש להתחבר לסורק תחילה.' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const rawQuery = String(searchParams.get('q') || searchParams.get('serial') || '').trim();
  if (!rawQuery) {
    return NextResponse.json({ error: 'יש להזין מזהה כרטיס או מספר טלפון.' }, { status: 400 });
  }

  // Extract CB-XXXX if a full URL was scanned
  const cbMatch = rawQuery.match(/CB-[A-Z0-9]+/i);
  const normalizedSerial = cbMatch ? cbMatch[0].toUpperCase() : rawQuery;

  // 1. Try lookup by serialNumber
  let pass = await prisma.walletPass.findUnique({
    where: { serialNumber: normalizedSerial },
    include: { customer: true, program: true },
  });

  if (pass && pass.businessId !== session.businessId) {
    return NextResponse.json(
      { error: 'כרטיס זה אינו שייך לעסק שלך!' },
      { status: 403 }
    );
  }

  // 2. If not found by serial, try lookup by customer phone within this business
  if (!pass) {
    const cleanDigits = rawQuery.replace(/[^0-9]/g, '');
    if (cleanDigits.length >= 4) {
      const localPhone = cleanDigits.startsWith('972')
        ? `0${cleanDigits.slice(3)}`
        : cleanDigits;

      const customer = await prisma.customer.findFirst({
        where: {
          businessId: session.businessId,
          OR: [
            { phone: rawQuery },
            { phone: localPhone },
            { phone: { endsWith: localPhone.slice(-7) } },
          ],
        },
        include: {
          walletPasses: {
            include: { customer: true, program: true },
            take: 1,
          },
        },
      });

      if (customer?.walletPasses[0]) {
        pass = customer.walletPasses[0];
      }
    }
  }

  if (!pass) {
    return NextResponse.json({ error: 'לא נמצא כרטיס או לקוח תואם.' }, { status: 404 });
  }

  const cycleReward = getCycleReward(pass.program, pass.totalRedeemed);

  return NextResponse.json({
    serialNumber: pass.serialNumber,
    customerName: pass.customer.fullName,
    customerPhone: pass.customer.phone,
    currentBalance: pass.currentBalance,
    targetCount: cycleReward.targetCount,
    rewardTitle: cycleReward.rewardTitle,
    cycle: cycleReward.cycle,
    totalRedeemed: pass.totalRedeemed,
  });
}
