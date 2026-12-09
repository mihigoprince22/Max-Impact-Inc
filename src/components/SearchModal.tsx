"use client";

import { useEffect, useMemo, useRef } from "react";
import { Search, ShoppingBag, X } from "lucide-react";
import { formatMoney, PRODUCTS } from "@/data/catalog";
import { useStorefront } from "@/store/useStorefront";

export function SearchModal() {
  const hydrated = useStorefront((s) => s.hydrated);
  const currency = useStorefront((s) => s.currency);
  const isSearchOpen = useStorefront((s) => s.isSearchOpen);
  const setSearchOpen = useStorefront((s) => s.setSearchOpen);
  const searchQuery = useStorefront((s) => s.searchQuery);
  const setSearchQuery = useStorefront((s) => s.setSearchQuery);
  const addToCart = useStorefront((s) => s.addToCart);
  const showToast = useStorefront((s) => s.showToast);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isSearchOpen) {
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter((p) => {
      const hay = [
        p.name,
        p.subtitle,
        p.fabricNote,
        ...p.activities,
        ...p.variants.map((v) => v.colorName),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search Max Impact Inc Catalog"
      onClose={() => setSearchOpen(false)}
      onClick={(e) => {
        if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
          setSearchOpen(false);
        }
      }}
      className="m-auto w-[min(44rem,calc(100vw-2rem))] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-0 text-[var(--text-primary)] shadow-2xl backdrop:bg-black/65"
    >
      <div ref={boxRef} className="flex max-h-[82svh] flex-col">
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tracksuits, sage sculpt, padel skorts, romper, grips..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search dialog"
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--text-muted)] uppercase">
            {searchQuery.trim()
              ? `${matches.length} Matching Pieces`
              : "Popular Remera–Kisimenti Searches"}
          </p>

          <div className="mt-4 divide-y divide-[var(--border-hairline)]">
            {matches.map((prod) => {
              const v = prod.variants[0];
              const size = prod.sizes.includes("M") ? "M" : prod.sizes[0];
              return (
                <div
                  key={prod.id}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      const el = document.getElementById("catalog");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="flex items-center gap-3.5 text-left"
                  >
                    <img
                      src={v.primaryImage}
                      alt={prod.name}
                      width={56}
                      height={74}
                      loading="lazy"
                      className="h-16 w-12 shrink-0 object-cover object-top"
                    />
                    <div>
                      <h4 className="font-serif text-base font-semibold">
                        {prod.name}
                      </h4>
                      <p className="text-xs text-[var(--text-muted)]">
                        {v.colorName} •{" "}
                        {formatMoney(
                          prod.priceRwf,
                          prod.priceUsd,
                          hydrated ? currency : "RWF"
                        )}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(prod.id, v.swatchId, size, 1);
                      showToast(`Added ${prod.name} (${size}) to Bag`);
                    }}
                    className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--border-hairline)] px-3 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase transition hover:bg-[var(--cta-bg)] hover:text-[var(--cta-text)]"
                  >
                    <ShoppingBag className="h-3 w-3" />
                    Add ({size})
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </dialog>
  );
}
