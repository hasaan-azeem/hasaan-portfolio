export const DEFAULT_SITE_URL = "https://www.hasaanbuilds.online";

export function getSiteUrl(configuredUrl?: string) {
  return (configuredUrl?.trim() || DEFAULT_SITE_URL).replace(/\/+$/, "");
}
