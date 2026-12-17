import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role === 'SCANNER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const contentType = req.headers.get('content-type') || '';
    let logoUrl: string | null = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const file = formData.get('file');
      if (!file || !(file instanceof File)) {
        return NextResponse.json({ error: 'לא נבחר קובץ לוגו.' }, { status: 400 });
      }
      const arrayBuf = await file.arrayBuffer();
      const resized = await sharp(Buffer.from(arrayBuf))
        .resize(200, 200, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer();
      logoUrl = `data:image/png;base64,${resized.toString('base64')}`;
    } else {
      const body = await req.json();
      logoUrl = body.logoUrl ? String(body.logoUrl).trim() : null;
    }

    const program = await prisma.loyaltyProgram.findFirst({
      where: { businessId: session.businessId },
    });
    if (!program) {
      return NextResponse.json({ error: 'Program not found' }, { status: 404 });
    }

    await prisma.cardDesignOption.updateMany({
      where: { programId: program.id },
      data: { logoUrl },
    });

    return NextResponse.json({ ok: true, logoUrl });
  } catch (err) {
    console.error('[Logo Upload Error]', err);
    return NextResponse.json({ error: 'שגיאה בשמירת הלוגו.' }, { status: 500 });
  }
}
