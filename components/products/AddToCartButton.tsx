"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/types";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useCartSidebar } from "@/hooks/useCartSidebar";
import { ShoppingBag, Check, Minus, Plus, Lock } from "lucide-react";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem, items } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const { openCart } = useCartSidebar();
  const router = useRouter();

  const inCart = items.some((i) => i.product.id === product.id);

  function handleAdd() {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      openCart();
    }, 800);
  }

  if (!isAuthenticated) {
    return (
      <div className="space-y-3">
        <button
          onClick={() => router.push("/login")}
          className="w-full flex items-center justify-center gap-3 bg-ink-100 text-ink-500 border border-ink-200 py-4 text-sm font-medium cursor-pointer hover:bg-parchment transition-colors"
        >
          <Lock size={16} />
          Sign In to Add to Cart
        </button>
        <p className="text-xs text-ink-400 text-center">
          Create an account to start shopping
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Quantity selector */}
      {!inCart && (
        <div className="flex items-center gap-4">
          <span className="text-sm text-ink-600">Quantity</span>
          <div className="flex items-center border border-ink-200">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-10 h-10 flex items-center justify-center text-ink-500 hover:bg-parchment transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="w-12 text-center font-mono font-medium text-ink-800">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-10 h-10 flex items-center justify-center text-ink-500 hover:bg-parchment transition-colors"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Add button */}
      {inCart ? (
        <button
          onClick={openCart}
          className="w-full flex items-center justify-center gap-3 bg-green-50 border border-green-200 text-green-700 py-4 text-sm font-medium hover:bg-green-100 transition-colors"
        >
          <Check size={16} />
          View in Cart
        </button>
      ) : (
        <button
          onClick={handleAdd}
          disabled={added}
          className="w-full flex items-center justify-center gap-3 bg-ink-950 text-cream py-4 text-sm font-medium hover:bg-gold hover:text-ink-950 transition-colors disabled:opacity-80"
        >
          {added ? (
            <>
              <Check size={16} />
              Added to Cart!
            </>
          ) : (
            <>
              <ShoppingBag size={16} />
              Add to Cart
            </>
          )}
        </button>
      )}
    </div>
  );
}
