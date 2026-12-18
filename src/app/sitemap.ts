import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/formations", "/pension-reeducation", "/evenements", "/avis", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "/evenements" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
