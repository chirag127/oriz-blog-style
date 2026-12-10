// AdSense settings, read at build time. Ads stay off unless NEXT_PUBLIC_ADS_ENABLED is "true" and a
// publisher ID is set. Posts with `sensitive: true` never load ads (see components/ads/SiteAd.tsx).
export const ADS_ENABLED = process.env.NEXT_PUBLIC_ADS_ENABLED ?? 'false';
export const ADS_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? '';
export const ADS_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? '';

export const ANALYTICS = {
  cloudflareToken: process.env.NEXT_PUBLIC_CF_BEACON_TOKEN || undefined,
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || undefined,
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || undefined,
  posthog:
    process.env.NEXT_PUBLIC_POSTHOG_KEY && process.env.NEXT_PUBLIC_POSTHOG_HOST
      ? { key: process.env.NEXT_PUBLIC_POSTHOG_KEY, host: process.env.NEXT_PUBLIC_POSTHOG_HOST }
      : undefined,
};
