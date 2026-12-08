import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/data";

// Only the production deployment invites crawlers. Preview deployments share a
// public URL, and letting Google index those would put throwaway hostnames and
// half-finished content into search results alongside the real site.
//
// To hold production back from indexing while content is still being filled in,
// set ALLOW_INDEXING=false in the Vercel project's environment variables.
const isProduction = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : true;
const allowIndexing = process.env.ALLOW_INDEXING !== "false" && isProduction;

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
