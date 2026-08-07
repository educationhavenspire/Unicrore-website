import type { MetadataRoute } from "next";
import { POLICY_PAGES } from "@/content/policy-pages";

const BASE_URL = "https://www.unicrore.com";

const MAIN_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/product", priority: 0.9, changeFrequency: "weekly" },
  { path: "/about-us", priority: 0.7, changeFrequency: "monthly" },
  { path: "/company-profile", priority: 0.6, changeFrequency: "monthly" },
  { path: "/become-a-partner", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact-us", priority: 0.6, changeFrequency: "monthly" },
  { path: "/account-opening", priority: 0.7, changeFrequency: "monthly" },
  { path: "/fund-transfer", priority: 0.5, changeFrequency: "monthly" },
  { path: "/downloads", priority: 0.4, changeFrequency: "monthly" },
  { path: "/portfolio-checkup", priority: 0.5, changeFrequency: "monthly" },
  { path: "/notice-board", priority: 0.4, changeFrequency: "weekly" },
  { path: "/holiday-calendar", priority: 0.3, changeFrequency: "monthly" },
  { path: "/resources", priority: 0.5, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const mainEntries = MAIN_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const policyEntries = Object.keys(POLICY_PAGES).map((slug) => ({
    url: `${BASE_URL}/policies/${slug}`,
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  return [...mainEntries, ...policyEntries];
}
