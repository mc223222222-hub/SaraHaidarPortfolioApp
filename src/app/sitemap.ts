import type { MetadataRoute } from "next";
import { LOCALES, localizedUrl } from "@/lib/seo";
import publicationsData from "@/data/publicationsData.json";
import { releaseDateIso } from "@/lib/publications";

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"];

// Routes without the locale prefix. Each one is emitted once per locale with hreflang alternates.
// Add new routes here as pages are created (service pages, articles).
//
// lastModified must be the date the page's content REALLY last changed. It used to be "now" on every build,
// which tells Google every page changed every day, and Google learns to ignore the date for the whole site.
// Update the date here only when a page's content changes (dates below come from the git history).
// The English bodies of these four articles were rewritten from French on 2026-11-16 (PR #9). The French
// versions did not change, so only /en gets the newer date, which tells Google to re-crawl the English pages.
const ENGLISH_BODY_REWRITTEN = new Set([
  "appointment-difficulty",
  "jobs-in-tension",
  "obtaining-french-nationality",
  "seasonal-employee-visa",
]);
const ENGLISH_BODY_REWRITTEN_ON = "2026-11-16";

type Route = {
  path: string;
  priority: number;
  changeFrequency: ChangeFrequency;
  lastModified: string;
  lastModifiedEn?: string;
};

const ROUTES: Route[] = [
  { path: "", priority: 1, changeFrequency: "monthly", lastModified: "2026-10-13" },
  { path: "/areaOfExpertise", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-10-13" },
  { path: "/aboutMe", priority: 0.8, changeFrequency: "yearly", lastModified: "2026-10-13" },
  { path: "/publications", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-11-16" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly", lastModified: "2026-10-13" },
  ...publicationsData.content.map((pub) => ({
    path: `/publications/${pub.slug}`,
    priority: 0.6,
    changeFrequency: "yearly" as ChangeFrequency,
    lastModified: releaseDateIso(pub.releaseDate) ?? ENGLISH_BODY_REWRITTEN_ON,
    lastModifiedEn: ENGLISH_BODY_REWRITTEN.has(pub.slug) ? ENGLISH_BODY_REWRITTEN_ON : undefined,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap((r) =>
    LOCALES.map((locale) => ({
      url: localizedUrl(locale, r.path),
      lastModified: new Date(locale === "en" && r.lastModifiedEn ? r.lastModifiedEn : r.lastModified),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      alternates: {
        languages: {
          en: localizedUrl("en", r.path),
          fr: localizedUrl("fr", r.path),
          "x-default": localizedUrl("en", r.path),
        },
      },
    }))
  );
}
