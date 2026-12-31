import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy/", "/terms/", "/support/", "/kidscare/", "/kidscare/privacy/", "/kidscare/support/", "/verbatimly/", "/verbatimly/privacy/", "/verbatimly/support/"].map(path => ({ url: `${site.url}${path}`, changeFrequency: path === "/" ? "monthly" : "yearly", priority: path === "/" ? 1 : 0.5 }));
}
