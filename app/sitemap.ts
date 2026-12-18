import type { MetadataRoute } from "next";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const baseUrl = "https://www.wearecapa.es";

// Generated at build time from the filesystem.
export const dynamic = "force-static";

const PAGE_FILE = /^page\.(tsx|ts|jsx|js|mdx)$/;

// Walks app/ and returns every static route that has a page file.
// Skips dynamic segments ([slug]), private folders (_x), parallel routes (@x)
// and api/; route groups ((group)) don't add a segment to the URL.
function collectRoutes(dir: string, segments: string[] = []): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const routes: string[] = [];

  if (entries.some((entry) => entry.isFile() && PAGE_FILE.test(entry.name))) {
    routes.push("/" + segments.join("/"));
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    if (
      name.startsWith("[") ||
      name.startsWith("_") ||
      name.startsWith("@") ||
      (segments.length === 0 && name === "api")
    ) {
      continue;
    }
    const isGroup = name.startsWith("(") && name.endsWith(")");
    routes.push(
      ...collectRoutes(join(dir, name), isGroup ? segments : [...segments, name]),
    );
  }

  return routes;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = collectRoutes(join(process.cwd(), "app")).sort();

  return routes.map((route) => ({
    url: route === "/" ? baseUrl : `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
