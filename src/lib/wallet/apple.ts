import { PKPass } from 'passkit-generator';
import apn from 'apn';
import sharp from 'sharp';
import { generateBrandIconPng, generateStampStripPng } from './strip';
import { PUBLIC_APPLE_SIGNER_CERT_PEM } from './public-signer-cert';

function decodeCleanPem(b64: string, type: 'CERTIFICATE' | 'PRIVATE KEY'): Buffer {
  const raw = Buffer.from(b64.replace(/[^A-Za-z0-9+/=]/g, ''), 'base64').toString('utf8');
  const regex = new RegExp(`-----BEGIN [^-]*${type}-----[\\s\\S]+?-----END [^-]*${type}-----`);
  const match = raw.match(regex);
  return Buffer.from(match ? match[0] : raw, 'utf8');
}

function getAppleCertBuffers() {
  const wwdrB64 = process.env.APPLE_WWDR_CERT_BASE64;
  const certB64 = process.env.APPLE_SIGNER_CERT_BASE64;
  const keyB64 = process.env.APPLE_SIGNER_KEY_BASE64;

  if (!wwdrB64 || !keyB64) {
    return null;
  }

  const signerCert =
    certB64 && certB64.length >= 2900
      ? decodeCleanPem(certB64, 'CERTIFICATE')
      : Buffer.from(PUBLIC_APPLE_SIGNER_CERT_PEM, 'utf8');

  return {
    wwdr: decodeCleanPem(wwdrB64, 'CERTIFICATE'),
    signerCert,
    signerKey: decodeCleanPem(keyB64, 'PRIVATE KEY'),
  };
}

export function isAppleWalletConfigured(): boolean {
  return Boolean(
    process.env.APPLE_TEAM_ID &&
      process.env.APPLE_PASS_TYPE_ID &&
      getAppleCertBuffers()
  );
}

export interface ApplePassPayload {
  serialNumber: string;
  authToken: string;
  customerName: string;
  businessName: string;
  rewardTitle: string;
  currentBalance: number;
  targetCount: number;
  bgColor: string;
  accentColor: string;
  textColor: string;
  appUrl: string;
  promoMessage?: string | null;
  logoUrl?: string | null;
  stampIcon?: string;
  location?: { latitude: number; longitude: number; relevantText?: string | null } | null;
}

async function resolveLogoBuffers(
  logoUrl: string | null | undefined,
  fallback: { bgColor: string; accentColor: string; letter: string }
) {
  if (logoUrl && logoUrl.startsWith('data:image/')) {
    const base64 = logoUrl.split(',')[1];
    if (base64) {
      const raw = Buffer.from(base64, 'base64');
      return Promise.all([
        sharp(raw).resize(29, 29).png().toBuffer(),
        sharp(raw).resize(58, 58).png().toBuffer(),
        sharp(raw).resize(100, 100).png().toBuffer(),
      ]);
    }
  }
  return Promise.all([
    generateBrandIconPng({ size: 29, bgColor: fallback.accentColor, textColor: fallback.bgColor, letter: fallback.letter }),
    generateBrandIconPng({ size: 58, bgColor: fallback.accentColor, textColor: fallback.bgColor, letter: fallback.letter }),
    generateBrandIconPng({ size: 100, bgColor: fallback.accentColor, textColor: fallback.bgColor, letter: fallback.letter }),
  ]);
}

