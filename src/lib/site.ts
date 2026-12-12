/** Site-wide settings. Edit these to change the name, tagline, etc. */
export const site = {
  name: "Mark 10:14",
  subtitle: "Children's Sermons",
  description:
    "A collection of children's sermons and object lessons, free for churches, teachers, and families to use.",
  /**
   * The public address of the site, with no trailing slash. Used for canonical
   * URLs, the sitemap, robots.txt, and social share links.
   * Set SITE_URL when building, or change the fallback here once you have a domain.
   */
  url: (process.env.SITE_URL ?? "https://YOUR-PROJECT-ID.web.app").replace(
    /\/$/,
    "",
  ),
  /** Shown as the author in search-engine structured data. */
  author: "Mark 10:14 Sermons",
  verse: {
    text: "Let the little children come to me, and do not hinder them, for the kingdom of God belongs to such as these.",
    reference: "Mark 10:14 (NIV)",
  },
};

/**
 * The preview image shown when a page is shared (Facebook, iMessage, Slack...).
 * public/og-image.png — replace it with your own 1200×630 image any time.
 */
export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${site.name} · ${site.subtitle}`,
};

/**
 * Open Graph fields shared by every page. Next.js replaces (does not merge) a
 * parent's openGraph object, so pages spread this into their own.
 */
export const baseOpenGraph = {
  siteName: site.name,
  locale: "en_US",
  images: [ogImage],
};

/** Absolute URL for a site path, e.g. absoluteUrl("/about/"). */
export function absoluteUrl(path: string): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
