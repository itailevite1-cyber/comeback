import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { encryptForAdmin, hashSecret, setSessionCookie } from '@/lib/auth';

function toSlug(name: string): string {
  const ascii = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 28);
  const rand = Math.random().toString(36).slice(2, 6);
  return ascii ? `${ascii}-${rand}` : `club-${rand}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const businessName = String(body.businessName || '').trim();
    const ownerName = String(body.ownerName || '').trim();
    const ownerPhone = String(body.ownerPhone || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const rewardTitle = String(body.rewardTitle || 'הטבה חינם').trim();
    const targetCount = Math.min(20, Math.max(2, Number(body.targetCount || 10)));
    const itemPrice = Math.max(0, Number(body.itemPrice || 0));

    if (!businessName || !ownerName || !ownerPhone || !email || password.length < 6) {
      return NextResponse.json(
        { error: 'יש למלא שם מלא, טלפון, שם עסק, אימייל וסיסמה (מינימום 6 תווים).' },
        { status: 400 }
      );
    }

    const existingStaff = await prisma.staffUser.findFirst({
      where: { emailOrPhone: email },
    });
    if (existingStaff) {
      return NextResponse.json({ error: 'כתובת האימייל כבר רשומה במערכת.' }, { status: 409 });
    }

    const slug = toSlug(businessName);
    const passwordHash = hashSecret(password);
    const encryptedPassword = encryptForAdmin(password);

    const result = await prisma.$transaction(async (tx) => {
      // Generate unique 4-digit scannerPin for this business
      let scannerPin = '';
      for (let i = 0; i < 15; i++) {
        const candidate = String(Math.floor(1000 + Math.random() * 9000));
        const exists = await tx.business.findUnique({ where: { scannerPin: candidate } });
        if (!exists) {
          scannerPin = candidate;
          break;
        }
      }
      if (!scannerPin) {
        scannerPin = String(Math.floor(1000 + Math.random() * 9000));
      }

      const business = await tx.business.create({
        data: {
          name: businessName,
          slug,
          scannerPin,
          status: 'PENDING',
          ownerName,
          ownerPhone,
          leadStatus: 'NEW',
        },
      });

      await tx.branch.create({
        data: {
          businessId: business.id,
          name: 'סניף ראשי',
          isDefault: true,
        },
      });

      const owner = await tx.staffUser.create({
        data: {
          businessId: business.id,
          name: ownerName,
          emailOrPhone: email,
          role: 'OWNER',
          passwordHash,
          encryptedPassword,
        },
      });

      const program = await tx.loyaltyProgram.create({
        data: {
          businessId: business.id,
          name: `מועדון ${businessName}`,
          type: 'STAMPS',
          targetCount,
          rewardTitle,
          itemPrice,
          designOptions: {
            create: [
              {
                title: 'אספרסו קלאסי (כהה)',
                bgColor: '#1E1B18',
                accentColor: '#D4A373',
                textColor: '#FFFFFF',
                isSelected: true,
              },
              {
                title: 'מודרני יוקרתי (כחול-זהב)',
                bgColor: '#0F172A',
                accentColor: '#FBBF24',
                textColor: '#F8FAFC',
                isSelected: false,
              },
              {
                title: 'טבעי רענן (ירוק-קרם)',
                bgColor: '#14332B',
                accentColor: '#6EE7B7',
                textColor: '#ECFDF5',
                isSelected: false,
              },
            ],
          },
        },
      });

      return { business, owner, program };
    });

    await setSessionCookie({
      staffUserId: result.owner.id,
      businessId: result.business.id,
      role: 'OWNER',
    });

    return NextResponse.json({
      business: result.business,
      program: result.program,
    });
  } catch (err) {
    console.error('[Signup Error]', err);
    return NextResponse.json({ error: 'שגיאה ביצירת העסק. בדוק חיבור למסד הנתונים.' }, { status: 500 });
  }
}
