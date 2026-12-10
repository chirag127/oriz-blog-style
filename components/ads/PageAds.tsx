import { AdSlot, AdsProvider } from '@chirag127/ads';
import type { ReactNode } from 'react';
import { ADS_CLIENT, ADS_ENABLED, ADS_SLOT } from '@/lib/ads';

/**
 * Ads are decided per page, not in the root layout, so a `sensitive: true` post never loads the AdSense
 * script at all (Auto ads included). Everything else follows the global switch NEXT_PUBLIC_ADS_ENABLED.
 */
export function PageAds({
  sensitive,
  children,
}: {
  readonly sensitive: boolean;
  readonly children: ReactNode;
}) {
  return (
    <AdsProvider enabled={sensitive ? false : ADS_ENABLED} client={ADS_CLIENT}>
      {children}
    </AdsProvider>
  );
}

/** A reserved ad slot below the main content. Renders nothing on sensitive pages or without a slot ID. */
export function InlineAd({ sensitive }: { readonly sensitive: boolean }) {
  if (sensitive || !ADS_SLOT) return null;
  return <AdSlot slot={ADS_SLOT} />;
}
