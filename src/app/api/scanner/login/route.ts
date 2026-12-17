import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { setSessionCookie } from '@/lib/auth';

function normalizePhoneOrEmail(val: string): string {
  const trimmed = val.trim().toLowerCase();
  if (trimmed.includes('@')) return trimmed;
  const digits = trimmed.replace(/[^0-9]/g, '');
  return digits.startsWith('972') ? `0${digits.slice(3)}` : digits;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const phone = String(body.phone || '').trim();
    const scannerPin = String(body.scannerPin || '').trim();

    if (!phone || !/^\d{4}$/.test(scannerPin)) {
      return NextResponse.json(
        { error: 'יש להזין מספר טלפון של העובד וקוד עסק בן 4 ספרות.' },
        { status: 400 }
      );
    }

    const business = await prisma.business.findUnique({
      where: { scannerPin },
      include: { staffUsers: { where: { isActive: true } } },
    });

    if (!business) {
      return NextResponse.json({ error: 'קוד עסק (4 ספרות) שגוי.' }, { status: 404 });
    }

    if (business.status === 'PENDING') {
      return NextResponse.json(
        { error: 'החשבון עדיין ממתין לאישור מנהל המערכת.' },
        { status: 403 }
      );
    }

    if (business.status === 'SUSPENDED') {
      return NextResponse.json(
        { error: 'המנוי של העסק מוקפא — יש להסדיר תשלום להמשך פעילות.' },
        { status: 403 }
      );
    }

    const normalizedInput = normalizePhoneOrEmail(phone);
    const matchedStaff = business.staffUsers.find(
      (s) => normalizePhoneOrEmail(s.emailOrPhone) === normalizedInput
    );

    if (!matchedStaff) {
      return NextResponse.json(
        { error: 'מספר הטלפון אינו רשום כעובד פעיל בעסק זה.' },
        { status: 401 }
      );
    }

    await setSessionCookie({
      staffUserId: matchedStaff.id,
      businessId: business.id,
      role: matchedStaff.role,
    });

    return NextResponse.json({
      staffName: matchedStaff.name,
      businessName: business.name,
    });
  } catch (err) {
    console.error('[Scanner Login Error]', err);
    return NextResponse.json({ error: 'שגיאה בכניסה לסורק.' }, { status: 500 });
  }
}
