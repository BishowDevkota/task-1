import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "https://boutique.example.com";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/login"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
