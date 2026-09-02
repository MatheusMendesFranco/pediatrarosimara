import type { MetadataRoute } from "next";
import { isPublic, origin } from "../lib/site";
export default function robots(): MetadataRoute.Robots {
  // noindex is carried by HTML/HTTP, not a disallow rule. Crawlers can read it.
  return {rules: {userAgent: "*", allow: "/"}, ...(isPublic && origin ? {sitemap: `${origin}/sitemap.xml`} : {})};
}
