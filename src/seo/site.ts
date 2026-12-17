
export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, "") ||
  "https://hasaanazeem.vercel.app"
);

export const SITE_NAME = "Hasaan Azeem";
export const PERSON_NAME = "Hasaan Azeem";

export const DEFAULT_TITLE =
  "Hasaan Azeem | Full Stack Software Engineer";

export const DEFAULT_DESCRIPTION =
  "Full Stack Software Engineer building web applications, business software, e-commerce platforms, and practical AI integrations & workflow automation.";

export const BOOKING_URL = "https://calendar.app.google/AUAQE4J2iuNRHGSy6";

export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const SOCIALS = {
  instagram: "https://www.instagram.com/autophile03/",
  youtube: "https://www.youtube.com/@hasaan_azeem",
  x: "https://x.com/hasaan_azeem",
  linkedin: "https://www.linkedin.com/in/hasaan-azeem/",
  github: "https://github.com/hasaan-azeem",
};

// Template leftovers that render the home page: canonicalise to "/"
const HOME_ALIASES = new Set([
  "/index-dark",
  "/index-5",
  "/index-5-dark",
]);

export function canonicalPath(pathname: string) {
  if (HOME_ALIASES.has(pathname)) return "/";

  return pathname.length > 1
    ? pathname.replace(/\/+$/, "")
    : pathname;
}

export function pageDates(path: string) {
  try {
    return __PAGE_DATES__[path];
  } catch {
    return undefined;
  }
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function absUrl(path: string) {
  return SITE_URL + (path === "/" ? "/" : path);
}

type PageMetaInput = {
  title: string;
  description?: string;
  image?: string;
  noindex?: boolean;
};

/**
 * Shared by the client (PageMeta effect) and the build-time prerenderer.
 */
export function buildMeta(
  input: PageMetaInput,
  pathname: string,
  extra: object[] = []
) {
  const path = canonicalPath(pathname);
  const url = absUrl(path);
  const isHome = path === "/";

  const fullTitle = input.title.includes(SITE_NAME)
    ? input.title
    : `${input.title} | ${SITE_NAME}`;

  const description = input.description || DEFAULT_DESCRIPTION;
  const image = input.image || OG_IMAGE;
  const noindex = !!input.noindex;

  const crumbs = isHome
    ? []
    : [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: input.title.replace(` | ${SITE_NAME}`, ""),
          item: url,
        },
      ];

  const websiteId = `${SITE_URL}/#website`;
  const personId = `${SITE_URL}/#person`;
  const webpageId = `${url}#webpage`;
  const jsonLd: object[] = noindex
    ? []
    : [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": websiteId,
          url: absUrl("/"),
          name: SITE_NAME,
          description: DEFAULT_DESCRIPTION,
          inLanguage: "en",
          publisher: { "@id": personId },
        },
        {
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": personId,
          name: PERSON_NAME,
          url: absUrl("/"),
          image: OG_IMAGE,
          jobTitle: "Full Stack Software Engineer",
          description: DEFAULT_DESCRIPTION,
          email: "hasaanazeem07@outlook.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lahore",
            addressCountry: "PK",
          },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "University of Gujrat",
          },
          knowsAbout: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Node.js",
            "Express",
            "Python",
            "FastAPI",
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "AI Integration",
            "Workflow Automation",
            "Web Security",
          ],
          sameAs: Object.values(SOCIALS),
        },
        {
          "@context": "https://schema.org",
          "@type":
            path === "/contact"
              ? ["WebPage", "ContactPage"]
              : "WebPage",
          "@id": webpageId,
          url,
          name: fullTitle,
          description,
          inLanguage: "en",
          isPartOf: {
            "@id": websiteId,
          },
          about: {
            "@id": personId,
          },
          ...(crumbs.length
            ? { breadcrumb: { "@id": `${url}#breadcrumb` } }
            : {}),
          primaryImageOfPage: {
            "@type": "ImageObject",
            "@id": `${url}#primaryimage`,
            url: image,
          },
          ...(pageDates(path) && !isHome
            ? {
                datePublished: pageDates(path)!.published,
                dateModified: pageDates(path)!.modified,
                author: {
                  "@id": personId,
                },
              }
            : {}),
        },
        ...(crumbs.length
          ? [
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumb`,
                itemListElement: crumbs,
              },
            ]
          : []),
        ...extra,
      ];

  return {
    path,
    url,
    isHome,
    fullTitle,
    description,
    image,
    noindex,
    jsonLd,
  };
}

export function itemListSchema(
  name: string,
  items: {
    name: string;
    url?: string;
    description?: string;
  }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.url ? { url: it.url } : {}),
      ...(it.description ? { description: it.description } : {}),
    })),
  };
}
