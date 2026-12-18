import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { AGREEMENT_VERSION } from '@/lib/agreement';

function normalizeName(s: string): string {
  return s.trim().replace(/\s+/g, ' ');
}

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'יש להתחבר קודם.' }, { status: 401 });
  }

  const business = await prisma.business.findUnique({
    where: { id: session.businessId },
    select: {
      id: true,
      name: true,
      ownerName: true,
      signerFullName: true,
      signerIdNumber: true,
      signatureText: true,
      agreementSignedAt: true,
    },
  });

  if (!business) {
    return NextResponse.json({ error: 'עסק לא נמצא.' }, { status: 404 });
  }

  return NextResponse.json({
    signed: Boolean(business.agreementSignedAt),
    businessName: business.name,
    ownerName: business.ownerName,
    signerFullName: business.signerFullName,
    signerIdNumber: business.signerIdNumber,
    agreementSignedAt: business.agreementSignedAt,
  });
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'יש להתחבר קודם.' }, { status: 401 });
    }

    const body = await req.json();
    const signerFullName = normalizeName(String(body.signerFullName || ''));
    const rawId = String(body.signerIdNumber || '').replace(/\D/g, '');
    const signatureText = normalizeName(String(body.signatureText || ''));
    const accepted = Boolean(body.accepted);

    if (!signerFullName || signerFullName.length < 2) {
      return NextResponse.json({ error: 'יש להזין שם מלא תקין.' }, { status: 400 });
    }

    if (rawId.length < 5 || rawId.length > 9) {
      return NextResponse.json({ error: 'יש להזין מספר תעודת זהות תקין (5–9 ספרות).' }, { status: 400 });
    }

    const signerIdNumber = rawId.padStart(9, '0');

    if (signatureText !== signerFullName) {
      return NextResponse.json(
        { error: 'החתימה הדיגיטלית חייבת להיות זהה לשם המלא שהוזן למעלה.' },
        { status: 400 }
      );
    }

    if (!accepted) {
      return NextResponse.json({ error: 'יש לסמן אישור הסכמה לתנאי ההסכם.' }, { status: 400 });
    }

    const forwarded = req.headers.get('x-forwarded-for');
    const realIp = req.headers.get('x-real-ip');
    const agreementIp = (forwarded ? forwarded.split(',')[0].trim() : realIp) || 'unknown';

    const updated = await prisma.business.update({
      where: { id: session.businessId },
      data: {
        signerFullName,
        signerIdNumber,
        signatureText,
        agreementVersion: AGREEMENT_VERSION,
        agreementSignedAt: new Date(),
        agreementIp,
      },
      select: {
        id: true,
        agreementSignedAt: true,
      },
    });

    return NextResponse.json({ ok: true, business: updated });
  } catch (err) {
    console.error('[Agreement Sign Error]', err);
    return NextResponse.json({ error: 'שגיאה בשמירת החתימה בענן.' }, { status: 500 });
  }
}
