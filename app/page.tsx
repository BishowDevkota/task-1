import Link from "next/link";
import { productsApi } from "@/lib/api";
import { ProductCard } from "@/components/products/ProductCard";
import { ArrowRight, Star, ShieldCheck, RefreshCw } from "lucide-react";
import { Product } from "@/types";

export default async function HomePage() {
  const { data: products } = await productsApi.getAll("asc", 4);
  const featured: Product[] = products?.slice(0, 4) ?? [];

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-ink-950 overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-gold-light blur-[80px]" />
        </div>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <p className="font-mono text-gold text-xs tracking-[0.3em] uppercase mb-8 animate-fade-in">
            Est. 2024 · Curated Commerce
          </p>
          <h1
            className="font-display text-[clamp(3.5rem,10vw,8rem)] leading-[0.9] font-light text-cream mb-8 animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            The Art of
            <br />
            <em className="italic text-gold">Fine Goods</em>
          </h1>
          <p
            className="text-ink-300 text-lg font-light max-w-xl mx-auto mb-12 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            Explore a curated selection of electronics, jewelry, and fashion —
            handpicked for those with discerning taste.
          </p>
          <div
            className="flex items-center justify-center gap-4 animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 bg-gold text-ink-950 px-8 py-4 font-body font-medium text-sm tracking-wide hover:bg-gold-light transition-colors duration-200"
            >
              Shop Collection
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/products?category=electronics"
              className="inline-flex items-center gap-3 border border-ink-700 text-ink-200 px-8 py-4 font-body font-medium text-sm tracking-wide hover:border-gold hover:text-gold transition-colors duration-200"
            >
              Electronics
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-gold-dark opacity-60" />
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-parchment border-y border-ink-100">
        <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-3 gap-8">
          {[
            { icon: ShieldCheck, label: "Secure Checkout", sub: "256-bit SSL" },
            {
              icon: RefreshCw,
              label: "Free Returns",
              sub: "30-day guarantee",
            },
            { icon: Star, label: "Curated Quality", sub: "Expert selection" },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-4 justify-center">
              <Icon size={20} className="text-gold flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-ink-800">{label}</p>
                <p className="text-xs text-ink-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-mono text-gold text-xs tracking-[0.25em] uppercase mb-3">
                Hand-Picked
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-ink-900">
                Featured Pieces
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm text-ink-500 hover:text-gold transition-colors"
            >
              View all
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product, i) => (
              <div
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Category Grid */}
      <section className="bg-ink-950 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="font-mono text-gold text-xs tracking-[0.25em] uppercase mb-3">
              Browse By
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-cream">
              Categories
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                name: "electronics",
                label: "Electronics",
                icon: ArrowRight, // Lucide icon for example, replace with a more suitable one if desired
                desc: "Cutting-edge tech",
              },
              {
                name: "jewelery",
                label: "Jewellery",
                icon: Star, // Lucide icon for example, replace with a more suitable one if desired
                desc: "Fine accessories",
              },
              {
                name: "men's clothing",
                label: "Men's Wear",
                icon: ShieldCheck, // Lucide icon for example, replace with a more suitable one if desired
                desc: "Refined style",
              },
              {
                name: "women's clothing",
                label: "Women's Wear",
                icon: RefreshCw, // Lucide icon for example, replace with a more suitable one if desired
                desc: "Elegant fashion",
              },
            ].map(({ name, label, icon: Icon, desc }) => (
              <Link
                key={name}
                href={`/products?category=${encodeURIComponent(name)}`}
                className="group relative bg-ink-900 border border-ink-800 p-8 hover:border-gold transition-colors duration-300 text-center"
              >
                <div className="flex items-center justify-center mb-4">
                  <Icon size={36} className="text-gold" />
                </div>
                <p className="text-cream font-medium mb-1">{label}</p>
                <p className="text-ink-500 text-xs">{desc}</p>
                <div className="absolute bottom-0 left-0 h-px w-0 bg-gold group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-100 bg-parchment">
        <div className="max-w-7xl mx-auto px-6 py-12 text-center">
          <p className="font-display text-2xl text-ink-800 mb-2">Boutique</p>
          <p className="text-ink-400 text-sm">
            © 2024 · Built with the Fake Store API
          </p>
        </div>
      </footer>
    </div>
  );
}
