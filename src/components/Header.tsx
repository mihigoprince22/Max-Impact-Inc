"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  RotateCcw,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import {
  MEGA_NAV_COLLECTIONS,
  PROMO_CODE,
  SIGNATURE_SWATCHES,
} from "@/data/catalog";
import { useStorefront } from "@/store/useStorefront";
import {
  resetToAutoScheduleTheme,
  toggleSiteTheme,
} from "@/components/ThemeProvider";
import { SlideOverDrawer } from "@/components/SlideOverDrawer";
import { NavCollectionSlug } from "@/types/store";

export function Header() {
  const hydrated = useStorefront((s) => s.hydrated);
  const theme = useStorefront((s) => s.theme);
  const themeOverride = useStorefront((s) => s.themeOverride);
  const currency = useStorefront((s) => s.currency);
  const toggleCurrency = useStorefront((s) => s.toggleCurrency);
  const cart = useStorefront((s) => s.cart);
  const wishlist = useStorefront((s) => s.wishlist);
  const wishlistOnly = useStorefront((s) => s.wishlistOnly);
  const setWishlistOnly = useStorefront((s) => s.setWishlistOnly);
  const activeCollection = useStorefront((s) => s.activeCollection);
  const setActiveCollection = useStorefront((s) => s.setActiveCollection);
  const setActiveSwatch = useStorefront((s) => s.setActiveSwatch);
  const applyPromoCode = useStorefront((s) => s.applyPromoCode);
  const promoApplied = useStorefront((s) => s.promoApplied);
  const setBagOpen = useStorefront((s) => s.setBagOpen);
  const setSearchOpen = useStorefront((s) => s.setSearchOpen);
  const isMobileNavOpen = useStorefront((s) => s.isMobileNavOpen);
  const setMobileNavOpen = useStorefront((s) => s.setMobileNavOpen);
  const isBrandStoryOpen = useStorefront((s) => s.isBrandStoryOpen);
  const setBrandStoryOpen = useStorefront((s) => s.setBrandStoryOpen);
  const showToast = useStorefront((s) => s.showToast);

  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<Exclude<
    NavCollectionSlug,
    "all"
  > | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const logoBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Dismiss Brand Story popover on outside click or Escape
  useEffect(() => {
    if (!isBrandStoryOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        popoverRef.current &&
        !popoverRef.current.contains(target) &&
        logoBtnRef.current &&
        !logoBtnRef.current.contains(target)
      ) {
        setBrandStoryOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBrandStoryOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isBrandStoryOpen, setBrandStoryOpen]);

  const isDark = theme === "dark";
  const totalBagCount = hydrated
    ? cart.reduce((acc, item) => acc + item.quantity, 0)
    : 0;
  const wishlistCount = hydrated ? wishlist.length : 0;

  const scrollToCatalog = () => {
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handlePromoBannerClick = () => {
    applyPromoCode(PROMO_CODE);
    setActiveCollection("sale");
    showToast("Code IMPACT20 activated — 20% off eligible sets");
    scrollToCatalog();
  };

  const handleCollectionSelect = (slug: NavCollectionSlug) => {
    setActiveCollection(slug);
    setHoveredNav(null);
    setMobileNavOpen(false);
    scrollToCatalog();
  };

  const activeMegaData = MEGA_NAV_COLLECTIONS.find((c) => c.slug === hoveredNav);

  return (
    <>
      {/* Top Architectural Utility Bar */}
      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-[11px] tracking-[0.16em] uppercase">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <MapPin className="h-3 w-3 shrink-0 text-[var(--text-primary)]" />
            <span className="font-medium text-[var(--text-primary)]">
              REMERA–KISIMENTI, KIGALI
            </span>
            <span className="hidden sm:inline">• MON–SAT 9AM–8:30PM</span>
            <span className="hidden xl:inline text-[var(--text-muted)]">
              • FREE KIGALI DELIVERY OVER 50,000 RWF
            </span>
          </div>

          <button
            type="button"
            onClick={handlePromoBannerClick}
            className="group inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] underline-offset-4 transition hover:underline"
          >
            <Sparkles className="h-3 w-3" />
            <span>
              20% OFF SELECTED SETS — CODE:{" "}
              <strong className="tracking-[0.2em]">{PROMO_CODE}</strong>
              {hydrated && promoApplied ? " (APPLIED)" : ""}
            </span>
          </button>
        </div>
      </div>

      {/* Sticky Lululemon-Precision Mega-Nav Header */}
      <header
        onMouseLeave={() => setHoveredNav(null)}
        className={`sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-md transition-all duration-300 ${
          isScrolled ? "py-2.5 shadow-sm" : "py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Left: Mobile Trigger + High-Prominence Interactive Official Brand Mark */}
          <div className="relative flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileNavOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border-hairline)] sm:h-10 sm:w-10 lg:hidden"
            >
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <motion.button
              ref={logoBtnRef}
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                setBrandStoryOpen(!isBrandStoryOpen);
              }}
              aria-expanded={isBrandStoryOpen}
              aria-haspopup="dialog"
              className="group flex min-w-0 items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-3"
            >
              <span
                className={`relative flex shrink-0 items-center justify-center overflow-hidden transition-all duration-300 ${
                  isScrolled
                    ? "h-[30px] w-[30px] sm:h-[34px] sm:w-[34px]"
                    : "h-[34px] w-[34px] sm:h-[42px] sm:w-[42px]"
                }`}
              >
                {/* Exact Official Icon Mark (01 Daylight / 02 Nighttime) */}
                <img
                  src={
                    isDark
                      ? "/brand/02-official-icon-white-on-black.jpg"
                      : "/brand/01-official-icon-black-on-white.jpg"
                  }
                  alt="Max Impact Inc Official Geometric Emblem"
                  width={84}
                  height={84}
                  fetchPriority="high"
                  className={`h-full w-full object-contain ${
                    isDark
                      ? "brightness-90 contrast-125 mix-blend-screen"
                      : "brightness-105 contrast-125 mix-blend-multiply"
                  }`}
                />
              </span>

              <span className="flex min-w-0 flex-col">
                <span className="relative inline-block whitespace-nowrap font-serif text-[13px] font-semibold tracking-[0.14em] uppercase sm:text-base sm:tracking-[0.2em]">
                  MAX IMPACT INC
                  <span className="block h-[1.5px] w-full origin-left scale-x-0 bg-[var(--text-primary)] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </span>
                <span
                  className={`flex items-center gap-1 whitespace-nowrap font-sans text-[8px] font-medium tracking-[0.22em] text-[var(--text-muted)] uppercase transition-all duration-300 sm:text-[9px] sm:tracking-[0.28em] ${
                    isScrolled ? "opacity-80" : "opacity-100"
                  }`}
                >
                  SINCE 2025 <span className="hidden sm:inline">• KIGALI</span>
                  <ChevronDown
                    className={`h-2.5 w-2.5 shrink-0 transition-transform duration-200 ${
                      isBrandStoryOpen ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </span>
            </motion.button>

            {/* Kigali Flagship & Brand Story Popover */}
            <AnimatePresence>
              {isBrandStoryOpen && (
                <motion.div
                  ref={popoverRef}
                  role="dialog"
                  aria-label="Kigali Flagship and Brand Story"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-0 z-50 mt-4 w-[min(26rem,calc(100vw-2rem))] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 shadow-2xl"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={
                          isDark
                            ? "/brand/04-official-lockup-nighttime-black.jpg"
                            : "/brand/03-official-lockup-daylight-white.jpg"
                        }
                        alt="Max Impact Inc Official Wordmark Lockup"
                        width={96}
                        height={96}
                        fetchPriority="low"
                        loading="lazy"
                        className="h-16 w-16 shrink-0 border border-[var(--border-hairline)] object-cover"
                      />
                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.24em] text-[var(--text-muted)] uppercase">
                          KIGALI FLAGSHIP BOUTIQUE
                        </p>
                        <h3 className="mt-0.5 font-serif text-xl font-semibold">
                          Made With Intention
                        </h3>
                        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                          Remera–Kisimenti, Kigali, Rwanda
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBrandStoryOpen(false)}
                      aria-label="Close flagship popover"
                      className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    &ldquo;Sustainability isn&rsquo;t just about fabric, it&rsquo;s
                    about making pieces with purpose and care. Designed
                    thoughtfully, to be worn and loved again and again.&rdquo;
                  </p>

                  {/* Signature Colorway Edition Badges (05 & 06) */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSwatch("remera-sage");
                        setBrandStoryOpen(false);
                        scrollToCatalog();
                      }}
                      className="group overflow-hidden border border-[var(--border-hairline)] text-left"
                    >
                      <img
                        src="/brand/05-official-lockup-remera-sage.jpg"
                        alt="Remera Sage Signature Colorway Lockup"
                        width={220}
                        height={140}
                        fetchPriority="low"
                        loading="lazy"
                        className="h-20 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span className="block bg-[var(--bg-surface)] px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase">
                        Remera Sage • #8EA38E
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveSwatch("burgundy-maroon");
                        setBrandStoryOpen(false);
                        scrollToCatalog();
                      }}
                      className="group overflow-hidden border border-[var(--border-hairline)] text-left"
                    >
                      <img
                        src="/brand/06-official-lockup-burgundy-cream.jpg"
                        alt="Burgundy Maroon Signature Colorway Lockup"
                        width={220}
                        height={140}
                        fetchPriority="low"
                        loading="lazy"
                        className="h-20 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span className="block bg-[var(--bg-surface)] px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase">
                        Burgundy • #6B242B
                      </span>
                    </button>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-[var(--border-hairline)] pt-3.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[var(--text-muted)]">Boutique Hours</span>
                      <span className="font-medium">Mon–Sat, 9:00 AM – 8:30 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--text-muted)]">Theme Schedule</span>
                      <span className="font-medium">
                        {themeOverride
                          ? `Pinned (${themeOverride === "light" ? "Daylight" : "Nighttime"})`
                          : "Auto (6AM–6PM Day / Night)"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <a
                      href="https://wa.me/250792899652?text=Hello%20Max%20Impact%20Inc!%20I%20would%20like%20concierge%20sizing%20or%20store%20availability%20assistance."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 bg-[var(--cta-bg)] px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[var(--cta-text)] uppercase transition opacity-95 hover:opacity-85"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp Concierge
                    </a>
                    {themeOverride && (
                      <button
                        type="button"
                        onClick={() => {
                          resetToAutoScheduleTheme();
                          showToast("Restored automatic Kigali Day/Night theme");
                        }}
                        title="Reset to automatic 6AM–6PM Daylight / Nighttime schedule"
                        className="inline-flex items-center gap-1 border border-[var(--border-hairline)] px-3 py-2.5 text-[10px] font-semibold tracking-[0.12em] uppercase hover:bg-[var(--bg-surface)]"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Auto
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center: Desktop Mega-Navigation Links */}
          <nav
            aria-label="Primary categories"
            className="hidden items-center gap-4 lg:flex xl:gap-7"
          >
            {MEGA_NAV_COLLECTIONS.map((col) => {
              const isActive = activeCollection === col.slug;
              const isOpen = hoveredNav === col.slug;
              return (
                <button
                  key={col.slug}
                  type="button"
                  onMouseEnter={() => setHoveredNav(col.slug)}
                  onFocus={() => setHoveredNav(col.slug)}
                  onClick={() => handleCollectionSelect(col.slug)}
                  aria-expanded={isOpen}
                  className={`relative py-2 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                    col.highlightSale
                      ? "underline decoration-1 underline-offset-4"
                      : ""
                  } ${
                    isActive || isOpen
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {col.label}
                  {(isActive || isOpen) && (
                    <motion.span
                      layoutId="active-mega-indicator"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--text-primary)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Tactile Day/Night Toggle, RWF/USD Toggle, Search, Wishlist & Bag */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {/* Tactile Day / Night Toggle */}
            <button
              type="button"
              onClick={toggleSiteTheme}
              aria-label={
                isDark
                  ? "Nighttime Obsidian active — Switch to Daylight White"
                  : "Daylight White active — Switch to Nighttime Obsidian"
              }
              title={
                isDark
                  ? "Switch to Daylight White (#FFFFFF)"
                  : "Switch to Nighttime Obsidian (#0D0D0D)"
              }
              className="inline-flex h-8 items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[var(--text-primary)] sm:h-9 sm:px-2.5"
            >
              {isDark ? (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Night</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Day</span>
                </>
              )}
            </button>

            {/* RWF / USD Currency Toggle */}
            <button
              type="button"
              onClick={() => {
                toggleCurrency();
                showToast(
                  `Currency switched to ${currency === "RWF" ? "USD ($)" : "RWF (Rwandan Franc)"}`
                );
              }}
              aria-label={`Current currency ${currency}. Switch currency`}
              className="hidden h-9 items-center border border-[var(--border-hairline)] px-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition hover:border-[var(--text-primary)] sm:inline-flex"
            >
              {hydrated ? currency : "RWF"}
            </button>

            {/* Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search activewear catalog"
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] transition hover:border-[var(--text-primary)] sm:h-9 sm:w-9"
            >
              <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>

            {/* Wishlist Toggle */}
            <button
              type="button"
              onClick={() => {
                const next = !wishlistOnly;
                setWishlistOnly(next);
                scrollToCatalog();
                showToast(
                  next
                    ? `Showing ${wishlistCount} saved wishlist item${wishlistCount === 1 ? "" : "s"}`
                    : "Showing full catalog"
                );
              }}
              aria-label={`Saved wishlist (${wishlistCount} items)`}
              aria-pressed={wishlistOnly}
              className={`relative hidden h-9 w-9 items-center justify-center border transition sm:inline-flex ${
                wishlistOnly
                  ? "border-[var(--text-primary)] bg-[var(--cta-bg)] text-[var(--cta-text)]"
                  : "border-[var(--border-hairline)] hover:border-[var(--text-primary)]"
              }`}
            >
              <Heart
                className={`h-4 w-4 ${wishlistCount > 0 && !wishlistOnly ? "fill-current" : ""}`}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center bg-[var(--cta-bg)] px-1 text-[9px] font-bold text-[var(--cta-text)] ring-1 ring-[var(--bg-canvas)]">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Drawer Trigger */}
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label={`Open shopping bag (${totalBagCount} items)`}
              aria-controls="shopping-bag-drawer"
              className="relative inline-flex h-8 items-center gap-1.5 bg-[var(--cta-bg)] px-2.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--cta-text)] uppercase transition hover:opacity-90 sm:h-9 sm:gap-2 sm:px-3"
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center border border-current/30 px-1 text-[10px] font-bold">
                {totalBagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Full-Width Hover Mega-Menu Panel */}
        <AnimatePresence>
          {activeMegaData && (
            <motion.div
              key={activeMegaData.slug}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-2xl lg:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-10 py-8">
                {/* Col 1-3: Curated Direct Links */}
                <div className="col-span-3 border-r border-[var(--border-hairline)] pr-6">
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-[var(--text-muted)] uppercase">
                    {activeMegaData.eyebrow}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {activeMegaData.links.map((lnk) => (
                      <li key={lnk.label}>
                        <button
                          type="button"
                          onClick={() =>
                            handleCollectionSelect(activeMegaData.slug)
                          }
                          className="text-left text-sm font-medium text-[var(--text-primary)] underline-offset-4 transition hover:underline"
                        >
                          {lnk.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => handleCollectionSelect(activeMegaData.slug)}
                    className="mt-6 inline-flex items-center gap-1.5 border-b border-[var(--text-primary)] pb-0.5 text-[11px] font-semibold tracking-[0.18em] uppercase"
                  >
                    View All {activeMegaData.label}
                  </button>
                </div>

                {/* Col 4-6: Editorial Brief & Signature Tones */}
                <div className="col-span-4 flex flex-col justify-between pr-4">
                  <div>
                    <h3 className="font-serif text-2xl leading-snug font-semibold">
                      {activeMegaData.headline}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {activeMegaData.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase">
                      Quick Filter by Signature Tone
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SIGNATURE_SWATCHES.slice(0, 7).map((sw) => (
                        <button
                          key={sw.id}
                          type="button"
                          title={sw.name}
                          onClick={() => {
                            setActiveCollection(activeMegaData.slug);
                            setActiveSwatch(sw.id);
                            setHoveredNav(null);
                            scrollToCatalog();
                          }}
                          style={{ backgroundColor: sw.hex }}
                          className="h-5 w-5 rounded-full border border-[var(--border-hairline)] transition hover:scale-110"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Col 7-12: Authentic Boutique Photography Cards */}
                <div className="col-span-5 grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleCollectionSelect(activeMegaData.slug)}
                    className="group relative aspect-[4/5] overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left"
                  >
                    <img
                      src={activeMegaData.featuredImage}
                      alt={activeMegaData.headline}
                      width={400}
                      height={500}
                      fetchPriority="low"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
                      Shop {activeMegaData.label}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCollectionSelect(activeMegaData.slug)}
                    className="group relative aspect-[4/5] overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left"
                  >
                    <img
                      src={activeMegaData.secondaryImage}
                      alt={`${activeMegaData.label} Editorial`}
                      width={400}
                      height={500}
                      fetchPriority="low"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
                      Remera–Kisimenti Edit
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      <SlideOverDrawer
        id="mobile-nav-drawer"
        ariaLabel="Mobile Storefront Navigation"
        open={isMobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        side="left"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <img
              src={
                isDark
                  ? "/brand/02-official-icon-white-on-black.jpg"
                  : "/brand/01-official-icon-black-on-white.jpg"
              }
              alt="Max Impact Inc"
              width={36}
              height={36}
              className={`h-8 w-8 object-contain ${
                isDark ? "mix-blend-screen" : "mix-blend-multiply"
              }`}
            />
            <div>
              <p className="font-serif text-base font-semibold tracking-[0.18em] uppercase">
                MAX IMPACT INC
              </p>
              <p className="text-[9px] tracking-[0.26em] text-[var(--text-muted)] uppercase">
                SINCE 2025 • KIGALI
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 px-5 py-6">
          <div className="space-y-1">
            <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[var(--text-muted)] uppercase">
              Collections
            </p>
            <button
              type="button"
              onClick={() => handleCollectionSelect("all")}
              className="flex w-full items-center justify-between border-b border-[var(--border-hairline)] py-3 text-left text-sm font-semibold tracking-[0.12em] uppercase"
            >
              <span>Shop All Collections</span>
            </button>
            {MEGA_NAV_COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => handleCollectionSelect(col.slug)}
                className="flex w-full items-center justify-between border-b border-[var(--border-hairline)] py-3 text-left text-sm font-semibold tracking-[0.12em] uppercase"
              >
                <span>{col.label}</span>
                {col.highlightSale && (
                  <span className="bg-[var(--cta-bg)] px-2 py-0.5 text-[10px] text-[var(--cta-text)]">
                    IMPACT20
                  </span>
                )}
              </button>
            ))}
          </div>

          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.24em] text-[var(--text-muted)] uppercase">
              Signature Editions
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setActiveSwatch("remera-sage");
                  setMobileNavOpen(false);
                  scrollToCatalog();
                }}
                className="overflow-hidden border border-[var(--border-hairline)] text-left"
              >
                <img
                  src="/brand/05-official-lockup-remera-sage.jpg"
                  alt="Remera Sage Edition"
                  width={180}
                  height={120}
                  loading="lazy"
                  className="h-20 w-full object-cover"
                />
                <span className="block p-2 text-[10px] font-semibold tracking-[0.14em] uppercase">
                  Remera Sage
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveSwatch("burgundy-maroon");
                  setMobileNavOpen(false);
                  scrollToCatalog();
                }}
                className="overflow-hidden border border-[var(--border-hairline)] text-left"
              >
                <img
                  src="/brand/06-official-lockup-burgundy-cream.jpg"
                  alt="Burgundy Maroon Edition"
                  width={180}
                  height={120}
                  loading="lazy"
                  className="h-20 w-full object-cover"
                />
                <span className="block p-2 text-[10px] font-semibold tracking-[0.14em] uppercase">
                  Burgundy Cream
                </span>
              </button>
            </div>
          </div>

          <div className="space-y-3 border-t border-[var(--border-hairline)] pt-5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Mode</span>
              <button
                type="button"
                onClick={toggleSiteTheme}
                className="border border-[var(--border-hairline)] px-3 py-1.5 text-[11px] font-semibold uppercase"
              >
                {isDark ? "Nighttime Obsidian" : "Daylight White"}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Currency</span>
              <button
                type="button"
                onClick={toggleCurrency}
                className="border border-[var(--border-hairline)] px-3 py-1.5 text-[11px] font-semibold uppercase"
              >
                {currency}
              </button>
            </div>
            <div className="pt-2 text-[var(--text-muted)]">
              <p className="font-semibold text-[var(--text-primary)]">
                Remera–Kisimenti Boutique, Kigali
              </p>
              <p>Mon–Sat, 9:00 AM – 8:30 PM</p>
              <p>WhatsApp / Tel: +250 792 899 652</p>
            </div>
          </div>
        </div>
      </SlideOverDrawer>
    </>
  );
}
