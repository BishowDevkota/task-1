"use client";

import { ProductFilters } from "@/types";
import { formatCategory, formatPrice } from "@/lib/utils";
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ProductFiltersPanelProps {
  filters: ProductFilters;
  categories: string[];
  maxPrice: number;
  onFilterChange: <K extends keyof ProductFilters>(
    key: K,
    value: ProductFilters[K]
  ) => void;
}

export function ProductFiltersPanel({
  filters,
  categories,
  maxPrice,
  onFilterChange,
}: ProductFiltersPanelProps) {
  const [searchInput, setSearchInput] = useState(filters.search);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounce search
  function handleSearchChange(value: string) {
    setSearchInput(value);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      onFilterChange("search", value);
    }, 350);
  }

  // Sync external search changes (e.g. from URL)
  useEffect(() => {
    setSearchInput(filters.search);
  }, [filters.search]);

  const [localMin, setLocalMin] = useState(filters.minPrice);
  const [localMax, setLocalMax] = useState(
    filters.maxPrice < Infinity ? filters.maxPrice : maxPrice
  );

  function applyPriceRange() {
    onFilterChange("minPrice", localMin);
    onFilterChange("maxPrice", localMax < maxPrice ? localMax : Infinity);
  }

  return (
    <div className="space-y-8">
      {/* Search */}
      <div>
        <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-ink-400 mb-3">
          Search
        </h3>
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
          />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search products…"
            className="w-full bg-white border border-ink-200 text-ink-800 text-sm pl-9 pr-4 py-2.5 focus:outline-none focus:border-gold transition-colors placeholder:text-ink-400"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-ink-400 mb-3">
          Category
        </h3>
        <div className="space-y-1">
          <button
            onClick={() => onFilterChange("category", "all")}
            className={`w-full text-left px-3 py-2 text-sm transition-colors rounded-sm ${
              filters.category === "all"
                ? "bg-ink-950 text-cream"
                : "text-ink-600 hover:bg-parchment hover:text-ink-900"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterChange("category", cat)}
              className={`w-full text-left px-3 py-2 text-sm transition-colors rounded-sm capitalize ${
                filters.category === cat
                  ? "bg-ink-950 text-cream"
                  : "text-ink-600 hover:bg-parchment hover:text-ink-900"
              }`}
            >
              {formatCategory(cat)}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-ink-400 mb-3">
          Price Range
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-ink-500">
            <span>{formatPrice(localMin)}</span>
            <span>{localMax >= maxPrice ? "Max" : formatPrice(localMax)}</span>
          </div>

          {/* Min price slider */}
          <div>
            <label className="text-xs text-ink-400 mb-1 block">Min</label>
            <input
              type="range"
              min={0}
              max={maxPrice}
              step={1}
              value={localMin}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (val < localMax) setLocalMin(val);
              }}
              onMouseUp={applyPriceRange}
              onTouchEnd={applyPriceRange}
              className="w-full accent-gold h-1.5 cursor-pointer"
            />
          </div>

          {/* Max price slider */}
          <div>
            <label className="text-xs text-ink-400 mb-1 block">Max</label>
            <input
              type="range"
              min={0}
              max={maxPrice}
              step={1}
              value={localMax}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (val > localMin) setLocalMax(val);
              }}
              onMouseUp={applyPriceRange}
              onTouchEnd={applyPriceRange}
              className="w-full accent-gold h-1.5 cursor-pointer"
            />
          </div>

          {/* Quick presets */}
          <div className="flex gap-2 flex-wrap">
            {[
              { label: "Under $25", min: 0, max: 25 },
              { label: "$25–$100", min: 25, max: 100 },
              { label: "$100+", min: 100, max: Infinity },
            ].map(({ label, min, max }) => (
              <button
                key={label}
                onClick={() => {
                  setLocalMin(min);
                  setLocalMax(max < Infinity ? max : maxPrice);
                  onFilterChange("minPrice", min);
                  onFilterChange("maxPrice", max);
                }}
                className="text-xs border border-ink-200 text-ink-600 px-2.5 py-1 hover:border-gold hover:text-gold transition-colors rounded-sm"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
