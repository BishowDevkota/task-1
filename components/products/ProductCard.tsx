"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { formatPrice, formatCategory, truncate } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useCartSidebar } from "@/hooks/useCartSidebar";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, items } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const { openCart } = useCartSidebar();
  const router = useRouter();
  const [adding, setAdding] = useState(false);

  const inCart = items.some((i) => i.product.id === product.id);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    if (inCart) {
      openCart();
      return;
    }

    setAdding(true);
    addItem(product, 1);
    setTimeout(() => {
      setAdding(false);
      openCart();
    }, 600);
  }

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <article className="bg-white border border-ink-100 overflow-hidden card-hover h-full flex flex-col">
        {/* Image */}
        <div className="relative aspect-square bg-parchment overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-6 group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className="font-mono text-[9px] tracking-[0.15em] uppercase bg-white/90 text-ink-500 px-2.5 py-1 border border-ink-100">
              {formatCategory(product.category)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <StarRating rating={product.rating.rate} size="sm" />
            <span className="font-mono text-xs text-ink-400">
              ({product.rating.count})
            </span>
          </div>

          <h3 className="text-sm font-medium text-ink-800 leading-snug mb-3 flex-1 group-hover:text-gold transition-colors">
            {truncate(product.title, 55)}
          </h3>

          <div className="flex items-center justify-between gap-2 mt-auto">
            <span className="font-display text-xl font-light text-ink-900">
              {formatPrice(product.price)}
            </span>

            <button
              onClick={handleAddToCart}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-all duration-200 ${
                inCart
                  ? "bg-green-50 border border-green-200 text-green-700"
                  : "bg-ink-950 text-cream hover:bg-gold hover:text-ink-950"
              }`}
              aria-label={inCart ? "In cart" : "Add to cart"}
            >
              {adding ? (
                <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
              ) : inCart ? (
                <Check size={12} />
              ) : (
                <ShoppingBag size={12} />
              )}
              {inCart ? "In Cart" : "Add"}
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}
