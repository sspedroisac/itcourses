import type { MetadataRoute } from "next";

// === Utils ===
import siteConfig from "./config/site";

// === Robots ===
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
