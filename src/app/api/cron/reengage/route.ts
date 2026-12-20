import { NextResponse } from 'next/server';
import { runAutoReengageJob } from '@/lib/reengage';

function isAuthorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET || process.env.ADMIN_SECRET;
  if (!secret) return true;
  const headerSecret = req.headers.get('x-cron-secret') || req.headers.get('x-admin-secret');
  const auth = req.headers.get('authorization');
  const bearer = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
  return headerSecret === secret || bearer === secret;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const result = await runAutoReengageJob();
    return NextResponse.json(result);
  } catch (err) {
    console.error('[AutoReengage Cron Error]', err);
    return NextResponse.json({ error: 'Cron failed' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  return GET(req);
}
