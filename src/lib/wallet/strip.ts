import sharp from 'sharp';

export type StampIconKey =
  | 'coffee'
  | 'icecream'
  | 'scissors'
  | 'burger'
  | 'car'
  | 'bakery'
  | 'pizza'
  | 'gym'
  | 'beauty'
  | 'star';

export interface StripRenderOptions {
  stamps: number;
  maxStamps: number;
  bgColor?: string;
  accentColor?: string;
  stampIcon?: string;
  width?: number;
  height?: number;
}

function getStampIconSvgPath(icon: string, cx: number, cy: number, color: string): string {
  // Centered around (cx, cy) inside a ~28x28 box
  const t = `translate(${cx - 12}, ${cy - 12})`;
  switch (icon) {
    case 'coffee':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>
      </g>`;
    case 'scissors':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88"/><path d="M14.47 14.48 20 20"/><path d="M8.12 8.12 12 12"/>
      </g>`;
    case 'icecream':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11"/><path d="M17 7A5 5 0 0 0 7 7"/><path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4"/>
      </g>`;
    case 'burger':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 11h16a8 8 0 0 0-16 0Z"/><path d="M3 15h18"/><path d="M5 19h14a2 2 0 0 0 2-2H3a2 2 0 0 0 2 2Z"/>
      </g>`;
    case 'car':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>
      </g>`;
    case 'pizza':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2 3 20l18-5Z"/><circle cx="11" cy="12" r="1.2" fill="${color}"/><circle cx="14" cy="15" r="1.2" fill="${color}"/>
      </g>`;
    case 'bakery':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4.6 13.11 5.79 9.5A4 4 0 0 1 9.6 7h4.8a4 4 0 0 1 3.8 2.5l1.2 3.61a2.5 2.5 0 0 1-2.37 3.39H7a2.5 2.5 0 0 1-2.4-3.39Z"/><line x1="9" y1="7" x2="8" y2="12"/><line x1="15" y1="7" x2="16" y2="12"/>
      </g>`;
    case 'gym':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6.5 6.5 17.5 17.5"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>
      </g>`;
    case 'beauty':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2Z"/>
      </g>`;
    default:
      return `<path d="M${cx - 10} ${cy} L${cx - 3} ${cy + 8} L${cx + 11} ${cy - 8}" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />`;
  }
}

/**
 * Generates a dynamic stamp strip PNG for Apple Wallet and Google Wallet.
 */
export async function generateStampStripPng({
  stamps,
  maxStamps,
  bgColor = '#1E1B18',
  accentColor = '#D4A373',
  stampIcon = 'coffee',
  width = 750,
  height = 246,
}: StripRenderOptions): Promise<Buffer> {
  const cols = maxStamps <= 6 ? maxStamps : Math.ceil(maxStamps / 2);
  const rows = maxStamps <= 6 ? 1 : 2;
  const circleRadius = rows === 1 ? 36 : 30;
  const gapX = cols <= 4 ? 135 : cols === 5 ? 115 : 98;
  const gapY = 88;
  const startX = (width - (cols - 1) * gapX) / 2;
  const startY = rows === 1 ? height / 2 : height / 2 - gapY / 2 + 4;

  let circlesSvg = '';
  for (let i = 0; i < maxStamps; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = startX + col * gapX;
    const cy = startY + row * gapY;
    const isFilled = i < stamps;
    const isReward = i === maxStamps - 1;

    if (isFilled) {
      circlesSvg += `
        <circle cx="${cx}" cy="${cy}" r="${circleRadius}" fill="${accentColor}" />
        ${getStampIconSvgPath(stampIcon, cx, cy, bgColor)}
      `;
    } else if (isReward) {
      circlesSvg += `
        <circle cx="${cx}" cy="${cy}" r="${circleRadius}"
                fill="rgba(255,255,255,0.08)"
                stroke="${accentColor}"
                stroke-width="3"
                stroke-dasharray="6 4" />
        <g transform="translate(${cx - 11}, ${cy - 11})" stroke="${accentColor}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>
        </g>
      `;
    } else {
      circlesSvg += `
        <circle cx="${cx}" cy="${cy}" r="${circleRadius}"
                fill="rgba(255,255,255,0.05)"
                stroke="rgba(255,255,255,0.25)"
                stroke-width="2" />
        <text x="${cx}" y="${cy + 6}" text-anchor="middle"
              font-family="Arial, sans-serif" font-size="16" font-weight="bold"
              fill="rgba(255,255,255,0.45)">${i + 1}</text>
      `;
    }
  }

  const svg = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="${bgColor}" />
      ${circlesSvg}
    </svg>
  `;

  return sharp(Buffer.from(svg)).png().toBuffer();
}

export async function generateBrandIconPng({
  size = 87,
  bgColor = '#D4A373',
  textColor = '#1E1B18',
  letter = 'C',
}: {
  size?: number;
  bgColor?: string;
  textColor?: string;
  letter?: string;
}): Promise<Buffer> {
  const safeLetter = (letter || 'C').slice(0, 1).toUpperCase();
  const svg = `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" rx="${Math.round(size * 0.22)}" fill="${bgColor}" />
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
            font-family="Arial, sans-serif" font-size="${Math.round(size * 0.52)}" font-weight="bold"
            fill="${textColor}">${safeLetter}</text>
    </svg>
  `;
  return sharp(Buffer.from(svg)).png().toBuffer();
}
