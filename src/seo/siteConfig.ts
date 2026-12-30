export const DEFAULT_SITE_URL = "https://www.hasaanbuilds.online";

export function getSiteUrl(configuredUrl?: string) {
  void configuredUrl;
  return DEFAULT_SITE_URL;
}
