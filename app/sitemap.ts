import { MetadataRoute } from "next";
import { productsApi } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://boutique.example.com";

  const { data: products } = await productsApi.getAll();
  const productUrls: MetadataRoute.Sitemap =
    products?.map((product) => ({
      url: `${baseUrl}/products/${product.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    })) ?? [];

  const { data: categories } = await productsApi.getCategories();
  const categoryUrls: MetadataRoute.Sitemap =
    categories?.map((cat) => ({
      url: `${baseUrl}/products?category=${encodeURIComponent(cat)}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    })) ?? [];

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...categoryUrls,
    ...productUrls,
  ];
}
