"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { formatPrice, truncate } from "@/lib/utils";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Lock } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems } =
    useCartStore();
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-6">
        <div className="text-center max-w-sm animate-slide-up">
          <div className="w-16 h-16 bg-parchment border border-ink-200 flex items-center justify-center mx-auto mb-6">
            <Lock size={24} className="text-gold" />
          </div>
          <h1 className="font-display text-3xl font-light text-ink-900 mb-3">
            Sign In Required
          </h1>
          <p className="text-ink-500 text-sm mb-8">
            Please sign in to view and manage your cart.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-ink-950 text-cream px-8 py-3 text-sm font-medium hover:bg-ink-800 transition-colors"
          >
            Sign In
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-6">
        <div className="text-center max-w-sm animate-slide-up">
          <div className="w-16 h-16 bg-parchment border border-ink-200 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={24} className="text-ink-400" />
          </div>
          <h1 className="font-display text-3xl font-light text-ink-900 mb-3">
            Your Cart is Empty
          </h1>
          <p className="text-ink-500 text-sm mb-8">
            Discover our curated collection of fine goods.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-ink-950 text-cream px-8 py-3 text-sm font-medium hover:bg-ink-800 transition-colors"
          >
            Start Shopping
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  const total = getTotalPrice();
  const itemCount = getTotalItems();
  const shipping = total > 50 ? 0 : 9.99;
  const tax = total * 0.08;

  return (
    <div className="min-h-screen bg-cream">
      <div className="border-b border-ink-100 bg-parchment">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="font-display text-4xl font-light text-ink-900">
            Your Cart
          </h1>
          <p className="text-ink-500 text-sm mt-1">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => (
              <div
                key={item.product.id}
                className="bg-white border border-ink-100 p-6 animate-slide-up flex gap-6"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                {/* Image */}
                <Link
                  href={`/products/${item.product.id}`}
                  className="relative w-24 h-24 bg-parchment flex-shrink-0 border border-ink-100 hover:border-gold transition-colors"
                >
                  <Image
                    src={item.product.image}
                    alt={item.product.title}
                    fill
                    className="object-contain p-2"
                    sizes="96px"
                  />
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-ink-400">
                        {item.product.category}
                      </span>
                      <Link href={`/products/${item.product.id}`}>
                        <h3 className="font-medium text-ink-800 text-sm mt-0.5 hover:text-gold transition-colors leading-snug">
                          {truncate(item.product.title, 60)}
                        </h3>
                      </Link>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-ink-300 hover:text-red-400 transition-colors flex-shrink-0 mt-0.5"
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    {/* Quantity */}
                    <div className="flex items-center border border-ink-200">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-ink-500 hover:text-ink-900 hover:bg-parchment transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-10 text-center text-sm font-mono font-medium text-ink-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-ink-500 hover:text-ink-900 hover:bg-parchment transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-display text-xl font-light text-ink-900">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-ink-400 font-mono">
                          {formatPrice(item.product.price)} each
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-ink-100 p-6 sticky top-6 animate-fade-in">
              <h2 className="font-display text-2xl font-light text-ink-900 mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-ink-600">
                  <span>
                    Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
                  </span>
                  <span className="font-mono">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Shipping</span>
                  <span className="font-mono">
                    {shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-mono">{formatPrice(tax)}</span>
                </div>

                {total <= 50 && (
                  <p className="text-xs text-ink-400 bg-parchment p-3 border border-ink-100">
                    Add{" "}
                    <span className="text-gold font-medium">
                      {formatPrice(50 - total)}
                    </span>{" "}
                    more for free shipping
                  </p>
                )}

                <div className="pt-4 border-t border-ink-100 flex justify-between items-baseline">
                  <span className="font-medium text-ink-900">Total</span>
                  <span className="font-display text-2xl font-light text-ink-900">
                    {formatPrice(total + shipping + tax)}
                  </span>
                </div>
              </div>

              <button className="w-full mt-6 bg-ink-950 text-cream py-4 font-medium text-sm tracking-wide hover:bg-ink-800 transition-colors flex items-center justify-center gap-2">
                Proceed to Checkout
                <ArrowRight size={14} />
              </button>

              <Link
                href="/products"
                className="block text-center mt-4 text-sm text-ink-500 hover:text-gold transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
