import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { productsApi } from "@/lib/api";
import { ProductPageProps } from "@/types";
import { formatPrice, formatCategory } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import { ArrowLeft, Package, ShieldCheck, RotateCcw } from "lucide-react";

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  // Next.js 15: await the params Promise
  const { id } = await params;
  const { data: product } = await productsApi.getById(parseInt(id));
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  // Next.js 15: await the params Promise
  const { id: rawId } = await params;
  const id = parseInt(rawId);
  if (isNaN(id)) notFound();

  const { data: product, error } = await productsApi.getById(id);

  if (error || !product) notFound();

  return (
    <div className="min-h-screen bg-cream">
      {/* Breadcrumb */}
      <div className="border-b border-ink-100 bg-parchment">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3 text-sm">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-ink-500 hover:text-gold transition-colors"
          >
            <ArrowLeft size={14} />
            Products
          </Link>
          <span className="text-ink-300">/</span>
          <Link
            href={`/products?category=${encodeURIComponent(product.category)}`}
            className="text-ink-500 hover:text-gold transition-colors capitalize"
          >
            {formatCategory(product.category)}
          </Link>
          <span className="text-ink-300">/</span>
          <span className="text-ink-700 truncate max-w-[200px]">
            {product.title}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Image */}
          <div className="animate-fade-in">
            <div className="relative bg-white border border-ink-100 p-12 aspect-square">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain p-8"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {/* Category badge */}
              <div className="absolute top-4 left-4">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase bg-parchment border border-ink-100 text-ink-600 px-3 py-1">
                  {formatCategory(product.category)}
                </span>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="animate-slide-up">
            <div className="mb-6">
              <StarRating rating={product.rating.rate} size="md" />
              <p className="font-mono text-xs text-ink-400 mt-1">
                {product.rating.count} reviews
              </p>
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-light text-ink-900 mb-6 leading-tight">
              {product.title}
            </h1>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="font-display text-4xl font-light text-ink-900">
                {formatPrice(product.price)}
              </span>
            </div>

            <p className="text-ink-600 leading-relaxed mb-10 text-sm md:text-base">
              {product.description}
            </p>

            {/* Add to cart */}
            <AddToCartButton product={product} />

            {/* Guarantees */}
            <div className="mt-10 pt-8 border-t border-ink-100 space-y-4">
              {[
                {
                  Icon: Package,
                  label: "Free Shipping",
                  desc: "On orders over $50",
                },
                {
                  Icon: RotateCcw,
                  label: "Free Returns",
                  desc: "Within 30 days",
                },
                {
                  Icon: ShieldCheck,
                  label: "Secure Payment",
                  desc: "SSL encrypted checkout",
                },
              ].map(({ Icon, label, desc }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-parchment border border-ink-100 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-800">{label}</p>
                    <p className="text-xs text-ink-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: product.title,
            image: product.image,
            description: product.description,
            category: product.category,
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: product.price,
              availability: "https://schema.org/InStock",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: product.rating.rate,
              reviewCount: product.rating.count,
            },
          }),
        }}
      />
    </div>
  );
}
