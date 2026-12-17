'use server';

import { revalidatePath } from 'next/cache';
import { getSession, updateCustomerName } from './customer-account';

export async function saveName(formData: FormData) {
  const session = await getSession();
  if (session.status !== 'active') return;
  const first = String(formData.get('firstName') ?? '').trim().slice(0, 60);
  const last = String(formData.get('lastName') ?? '').trim().slice(0, 60);
  if (!first) return;
  try {
    await updateCustomerName(session.accessToken, first, last);
  } catch {
    return;
  }
  revalidatePath('/profile');
}
