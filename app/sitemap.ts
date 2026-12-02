import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { site } from "./lib/site";

export const dynamic = "force-static";

// Source files whose content appears on each URL. The newest commit touching
// any of them becomes that URL's <lastmod>, so it changes only when the page does.
const pages: Record<string, string[]> = {
  "/": ["app/page.tsx", "app/components/ProjectFit.tsx", "app/components/WebsitePricing.tsx"],
  "/about": ["app/about/page.tsx"],
  "/services": ["app/services/page.tsx", "app/components/WebsitePricing.tsx"],
  "/work": ["app/work/page.tsx"],
  "/contact": ["app/contact/page.tsx"],
};

function lastCommitDate(files: string[]): Date | undefined {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], {
      encoding: "utf8",
    }).trim();
    return iso ? new Date(iso) : undefined;
  } catch {
    // No git history available (e.g. a shallow or archive build): omit lastmod
    // rather than publish an inaccurate one.
    return undefined;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(pages).map(([path, files]) => ({
    url: new URL(path, site.url).toString(),
    lastModified: lastCommitDate(files),
  }));
}
