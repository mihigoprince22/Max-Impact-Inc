"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Heart, RotateCcw, ShoppingBag, Sparkles } from "lucide-react";
import {
  formatMoney,
  MEGA_NAV_COLLECTIONS,
  PRODUCTS,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
  SIGNATURE_SWATCHES,
} from "@/data/catalog";
import { useStorefront } from "@/store/useStorefront";
import {
  ActivityCategory,
  Product,
  SizeOption,
  SwatchId,
} from "@/types/store";

const ACTIVITY_PILLS: ActivityCategory[] = [
  "All",
  "Gym & Strength",
  "Pilates & Yoga",
  "Everyday Lounge",
  "Street Tracksuits",
];

function ProductCard({ product }: { product: Product }) {
  const hydrated = useStorefront((s) => s.hydrated);
  const theme = useStorefront((s) => s.theme);
  const currency = useStorefront((s) => s.currency);
  const activeSwatchFilter = useStorefront((s) => s.activeSwatch);
  const wishlist = useStorefront((s) => s.wishlist);
  const toggleWishlist = useStorefront((s) => s.toggleWishlist);
  const addToCart = useStorefront((s) => s.addToCart);
  const promoApplied = useStorefront((s) => s.promoApplied);
  const showToast = useStorefront((s) => s.showToast);

  const [selectedSwatchId, setSelectedSwatchId] = useState<SwatchId>(
    product.variants[0].swatchId
  );
  const [selectedSize, setSelectedSize] = useState<SizeOption>(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );
  const [imgLoaded, setImgLoaded] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Automatically sync card variant when user clicks a global "Shop by Colour" swatch
  useEffect(() => {
    if (activeSwatchFilter) {
      const match = product.variants.find(
        (v) => v.swatchId === activeSwatchFilter
      );
      if (match) {
        setSelectedSwatchId(match.swatchId);
      }
    }
  }, [activeSwatchFilter, product.variants]);

  const activeVariant =
    product.variants.find((v) => v.swatchId === selectedSwatchId) ??
    product.variants[0];

  const isSaved = hydrated && wishlist.includes(product.id);
  const isDark = theme === "dark";
  const showSalePrice = hydrated && promoApplied && product.saleEligible;

  const finalRwf = showSalePrice
    ? product.priceRwf * (1 - PROMO_DISCOUNT_RATE)
    : product.priceRwf;
  const finalUsd = showSalePrice
    ? product.priceUsd * (1 - PROMO_DISCOUNT_RATE)
    : product.priceUsd;

  const handleAdd = () => {
    addToCart(product.id, activeVariant.swatchId, selectedSize, 1);
    setJustAdded(true);
    showToast(
      `Added ${product.name} (${activeVariant.colorName}, ${selectedSize}) to Bag`
    );
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col border border-[var(--border-hairline)] bg-[var(--bg-canvas)] transition hover:border-[var(--text-primary)]/45">
      {/* 3:4 Lululemon Editorial Media Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-surface)]">
        {/* Official Brand Icon Skeleton Loader (01 Daylight / 02 Nighttime) */}
        {!imgLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-surface)]">
            <img
              src={
                isDark
                  ? "/brand/02-official-icon-white-on-black.jpg"
                  : "/brand/01-official-icon-black-on-white.jpg"
              }
              alt=""
              aria-hidden="true"
              width={48}
              height={48}
              className={`h-11 w-11 animate-pulse object-contain opacity-30 ${
                isDark ? "mix-blend-screen" : "mix-blend-multiply"
              }`}
            />
          </div>
        )}

        {/* Primary Pose Image (standard below-the-fold lazy loading alone per optimize-image-priority) */}
        <img
          key={activeVariant.primaryImage}
          src={activeVariant.primaryImage}
          alt={`${product.name} in ${activeVariant.colorName}`}
          width={720}
          height={960}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className="h-full w-full object-cover object-top transition-opacity duration-500 group-hover:opacity-0"
        />

        {/* Hover Alternate Pose Swap */}
        <img
          key={activeVariant.hoverImage}
          src={activeVariant.hoverImage}
          alt={`${product.name} alternate angle in ${activeVariant.colorName}`}
          width={720}
          height={960}
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] object-cover object-top opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
        />

        {/* Top-Left Merchandising Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[var(--bg-canvas)]/92 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase backdrop-blur-xs">
            {product.badge}
          </span>
        )}

        {/* Top-Right Wishlist Heart */}
        <button
          type="button"
          onClick={() => {
            toggleWishlist(product.id);
            showToast(
              isSaved
                ? `Removed ${product.name} from Wishlist`
                : `Saved ${product.name} to Wishlist`
            );
          }}
          aria-label={
            isSaved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={isSaved}
          className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center bg-[var(--bg-canvas)]/90 text-[var(--text-primary)] backdrop-blur-xs transition hover:scale-105"
        >
          <Heart className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Product Merchandising Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {/* Live Circular Color Swatches */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {product.variants.map((variant) => {
                const isSelected = variant.swatchId === activeVariant.swatchId;
                return (
                  <button
                    key={variant.swatchId}
                    type="button"
                    onClick={() => {
                      setImgLoaded(false);
                      setSelectedSwatchId(variant.swatchId);
                    }}
                    title={variant.colorName}
                    aria-label={`Select colour ${variant.colorName}`}
                    aria-pressed={isSelected}
                    style={{ backgroundColor: variant.hex }}
                    className={`h-5 w-5 rounded-full border border-black/20 transition ${
                      isSelected
                        ? "scale-110 ring-2 ring-[var(--text-primary)] ring-offset-2 ring-offset-[var(--bg-canvas)]"
                        : "opacity-85 hover:scale-110 hover:opacity-100"
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-[10px] font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
              {product.variants.length}{" "}
              {product.variants.length === 1 ? "Colour" : "Colours"}
            </span>
          </div>

          {/* Title, Color Label & Price */}
          <div className="mt-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg leading-snug font-semibold text-[var(--text-primary)]">
                {product.name}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {activeVariant.colorName}
              </p>
            </div>

            <div className="shrink-0 text-right">
              {showSalePrice ? (
                <>
                  <p className="text-xs font-bold text-[var(--text-primary)]">
                    {formatMoney(finalRwf, finalUsd, currency)}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] line-through">
                    {formatMoney(product.priceRwf, product.priceUsd, currency)}
                  </p>
                </>
              ) : (
                <p className="text-xs font-semibold tracking-wide text-[var(--text-primary)]">
                  {formatMoney(
                    product.priceRwf,
                    product.priceUsd,
                    hydrated ? currency : "RWF"
                  )}
                </p>
              )}
            </div>
          </div>

          <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
            {product.subtitle}
          </p>
        </div>

        {/* Inline XS–2XL Size Selector & Add to Bag */}
        <div className="mt-4 border-t border-[var(--border-hairline)] pt-3.5">
          <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
            <span>Select Size</span>
            <span className="font-semibold text-[var(--text-primary)]">
              {selectedSize}
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label={`Select size for ${product.name}`}
            className="mt-2 grid grid-cols-6 gap-1"
          >
            {product.sizes.map((sz) => {
              const active = selectedSize === sz;
              return (
                <button
                  key={sz}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedSize(sz)}
                  className={`py-1.5 text-[11px] font-semibold transition ${
                    active
                      ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                      : "border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--text-primary)]"
                  }`}
                >
                  {sz}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="mt-3 flex w-full items-center justify-center gap-2 bg-[var(--cta-bg)] px-4 py-3 text-[11px] font-semibold tracking-[0.18em] text-[var(--cta-text)] uppercase transition hover:opacity-90"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Add to Bag • {selectedSize}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid() {
  const activeActivity = useStorefront((s) => s.activeActivity);
  const setActiveActivity = useStorefront((s) => s.setActiveActivity);
  const activeSwatch = useStorefront((s) => s.activeSwatch);
  const setActiveSwatch = useStorefront((s) => s.setActiveSwatch);
  const activeCollection = useStorefront((s) => s.activeCollection);
  const setActiveCollection = useStorefront((s) => s.setActiveCollection);
  const wishlistOnly = useStorefront((s) => s.wishlistOnly);
  const wishlist = useStorefront((s) => s.wishlist);
  const searchQuery = useStorefront((s) => s.searchQuery);
  const setSearchQuery = useStorefront((s) => s.setSearchQuery);
  const resetCatalogFilters = useStorefront((s) => s.resetCatalogFilters);
  const applyPromoCode = useStorefront((s) => s.applyPromoCode);
  const promoApplied = useStorefront((s) => s.promoApplied);
  const showToast = useStorefront((s) => s.showToast);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (wishlistOnly && !wishlist.includes(product.id)) {
        return false;
      }
      if (
        activeActivity !== "All" &&
        !product.activities.includes(activeActivity)
      ) {
        return false;
      }
      if (
        activeCollection !== "all" &&
        !product.collections.includes(activeCollection)
      ) {
        return false;
      }
      if (
        activeSwatch &&
        !product.variants.some((v) => v.swatchId === activeSwatch)
      ) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const haystack = [
          product.name,
          product.subtitle,
          product.fabricNote,
          ...product.activities,
          ...product.variants.map((v) => v.colorName),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    activeActivity,
    activeCollection,
    activeSwatch,
    searchQuery,
    wishlist,
    wishlistOnly,
  ]);

  const activeCollectionObj = MEGA_NAV_COLLECTIONS.find(
    (c) => c.slug === activeCollection
  );
  const activeSwatchObj = SIGNATURE_SWATCHES.find((s) => s.id === activeSwatch);
  const hasFilters =
    activeActivity !== "All" ||
    activeCollection !== "all" ||
    activeSwatch !== null ||
    wishlistOnly ||
    searchQuery.trim().length > 0;

  return (
    <section
      id="catalog"
      aria-label="New and Trending Activewear Catalog"
      className="mx-auto max-w-[1440px] scroll-mt-24 px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      {/* Dynamic Collection Signature Banner when Remera Sage or Sale/Tracksuits active */}
      {(activeSwatch === "remera-sage" || activeCollection === "sale") && (
        <div className="mb-10 flex flex-col items-start justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <img
              src={
                activeSwatch === "remera-sage"
                  ? "/brand/05-official-lockup-remera-sage.jpg"
                  : "/brand/06-official-lockup-burgundy-cream.jpg"
              }
              alt="Max Impact Inc Signature Edition Badge"
              width={88}
              height={88}
              loading="lazy"
              className="h-16 w-16 shrink-0 object-cover"
            />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.24em] text-[var(--text-muted)] uppercase">
                {activeSwatch === "remera-sage"
                  ? "SIGNATURE COLORWAY EDITION • #8EA38E"
                  : "OCTOBER SIGNATURE PROMOTION • CODE: IMPACT20"}
              </p>
              <h3 className="font-serif text-xl font-semibold sm:text-2xl">
                {activeSwatch === "remera-sage"
                  ? "The Remera Sage Sculpt Collection"
                  : "20% Off Selected Sets & Fleece Tracksuits"}
              </h3>
            </div>
          </div>

          {!promoApplied && (
            <button
              type="button"
              onClick={() => {
                applyPromoCode(PROMO_CODE);
                showToast("Code IMPACT20 applied — 20% off eligible sets");
              }}
              className="inline-flex items-center gap-2 bg-[var(--cta-bg)] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[var(--cta-text)] uppercase"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Apply {PROMO_CODE}
            </button>
          )}
        </div>
      )}

      {/* Section Header & Activity Filter Pills */}
      <div className="flex flex-col gap-6 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[var(--text-muted)] uppercase">
            {wishlistOnly
              ? "SAVED BOUTIQUE FAVOURITES"
              : activeCollectionObj
              ? activeCollectionObj.eyebrow
              : "KIGALI BOUTIQUE MERCHANDISING"}
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
            {wishlistOnly
              ? "Your Saved Wishlist"
              : activeCollectionObj
              ? activeCollectionObj.label
              : "New & Trending"}
          </h2>
        </div>

        {/* Lululemon Activity Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter catalog by activity"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto"
        >
          {ACTIVITY_PILLS.map((pill) => {
            const active = activeActivity === pill && !wishlistOnly;
            return (
              <button
                key={pill}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveActivity(pill)}
                className={`shrink-0 border px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition ${
                  active
                    ? "border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-text)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--text-primary)]"
                }`}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Filter Breadcrumb Chips */}
      {hasFilters && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[var(--text-muted)]">
              Showing {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "piece" : "pieces"}
            </span>

            {activeCollection !== "all" && (
              <button
                type="button"
                onClick={() => setActiveCollection("all")}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium"
              >
                Collection: {activeCollectionObj?.label} ×
              </button>
            )}

            {activeSwatchObj && (
              <button
                type="button"
                onClick={() => setActiveSwatch(null)}
                className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium"
              >
                <span
                  style={{ backgroundColor: activeSwatchObj.hex }}
                  className="h-2.5 w-2.5 rounded-full border border-black/20"
                />
                {activeSwatchObj.name} ×
              </button>
            )}

            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium"
              >
                Search: &ldquo;{searchQuery}&rdquo; ×
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={resetCatalogFilters}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase underline underline-offset-4"
          >
            <RotateCcw className="h-3 w-3" />
            Reset All Filters
          </button>
        </div>
      )}

      {/* 3:4 Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12 text-center">
          <p className="font-serif text-2xl font-semibold">
            No matching pieces in this filter combination
          </p>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Try clearing one of your active colour, collection, or activity filters
            to view all Remera–Kisimenti studio pieces.
          </p>
          <button
            type="button"
            onClick={resetCatalogFilters}
            className="mt-5 bg-[var(--cta-bg)] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[var(--cta-text)] uppercase"
          >
            View All Pieces
          </button>
        </div>
      )}
    </section>
  );
}
