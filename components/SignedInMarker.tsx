'use client';

import { useEffect } from 'react';

/** Leaves a small, token-free cookie so the header can show "Hi, name" for a signed-in customer. */
export function SignedInMarker({ firstName }: { firstName?: string | null }) {
  useEffect(() => {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    const base = `; Path=/; Max-Age=${60 * 60 * 24 * 30}; SameSite=Lax${secure}`;
    document.cookie = `ga_in=1${base}`;
    document.cookie = firstName
      ? `ga_name=${encodeURIComponent(firstName)}${base}`
      : `ga_name=; Path=/; Max-Age=0`;
    window.dispatchEvent(new Event('ga:session'));
  }, [firstName]);
  return null;
}
