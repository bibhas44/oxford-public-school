import type { MetadataRoute } from "next";
import { SITE_URL, blogPosts, events } from "@/lib/data";
import { GALLERY_CATEGORIES } from "@/lib/gallery";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/academics", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/admission", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/notice-board", priority: 0.6, changeFrequency: "weekly" as const },
  { path: "/important-dates", priority: 0.6, changeFrequency: "weekly" as const },
  { path: "/co-curricular", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/events", priority: 0.6, changeFrequency: "weekly" as const },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly" as const },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/career", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/gallery", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/faculties", priority: 0.6, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...GALLERY_CATEGORIES.map((category) => ({
      url: `${SITE_URL}/gallery/${category}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...events.map((event) => ({
      url: `${SITE_URL}/events/${event.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
