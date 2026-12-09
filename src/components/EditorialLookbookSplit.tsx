"use client";

import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import {
  formatMoney,
  LOOKBOOK_BUNDLES,
  PRODUCTS,
  PROMO_CODE,
} from "@/data/catalog";
import { useStorefront } from "@/store/useStorefront";

export function EditorialLookbookSplit() {
  const hydrated = useStorefront((s) => s.hydrated);
  const currency = useStorefront((s) => s.currency);
  const setActiveLookbookId = useStorefront((s) => s.setActiveLookbookId);
  const applyPromoCode = useStorefront((s) => s.applyPromoCode);
  const promoApplied = useStorefront((s) => s.promoApplied);
  const setActiveCollection = useStorefront((s) => s.setActiveCollection);
  const showToast = useStorefront((s) => s.showToast);

  return (
    <section
      id="lookbooks"
      aria-label="Shop This Look Curated Editorial Outfits"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.28em] text-[var(--text-muted)] uppercase">
              ARCHITECTURAL OUTFIT PAIRING
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold sm:text-4xl">
              Shop This Look
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
            Select an editorial capsule to customize individual sizes from XS to
            2XL and add the complete styled rotation to your bag in one step.
          </p>
        </div>

        {/* Dual Editorial Split (Look 01 Remera Sage & Look 02 Midnight Burgundy) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {LOOKBOOK_BUNDLES.map((bundle) => {
            const bundleProducts = bundle.items
              .map((it) => PRODUCTS.find((p) => p.id === it.productId))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            const totalRwf = bundleProducts.reduce((s, p) => s + p.priceRwf, 0);
            const totalUsd = bundleProducts.reduce((s, p) => s + p.priceUsd, 0);

            return (
              <article
                key={bundle.id}
                className="group flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
              >
                {/* Split Visual Header with Official Colorway Lockup Badge (05 / 06) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-surface)] sm:aspect-[16/15]">
                  <img
                    src={bundle.heroImage}
                    alt={bundle.title}
                    width={900}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Official Signature Colorway Lockup Emblem (05 Remera Sage / 06 Burgundy Cream) */}
                  <div className="absolute top-4 left-4 flex items-center gap-3 border border-white/25 bg-black/45 p-1.5 pr-3.5 backdrop-blur-sm">
                    <img
                      src={bundle.lockupBadge}
                      alt={`${bundle.title} Official Lockup Badge`}
                      width={56}
                      height={56}
                      loading="lazy"
                      className="h-12 w-12 object-cover"
                    />
                    <div className="text-white">
                      <p className="text-[9px] font-semibold tracking-[0.24em] uppercase opacity-80">
                        {bundle.numberLabel}
                      </p>
                      <p className="font-serif text-sm font-semibold tracking-wide">
                        Signature Edition
                      </p>
                    </div>
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                    <p className="text-[10px] font-semibold tracking-[0.24em] uppercase opacity-85">
                      {bundle.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-serif text-3xl font-medium sm:text-4xl">
                      {bundle.title}
                    </h3>
                  </div>
                </div>

                {/* Bundle Details & Drawer Trigger */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                      {bundle.description}
                    </p>

                    {/* Preview Thumbnails of Included Pieces */}
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {bundle.items.map((bItem) => {
                        const prod = PRODUCTS.find(
                          (p) => p.id === bItem.productId
                        );
                        if (!prod) return null;
                        const variant =
                          prod.variants.find(
                            (v) => v.swatchId === bItem.defaultSwatchId
                          ) ?? prod.variants[0];
                        return (
                          <button
                            key={bItem.productId}
                            type="button"
                            onClick={() => setActiveLookbookId(bundle.id)}
                            className="group/item border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 text-left transition hover:border-[var(--text-primary)]"
                          >
                            <div className="aspect-[3/4] overflow-hidden">
                              <img
                                src={variant.primaryImage}
                                alt={prod.name}
                                width={240}
                                height={320}
                                loading="lazy"
                                className="h-full w-full object-cover object-top transition duration-300 group-hover/item:scale-105"
                              />
                            </div>
                            <p className="mt-2 truncate text-[11px] font-semibold text-[var(--text-primary)]">
                              {prod.name}
                            </p>
                            <p className="text-[10px] text-[var(--text-muted)]">
                              {formatMoney(
                                prod.priceRwf,
                                prod.priceUsd,
                                hydrated ? currency : "RWF"
                              )}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
                    <div>
                      <span className="block text-[10px] font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase">
                        Complete {bundle.items.length}-Piece Capsule
                      </span>
                      <span className="font-serif text-xl font-semibold">
                        {formatMoney(
                          totalRwf,
                          totalUsd,
                          hydrated ? currency : "RWF"
                        )}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveLookbookId(bundle.id)}
                      className="inline-flex items-center gap-2 bg-[var(--cta-bg)] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[var(--cta-text)] uppercase transition hover:opacity-90"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Shop This Look</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 20% Off Promotional Feature Banner (badged with 06-official-lockup-burgundy-cream.jpg) */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)] lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden lg:col-span-5 lg:aspect-auto">
            <img
              src="/media/editorial/promo-20-off-sale.jpg"
              alt="20% Off Sale — Remera Sage and Deep Emerald Studio Sets"
              width={800}
              height={960}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-4">
                <img
                  src="/brand/06-official-lockup-burgundy-cream.jpg"
                  alt="Max Impact Inc Burgundy Cream Official Lockup"
                  width={72}
                  height={72}
                  loading="lazy"
                  className="h-14 w-14 border border-[var(--border-hairline)] object-cover"
                />
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.26em] text-[var(--text-muted)] uppercase">
                    BOUTIQUE SEASONAL PRIVILEGE
                  </p>
                  <h3 className="font-serif text-2xl font-semibold sm:text-3xl">
                    20% Off Selected Signature Sets & Tracksuits
                  </h3>
                </div>
              </div>

              <p className="mt-4 max-w-2xl text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                Enjoy 20% savings across our flagship Remera Sculpt Full-Zip Sets,
                Contrast-Piped Fleece Tracksuits, Deep Emerald Studio Flares, and
                Midnight Burgundy Jumpsuits. Activate code{" "}
                <strong className="text-[var(--text-primary)]">{PROMO_CODE}</strong>{" "}
                for instant checkout deduction via WhatsApp or Remera–Kisimenti
                store pickup.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  applyPromoCode(PROMO_CODE);
                  setActiveCollection("sale");
                  showToast("Code IMPACT20 applied — 20% off eligible sets");
                  const el = document.getElementById("catalog");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 bg-[var(--cta-bg)] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[var(--cta-text)] uppercase transition hover:opacity-90"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {hydrated && promoApplied
                    ? "Code IMPACT20 Active • Browse Sale"
                    : `Activate ${PROMO_CODE} & Shop Sale`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
