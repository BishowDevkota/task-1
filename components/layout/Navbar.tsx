"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useCartSidebar } from "@/hooks/useCartSidebar";
import { ShoppingBag, User, LogOut, Menu, X } from "lucide-react";

import { useState, useEffect } from "react";

export function Navbar() {
  const pathname = usePathname();
  const { getTotalItems } = useCartStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { openCart } = useCartSidebar();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Hydration guard: only show real cart count after mount
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const totalItems = mounted ? getTotalItems() : 0;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/products?category=electronics", label: "Electronics" },
    { href: "/products?category=jewelery", label: "Jewellery" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.split("?")[0]);
  };

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-ink-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-xl font-light text-ink-900 tracking-wide hover:text-gold transition-colors flex-shrink-0"
        >
          Boutique
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`font-body text-sm transition-colors ${
                isActive(href)
                  ? "text-gold"
                  : "text-ink-600 hover:text-ink-900"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Auth */}
          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-xs text-ink-500 font-mono">
                {user?.username}
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 text-xs text-ink-500 hover:text-red-500 transition-colors"
                aria-label="Sign out"
              >
                <LogOut size={14} />
                <span className="hidden lg:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden md:flex items-center gap-1.5 text-xs text-ink-500 hover:text-gold transition-colors"
            >
              <User size={14} />
              Sign In
            </Link>
          )}

          {/* Cart */}
          <button
            onClick={openCart}
            className="relative flex items-center justify-center w-10 h-10 hover:bg-parchment transition-colors rounded-sm"
            aria-label={`Cart (${totalItems} items)`}
          >
            <ShoppingBag size={18} className="text-ink-700" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-ink-950 text-[10px] font-bold rounded-full flex items-center justify-center font-mono">
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 hover:bg-parchment transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-ink-100 bg-cream animate-fade-in">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm py-1 transition-colors ${
                  isActive(href)
                    ? "text-gold"
                    : "text-ink-700 hover:text-ink-900"
                }`}
              >
                {label}
              </Link>
            ))}
            <div className="border-t border-ink-100 pt-4">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm text-red-500"
                >
                  <LogOut size={14} />
                  Sign Out ({user?.username})
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-sm text-ink-600 hover:text-gold transition-colors"
                >
                  <User size={14} />
                  Sign In
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
