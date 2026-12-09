"use client";

import { useEffect, useState } from "react";
import { Check, ShoppingBag, X } from "lucide-react";
import {
  formatMoney,
  LOOKBOOK_BUNDLES,
  PRODUCTS,
  PROMO_DISCOUNT_RATE,
} from "@/data/catalog";
import { useStorefront } from "@/store/useStorefront";
import { SlideOverDrawer } from "@/components/SlideOverDrawer";
import { SizeOption } from "@/types/store";

export function LookbookDrawer() {
  const hydrated = useStorefront((s) => s.hydrated);
  const theme = useStorefront((s) => s.theme);
  const currency = useStorefront((s) => s.currency);
  const promoApplied = useStorefront((s) => s.promoApplied);
  const activeLookbookId = useStorefront((s) => s.activeLookbookId);
  const setActiveLookbookId = useStorefront((s) => s.setActiveLookbookId);
  const addToCart = useStorefront((s) => s.addToCart);
  const setBagOpen = useStorefront((s) => s.setBagOpen);
  const showToast = useStorefront((s) => s.showToast);

  const bundle =
    LOOKBOOK_BUNDLES.find((b) => b.id === activeLookbookId) ??
    LOOKBOOK_BUNDLES[0];

  const [itemSizes, setItemSizes] = useState<Record<string, SizeOption>>({});

  useEffect(() => {
    const initial: Record<string, SizeOption> = {};
    for (const it of bundle.items) {
      const prod = PRODUCTS.find((p) => p.id === it.productId);
      if (prod) {
        initial[it.productId] = prod.sizes.includes("M") ? "M" : prod.sizes[0];
      }
    }
    setItemSizes(initial);
  }, [bundle]);

  const isDark = theme === "dark";

  const resolvedItems = bundle.items
    .map((it) => {
      const product = PRODUCTS.find((p) => p.id === it.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.swatchId === it.defaultSwatchId) ??
        product.variants[0];
      const size =
        itemSizes[product.id] ??
        (product.sizes.includes("M") ? "M" : product.sizes[0]);
      const discounted = hydrated && promoApplied && product.saleEligible;
      const effectiveRwf = discounted
        ? product.priceRwf * (1 - PROMO_DISCOUNT_RATE)
        : product.priceRwf;
      const effectiveUsd = discounted
        ? product.priceUsd * (1 - PROMO_DISCOUNT_RATE)
        : product.priceUsd;
      return {
        ...it,
        product,
        variant,
        size,
        discounted,
        effectiveRwf,
        effectiveUsd,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const bundleTotalRwf = resolvedItems.reduce((s, i) => s + i.effectiveRwf, 0);
  const bundleTotalUsd = resolvedItems.reduce((s, i) => s + i.effectiveUsd, 0);

  const handleAddCompleteLook = () => {
    for (const item of resolvedItems) {
      addToCart(item.product.id, item.variant.swatchId, item.size, 1);
    }
    setActiveLookbookId(null);
    showToast(`Added complete ${bundle.title} (${resolvedItems.length} pieces) to Bag`);
    setTimeout(() => setBagOpen(true), 260);
  };

  return (
    <SlideOverDrawer
      id="lookbook-outfit-drawer"
      ariaLabel={`Shop This Look: ${bundle.title}`}
      open={Boolean(activeLookbookId)}
      onClose={() => setActiveLookbookId(null)}
      side="right"
      wide
    >
      {/* Header with Official Lockups (03/04 + 05/06) */}
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-4">
        <div className="flex items-center gap-3">
          <img
            src={
              isDark
                ? "/brand/04-official-lockup-nighttime-black.jpg"
                : "/brand/03-official-lockup-daylight-white.jpg"
            }
            alt="Max Impact Inc Official Wordmark"
            width={48}
            height={48}
            className="h-11 w-11 border border-[var(--border-hairline)] object-cover"
          />
          <img
            src={bundle.lockupBadge}
            alt={`${bundle.title} Colorway Badge`}
            width={48}
            height={48}
            className="h-11 w-11 border border-[var(--border-hairline)] object-cover"
          />
          <div>
            <p className="text-[10px] font-semibold tracking-[0.24em] text-[var(--text-muted)] uppercase">
              {bundle.numberLabel} • SHOP THIS LOOK
            </p>
            <h3 className="font-serif text-lg font-semibold">{bundle.title}</h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveLookbookId(null)}
          aria-label="Close outfit drawer"
          className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] hover:border-[var(--text-primary)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Outfit Pieces */}
      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="aspect-[4/5] overflow-hidden border border-[var(--border-hairline)]">
            <img
              src={bundle.heroImage}
              alt={bundle.title}
              width={400}
              height={500}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="aspect-[4/5] overflow-hidden border border-[var(--border-hairline)]">
            <img
              src={bundle.secondaryImage}
              alt={`${bundle.title} Companion View`}
              width={400}
              height={500}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          {bundle.description}
        </p>

        <div className="space-y-4">
          {resolvedItems.map((item) => (
            <div
              key={item.product.id}
              className="flex gap-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 p-3.5"
            >
              <img
                src={item.variant.primaryImage}
                alt={item.product.name}
                width={110}
                height={146}
                className="h-28 w-21 shrink-0 border border-[var(--border-hairline)] object-cover object-top"
              />

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase">
                    {item.roleLabel}
                  </span>
                  <h4 className="font-serif text-base leading-snug font-semibold">
                    {item.product.name}
                  </h4>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {item.variant.colorName} •{" "}
                    <strong className="text-[var(--text-primary)]">
                      {formatMoney(
                        item.effectiveRwf,
                        item.effectiveUsd,
                        hydrated ? currency : "RWF"
                      )}
                    </strong>
                  </p>
                </div>

                {/* Per-Item Size Selector */}
                <div className="mt-2.5">
                  <div className="flex flex-wrap gap-1">
                    {item.product.sizes.map((sz) => {
                      const active = item.size === sz;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() =>
                            setItemSizes((prev) => ({
                              ...prev,
                              [item.product.id]: sz,
                            }))
                          }
                          className={`px-2 py-1 text-[10px] font-semibold transition ${
                            active
                              ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                              : "border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--text-primary)]"
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(
                        item.product.id,
                        item.variant.swatchId,
                        item.size,
                        1
                      );
                      showToast(
                        `Added ${item.product.name} (${item.size}) to Bag`
                      );
                    }}
                    className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.14em] uppercase underline underline-offset-4"
                  >
                    <Check className="h-3 w-3" />
                    Add Single Piece ({item.size})
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Footer: Add Complete Look to Bag */}
      <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase">
            Complete Look ({resolvedItems.length} Pieces)
          </span>
          <span className="font-serif text-xl font-semibold">
            {formatMoney(
              bundleTotalRwf,
              bundleTotalUsd,
              hydrated ? currency : "RWF"
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddCompleteLook}
          className="flex w-full items-center justify-center gap-2.5 bg-[var(--cta-bg)] px-6 py-4 text-xs font-bold tracking-[0.2em] text-[var(--cta-text)] uppercase transition hover:opacity-90"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Add Complete Look to Bag</span>
        </button>
      </div>
    </SlideOverDrawer>
  );
}
