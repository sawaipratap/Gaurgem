import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { COOKIE, exchangeCode, idTokenNonce, sessionCookies, siteOrigin } from '@/lib/customer-account';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const origin = siteOrigin(req);
  const url = new URL(req.url);
  const fail = (reason: string) => {
    const res = NextResponse.redirect(`${origin}/profile?error=${reason}`);
    res.cookies.delete(COOKIE.oauth);
    return res;
  };

  if (url.searchParams.get('error')) return fail('denied');
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');

  const raw = (await cookies()).get(COOKIE.oauth)?.value;
  if (!code || !state || !raw) return fail('session_expired');
  let saved: { v: string; s: string; n: string };
  try {
    saved = JSON.parse(raw);
  } catch {
    return fail('session_expired');
  }
  if (saved.s !== state) return fail('state_mismatch');

  try {
    const tokens = await exchangeCode(origin, code, saved.v);
    if (tokens.id_token && idTokenNonce(tokens.id_token) !== saved.n) return fail('nonce_mismatch');
    const res = NextResponse.redirect(`${origin}/profile`);
    for (const c of sessionCookies(origin, tokens)) res.cookies.set(c.name, c.value, c.options);
    res.cookies.delete(COOKIE.oauth);
    return res;
  } catch {
    return fail('token_exchange_failed');
  }
}
