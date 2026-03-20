"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useCartSidebar } from "@/hooks/useCartSidebar";
import { formatPrice, truncate } from "@/lib/utils";
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Lock,
} from "lucide-react";

export function CartSidebar() {
  const { isOpen, closeCart } = useCartSidebar();
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems, clearCart } =
    useCartStore();
  const { isAuthenticated } = useAuthStore();

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, closeCart]);

  // Prevent body scroll
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const total = getTotalPrice();
  const itemCount = getTotalItems();

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-ink-950/40 backdrop-blur-sm z-40 animate-fade-in"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside className="fixed top-0 right-0 h-full w-full max-w-sm bg-cream z-50 flex flex-col shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-ink-100">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} className="text-ink-700" />
            <h2 className="font-display text-xl font-light text-ink-900">
              Cart
            </h2>
            {itemCount > 0 && (
              <span className="font-mono text-xs bg-gold text-ink-950 px-2 py-0.5 rounded-full font-medium">
                {itemCount}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="w-8 h-8 flex items-center justify-center hover:bg-parchment transition-colors rounded-sm text-ink-500 hover:text-ink-900"
            aria-label="Close cart"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        {!isAuthenticated ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-14 h-14 bg-parchment border border-ink-200 flex items-center justify-center mb-4">
              <Lock size={20} className="text-gold" />
            </div>
            <p className="font-display text-xl font-light text-ink-800 mb-2">
              Sign In Required
            </p>
            <p className="text-ink-500 text-sm mb-6">
              Please sign in to access your cart
            </p>
            <Link
              href="/login"
              onClick={closeCart}
              className="inline-flex items-center gap-2 bg-ink-950 text-cream px-6 py-3 text-sm font-medium hover:bg-ink-800 transition-colors"
            >
              Sign In
              <ArrowRight size={13} />
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <ShoppingBag size={40} className="text-ink-200 mb-4" />
            <p className="font-display text-xl font-light text-ink-800 mb-2">
              Your cart is empty
            </p>
            <p className="text-ink-500 text-sm mb-6">
              Discover our curated collection
            </p>
            <Link
              href="/products"
              onClick={closeCart}
              className="inline-flex items-center gap-2 bg-ink-950 text-cream px-6 py-3 text-sm font-medium hover:bg-ink-800 transition-colors"
            >
              Shop Now
              <ArrowRight size={13} />
            </Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 animate-fade-in"
                >
                  <Link
                    href={`/products/${item.product.id}`}
                    onClick={closeCart}
                    className="relative w-16 h-16 bg-parchment border border-ink-100 flex-shrink-0 hover:border-gold transition-colors"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.title}
                      fill
                      className="object-contain p-1.5"
                      sizes="64px"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-ink-400 uppercase tracking-wider">
                      {item.product.category}
                    </p>
                    <p className="text-sm text-ink-800 font-medium leading-snug mt-0.5">
                      {truncate(item.product.title, 40)}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      {/* Qty controls */}
                      <div className="flex items-center border border-ink-200">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="w-6 h-6 flex items-center justify-center text-ink-500 hover:bg-parchment transition-colors"
                          aria-label="Decrease"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="w-7 text-center text-xs font-mono font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-6 h-6 flex items-center justify-center text-ink-500 hover:bg-parchment transition-colors"
                          aria-label="Increase"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-light text-ink-900">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-ink-300 hover:text-red-400 transition-colors"
                          aria-label="Remove"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-ink-100 px-6 py-5 bg-parchment space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-ink-600 text-sm">Subtotal</span>
                <span className="font-display text-2xl font-light text-ink-900">
                  {formatPrice(total)}
                </span>
              </div>
              <Link
                href="/cart"
                onClick={closeCart}
                className="block w-full bg-ink-950 text-cream py-3.5 text-sm font-medium text-center hover:bg-ink-800 transition-colors"
              >
                View Cart & Checkout
              </Link>
              <button
                onClick={clearCart}
                className="block w-full text-xs text-ink-400 hover:text-red-400 transition-colors text-center py-1"
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>

      <style jsx global>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </>
  );
}
