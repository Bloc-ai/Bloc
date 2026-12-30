import { absolute } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/auth/",
        "/onboarding",
        "/feed",
        "/registry/submit",
        "/login",
      ],
    },
    sitemap: absolute("/sitemap.xml"),
  };
}
