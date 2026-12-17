import { NextResponse } from 'next/server';
import { generateStampStripPng } from '@/lib/wallet/strip';
import { getPassWithDesign } from '@/lib/wallet/sync';

export async function GET(
  _req: Request,
  context: { params: Promise<{ serialNumber: string }> }
) {
  const { serialNumber } = await context.params;
  const data = await getPassWithDesign(serialNumber);
  if (!data) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const { pass, selectedDesign } = data;
  const png = await generateStampStripPng({
    stamps: pass.currentBalance,
    maxStamps: pass.program.targetCount,
    bgColor: selectedDesign.bgColor,
    accentColor: selectedDesign.accentColor,
    stampIcon: selectedDesign.stampIcon,
  });

  return new NextResponse(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'no-store',
    },
  });
}
