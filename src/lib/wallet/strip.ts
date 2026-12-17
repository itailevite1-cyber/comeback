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
    case 'star':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </g>`;
    case 'utensils':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
      </g>`;
    case 'flower':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="3"/><path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5"/>
      </g>`;
    case 'paw':
      return `<g transform="${t}" fill="${color}">
        <circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>
      </g>`;
    case 'heart':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
      </g>`;
    case 'trophy':
      return `<g transform="${t}" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
      </g>`;
    default:
      return `<path d="M${cx - 10} ${cy} L${cx - 3} ${cy + 8} L${cx + 11} ${cy - 8}" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />`;
  }
}

// Pure SVG vector digits (0-9) so numbers render crisply even without Linux system fonts
const DIGIT_PATHS: Record<string, string> = {
  '0': 'M2 1C2 0.45 2.45 0 3 0H7C7.55 0 8 0.45 8 1V11C8 11.55 7.55 12 7 12H3C2.45 12 2 11.55 2 11V1Z',
  '1': 'M3 2L5 0V12M3 12H7',
  '2': 'M2 2.5C2 1 3.2 0 5 0C6.8 0 8 1 8 2.5C8 4.5 2 8 2 12H8',
  '3': 'M2 1.5C2 0.5 3.5 0 5 0C6.8 0 8 1 8 2.5C8 4 6.8 5.5 5 5.5C7 5.5 8 7 8 9C8 10.8 6.8 12 5 12C3.2 12 2 11 2 9.8',
  '4': 'M6.5 12V0L1.5 8H8.5',
  '5': 'M8 0H2.5V5.2C3.2 4.7 4 4.5 5 4.5C6.8 4.5 8 5.8 8 8.2C8 10.5 6.8 12 4.8 12C3 12 2 11 2 9.8',
  '6': 'M7.5 1.5C6.8 0.5 5.8 0 4.8 0C3 0 2 1.8 2 6C2 10 3 12 5 12C6.8 12 8 10.5 8 8.5C8 6.5 6.8 5.2 5 5.2C3.5 5.2 2.4 6 2 7.2',
  '7': 'M2 0H8L3.5 12',
  '8': 'M5 5.5C3.5 5.5 2.5 4.5 2.5 2.8C2.5 1.2 3.5 0 5 0C6.5 0 7.5 1.2 7.5 2.8C7.5 4.5 6.5 5.5 5 5.5ZM5 5.5C3 5.5 2 6.8 2 8.8C2 10.8 3.2 12 5 12C6.8 12 8 10.8 8 8.8C8 6.8 7 5.5 5 5.5Z',
  '9': 'M2.5 10.5C3.2 11.5 4.2 12 5.2 12C7 12 8 10.2 8 6C8 2 7 0 5 0C3.2 0 2 1.5 2 3.5C2 5.5 3.2 6.8 5 6.8C6.5 6.8 7.6 6 8 4.8',
};

function renderVectorNumber(num: number, cx: number, cy: number, color: string): string {
  const str = String(num);
  const digitW = 11;
  const totalW = str.length * digitW;
  const startX = cx - totalW / 2;
  const startY = cy - 6;
  return str
    .split('')
    .map((ch, i) => {
      const d = DIGIT_PATHS[ch];
      if (!d) return '';
      return `<path d="${d}" transform="translate(${startX + i * digitW}, ${startY})" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`;
    })
    .join('');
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
        ${renderVectorNumber(i + 1, cx, cy, 'rgba(255,255,255,0.55)')}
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
