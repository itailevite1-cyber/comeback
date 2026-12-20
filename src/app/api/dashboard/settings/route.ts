import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role === 'SCANNER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const body = await req.json();

    if (body.itemPrice !== undefined) {
      const itemPrice = Math.max(0, Number(body.itemPrice || 0));
      await prisma.loyaltyProgram.updateMany({
        where: { businessId: session.businessId },
        data: { itemPrice },
      });
    }

    if (body.googleReviewUrl !== undefined) {
      const googleReviewUrl = body.googleReviewUrl ? String(body.googleReviewUrl).trim() : null;
      await prisma.business.update({
        where: { id: session.businessId },
        data: { googleReviewUrl },
      });
    }

    if (body.referralEnabled !== undefined || body.birthdayMessage !== undefined) {
      await prisma.business.update({
        where: { id: session.businessId },
        data: {
          ...(body.referralEnabled !== undefined ? { referralEnabled: Boolean(body.referralEnabled) } : {}),
          ...(body.birthdayMessage !== undefined
            ? { birthdayMessage: body.birthdayMessage ? String(body.birthdayMessage).trim() : null }
            : {}),
        },
      });
    }

    if (
      body.autoReengageEnabled !== undefined ||
      body.autoReengageDays !== undefined ||
      body.autoReengageMessage !== undefined
    ) {
      await prisma.business.update({
        where: { id: session.businessId },
        data: {
          ...(body.autoReengageEnabled !== undefined
            ? { autoReengageEnabled: Boolean(body.autoReengageEnabled) }
            : {}),
          ...(body.autoReengageDays !== undefined
            ? { autoReengageDays: Math.max(1, Math.min(365, Number(body.autoReengageDays || 14))) }
            : {}),
          ...(body.autoReengageMessage !== undefined
            ? {
                autoReengageMessage: body.autoReengageMessage
                  ? String(body.autoReengageMessage).trim()
                  : null,
              }
            : {}),
        },
      });
    }

    if (
      body.address !== undefined ||
      body.latitude !== undefined ||
      body.longitude !== undefined ||
      body.geofenceMessage !== undefined
    ) {
      let latitude =
        body.latitude !== null && body.latitude !== '' && body.latitude !== undefined
          ? Number(body.latitude)
          : null;
      let longitude =
        body.longitude !== null && body.longitude !== '' && body.longitude !== undefined
          ? Number(body.longitude)
          : null;
      const address = body.address ? String(body.address).trim() : null;
      const geofenceMessage = body.geofenceMessage
        ? String(body.geofenceMessage).trim()
        : null;

      // Auto-geocode address if coordinates were not explicitly provided
      if (address && (latitude === null || longitude === null)) {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
              address
            )}`,
            { headers: { 'User-Agent': 'ComeBack-Loyalty-SaaS/1.0' } }
          );
          const geo = await res.json();
          if (Array.isArray(geo) && geo[0]) {
            latitude = Number(geo[0].lat);
            longitude = Number(geo[0].lon);
          }
        } catch {
          // ignore geocoding network failure
        }
      }

      await prisma.business.update({
        where: { id: session.businessId },
        data: {
          address,
          latitude,
          longitude,
          geofenceMessage,
        },
      });

      return NextResponse.json({ ok: true, latitude, longitude });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[Settings Update Error]', err);
    return NextResponse.json({ error: 'שגיאה בשמירת ההגדרות.' }, { status: 500 });
  }
}
