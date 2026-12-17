import { redirect } from 'next/navigation';
import { SettingsView } from '@/components/SettingsView';
import { getShopifyConfig } from '@/lib/shopify';

export default function SettingsPage() {
  // The demo settings page edits a fake local profile; with a real store, accounts live on /profile.
  if (getShopifyConfig().isConnected) redirect('/profile');
  return <SettingsView />;
}
