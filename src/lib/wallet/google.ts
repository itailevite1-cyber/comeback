import jwt from 'jsonwebtoken';
import { GoogleAuth } from 'google-auth-library';
import { walletobjects } from '@googleapis/walletobjects';

interface ServiceAccountCredentials {
  client_email: string;
  private_key: string;
}

function getCredentials(): ServiceAccountCredentials | null {
  const b64 = process.env.GOOGLE_SERVICE_ACCOUNT_JSON_BASE64;
  if (!b64) return null;
  return JSON.parse(Buffer.from(b64, 'base64').toString('utf8'));
}

export function isGoogleWalletConfigured(): boolean {
  return Boolean(process.env.GOOGLE_ISSUER_ID && getCredentials());
}

function getWalletClient(credentials: ServiceAccountCredentials) {
  const auth = new GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/wallet_object.issuer'],
  });
  return walletobjects({ version: 'v1', auth });
}

export function getGoogleClassId(businessSlug: string): string {
  const safeSlug = businessSlug.replace(/[^a-zA-Z0-9._-]/g, '_');
  return `${process.env.GOOGLE_ISSUER_ID}.loyalty_${safeSlug}`;
}

export function getGoogleObjectId(serialNumber: string): string {
  const safeSerial = serialNumber.replace(/[^a-zA-Z0-9._-]/g, '_');
  return `${process.env.GOOGLE_ISSUER_ID}.${safeSerial}`;
}

export async function ensureGoogleLoyaltyClass({
  businessSlug,
  businessName,
  programName,
  rewardTitle,
  bgColor,
  logoUrl,
  location,
}: {
  businessSlug: string;
  businessName: string;
  programName: string;
  rewardTitle: string;
  bgColor: string;
  logoUrl?: string | null;
  location?: { latitude: number; longitude: number } | null;
}): Promise<string> {
  const credentials = getCredentials();
  if (!credentials || !process.env.GOOGLE_ISSUER_ID) {
    throw new Error('Google Wallet is not configured.');
  }

  const client = getWalletClient(credentials);
  const classId = getGoogleClassId(businessSlug);

  try {
    await client.loyaltyclass.get({ resourceId: classId });
    return classId;
  } catch (err: unknown) {
    const code = (err as { code?: number })?.code;
    if (code !== 404) throw err;
  }

  await client.loyaltyclass.insert({
    requestBody: {
      id: classId,
      issuerName: businessName,
      programName,
      programLogo: {
        sourceUri: {
          uri: logoUrl || 'https://www.gstatic.com/images/branding/product/2x/wallet_96dp.png',
        },
      },
      hexBackgroundColor: bgColor,
      reviewStatus: 'UNDER_REVIEW',
      ...(location
        ? { locations: [{ latitude: location.latitude, longitude: location.longitude }] }
        : {}),
      localizedRewardsTier: {
        defaultValue: { language: 'he', value: rewardTitle },
      },
    },
  });

  return classId;
}

export async function createGoogleSaveUrl({
  businessSlug,
  businessName,
  programName,
  rewardTitle,
  bgColor,
  logoUrl,
  serialNumber,
  customerName,
  currentBalance,
  targetCount,
  appUrl,
  location,
}: {
  businessSlug: string;
  businessName: string;
  programName: string;
  rewardTitle: string;
  bgColor: string;
  logoUrl?: string | null;
  serialNumber: string;
  customerName: string;
  currentBalance: number;
  targetCount: number;
  appUrl: string;
  location?: { latitude: number; longitude: number } | null;
}): Promise<{ saveUrl: string; objectId: string }> {
  const credentials = getCredentials();
  if (!credentials || !process.env.GOOGLE_ISSUER_ID) {
    throw new Error('Google Wallet is not configured.');
  }

  const client = getWalletClient(credentials);
  const classId = await ensureGoogleLoyaltyClass({
    businessSlug,
    businessName,
    programName,
    rewardTitle,
    bgColor,
    logoUrl,
    location,
  });

  const objectId = getGoogleObjectId(serialNumber);
  const objectPayload = {
    id: objectId,
    classId,
    state: 'ACTIVE',
    accountId: serialNumber,
    accountName: customerName,
    loyaltyPoints: {
      label: 'חותמות',
      balance: { string: `${currentBalance} / ${targetCount}` },
    },
    barcode: {
      type: 'QR_CODE',
      value: serialNumber,
      alternateText: serialNumber,
    },
    ...(appUrl.startsWith('https://')
      ? {
          heroImage: {
            sourceUri: {
              uri: `${appUrl.replace(/\/$/, '')}/api/passes/${serialNumber}/strip.png`,
            },
          },
        }
      : {}),
  };

  try {
    await client.loyaltyobject.get({ resourceId: objectId });
    await client.loyaltyobject.patch({ resourceId: objectId, requestBody: objectPayload });
  } catch (err: unknown) {
    const code = (err as { code?: number })?.code;
    if (code === 404) {
      await client.loyaltyobject.insert({ requestBody: objectPayload });
    } else {
      throw err;
    }
  }

  const token = jwt.sign(
    {
      iss: credentials.client_email,
      aud: 'google',
      origins: [appUrl],
      typ: 'savetowallet',
      payload: { loyaltyObjects: [{ id: objectId }] },
    },
    credentials.private_key,
    { algorithm: 'RS256' }
  );

  return { saveUrl: `https://pay.google.com/gp/v/save/${token}`, objectId };
}

export async function updateGooglePassBalance({
  serialNumber,
  currentBalance,
  targetCount,
  appUrl,
}: {
  serialNumber: string;
  currentBalance: number;
  targetCount: number;
  appUrl: string;
}): Promise<{ updated: boolean }> {
  const credentials = getCredentials();
  if (!credentials || !process.env.GOOGLE_ISSUER_ID) {
    return { updated: false };
  }

  const client = getWalletClient(credentials);
  const objectId = getGoogleObjectId(serialNumber);

  try {
    await client.loyaltyobject.patch({
      resourceId: objectId,
      requestBody: {
        loyaltyPoints: {
          label: 'חותמות',
          balance: { string: `${currentBalance} / ${targetCount}` },
        },
        ...(appUrl.startsWith('https://')
          ? {
              heroImage: {
                sourceUri: {
                  uri: `${appUrl.replace(/\/$/, '')}/api/passes/${serialNumber}/strip.png?t=${Date.now()}`,
                },
              },
            }
          : {}),
      },
    });
    return { updated: true };
  } catch (err: unknown) {
    const code = (err as { code?: number })?.code;
    if (code === 404) return { updated: false };
    throw err;
  }
}

export async function sendGooglePushMessage({
  serialNumber,
  header,
  body,
}: {
  serialNumber: string;
  header: string;
  body: string;
}): Promise<{ sent: boolean }> {
  const credentials = getCredentials();
  if (!credentials || !process.env.GOOGLE_ISSUER_ID) {
    return { sent: false };
  }

  const client = getWalletClient(credentials);
  const objectId = getGoogleObjectId(serialNumber);

  try {
    await client.loyaltyobject.addmessage({
      resourceId: objectId,
      requestBody: {
        message: {
          header,
          body,
          messageType: 'TEXT_AND_NOTIFY',
        },
      },
    });
    return { sent: true };
  } catch (err: unknown) {
    const code = (err as { code?: number })?.code;
    if (code === 404) return { sent: false };
    throw err;
  }
}
