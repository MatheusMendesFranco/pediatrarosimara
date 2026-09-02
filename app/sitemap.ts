import type { MetadataRoute } from "next";
import { isPublic, origin, site } from "../lib/site";
export default function sitemap(): MetadataRoute.Sitemap {return isPublic && origin ? ["/", "/privacidade", "/termos", "/contato"].map(path=>({url:new URL(path,origin!).href,lastModified:site.contentUpdated})) : [];}