function hexToRgbString(color: string, fallback = 'rgb(30, 27, 24)'): string {
  const trimmed = (color || '').trim();
  if (trimmed.startsWith('rgb(')) return trimmed;
  const hex = trimmed.replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return fallback;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

export async function buildApplePassBuffer(payload: ApplePassPayload): Promise<Buffer> {
  const certs = getAppleCertBuffers();
  if (!certs || !process.env.APPLE_TEAM_ID || !process.env.APPLE_PASS_TYPE_ID) {
    throw new Error('Apple Wallet certificates are not configured in environment variables.');
  }

  const firstLetter = payload.businessName.trim().charAt(0) || 'L';

  const [[icon1x, icon2x, logo2x], strip1x, strip2x] = await Promise.all([
    resolveLogoBuffers(payload.logoUrl, {
      bgColor: payload.bgColor,
      accentColor: payload.accentColor,
      letter: firstLetter,
    }),
    generateStampStripPng({
      stamps: payload.currentBalance,
      maxStamps: payload.targetCount,
      bgColor: payload.bgColor,
      accentColor: payload.accentColor,
      stampIcon: payload.stampIcon,
      width: 375,
      height: 123,
    }),
    generateStampStripPng({
      stamps: payload.currentBalance,
      maxStamps: payload.targetCount,
      bgColor: payload.bgColor,
      accentColor: payload.accentColor,
      stampIcon: payload.stampIcon,
      width: 750,
      height: 246,
    }),
  ]);

  const passJson = {
    formatVersion: 1,
    passTypeIdentifier: process.env.APPLE_PASS_TYPE_ID,
    teamIdentifier: process.env.APPLE_TEAM_ID,
    serialNumber: payload.serialNumber,
    organizationName: payload.businessName,
    description: `${payload.businessName} - כרטיס מועדון`,
    backgroundColor: hexToRgbString(payload.bgColor, 'rgb(30, 27, 24)'),
    foregroundColor: hexToRgbString(payload.textColor, 'rgb(255, 255, 255)'),
    labelColor: hexToRgbString(payload.accentColor, 'rgb(212, 163, 115)'),
    logoText: payload.businessName,
    authenticationToken: payload.authToken,
    ...(payload.appUrl.startsWith('https://')
      ? { webServiceURL: `${payload.appUrl.replace(/\/$/, '')}/api/apple` }
      : {}),
    ...(payload.location
      ? {
          locations: [
            {
              latitude: payload.location.latitude,
              longitude: payload.location.longitude,
              relevantText:
                payload.location.relevantText || `${payload.businessName} ממש קרוב אליך!`,
            },
          ],
        }
      : {}),
    storeCard: {
      headerFields: [
        {
          key: 'balance',
          label: 'חותמות',
          value: `${payload.currentBalance} / ${payload.targetCount}`,
          changeMessage: 'היתרה שלך עודכנה ל-%@',
        },
      ],
      secondaryFields: [
        { key: 'customer', label: 'חבר מועדון', value: payload.customerName },
        {
          key: 'reward',
          label: 'הטבה',
          value: payload.currentBalance >= payload.targetCount ? 'זכאי למימוש!' : payload.rewardTitle,
        },
      ],
      backFields: [
        ...(payload.promoMessage
          ? [
              {
                key: 'promoMessage',
                label: 'הודעה מהעסק',
                value: payload.promoMessage,
                changeMessage: '%@',
              },
            ]
          : []),
        {
          key: 'terms',
          label: 'תנאי המועדון',
          value: `צבור ${payload.targetCount} חותמות וקבל: ${payload.rewardTitle}.`,
        },
      ],
    },
    barcodes: [
      {
        message: payload.serialNumber,
        format: 'PKBarcodeFormatQR',
        messageEncoding: 'iso-8859-1',
        altText: payload.serialNumber,
      },
    ],
  };

  const pass = new PKPass(
    {
      'pass.json': Buffer.from(JSON.stringify(passJson)),
      'icon.png': icon1x,
      'icon@2x.png': icon2x,
      'logo.png': icon2x,
      'logo@2x.png': logo2x,
      'strip.png': strip1x,
      'strip@2x.png': strip2x,
    },
    certs
  );

  return pass.getAsBuffer();
}

export async function pushApplePassUpdates(pushTokens: string[]) {
  const certs = getAppleCertBuffers();
  if (!pushTokens.length || !certs || !process.env.APPLE_PASS_TYPE_ID) {
    return { sent: 0 };
  }

  const provider = new apn.Provider({
    cert: certs.signerCert,
    key: certs.signerKey,
    production: true,
  });

  const note = new apn.Notification();
  note.topic = process.env.APPLE_PASS_TYPE_ID;
  note.payload = {};

  try {
    const result = await provider.send(note, pushTokens);
    return { sent: result.sent.length, failedCount: result.failed.length };
  } finally {
    provider.shutdown();
  }
}
