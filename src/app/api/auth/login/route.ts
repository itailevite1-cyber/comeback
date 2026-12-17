import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { setSessionCookie, verifySecret } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!email || !password) {
      return NextResponse.json({ error: 'יש להזין אימייל וסיסמה.' }, { status: 400 });
    }

    const staff = await prisma.staffUser.findFirst({
      where: { emailOrPhone: email, isActive: true },
    });

    if (!staff || !staff.passwordHash || !verifySecret(password, staff.passwordHash)) {
      return NextResponse.json({ error: 'אימייל או סיסמה שגויים.' }, { status: 401 });
    }

    await setSessionCookie({
      staffUserId: staff.id,
      businessId: staff.businessId,
      role: staff.role,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[Login Error]', err);
    return NextResponse.json({ error: 'שגיאה בהתחברות.' }, { status: 500 });
  }
}
