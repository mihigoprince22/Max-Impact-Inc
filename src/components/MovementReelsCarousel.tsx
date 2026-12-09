"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShoppingBag,
  Volume2,
  VolumeX,
} from "lucide-react";
import { formatMoney, PRODUCTS, REEL_CLIPS } from "@/data/catalog";
import { useStorefront } from "@/store/useStorefront";
import { ReelClip } from "@/types/store";

function ReelVideoCard({
  clip,
  featured = false,
}: {
  clip: ReelClip;
  featured?: boolean;
}) {
  const hydrated = useStorefront((s) => s.hydrated);
  const currency = useStorefront((s) => s.currency);
  const addToCart = useStorefront((s) => s.addToCart);
  const showToast = useStorefront((s) => s.showToast);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const linkedProduct = PRODUCTS.find((p) => p.id === clip.productId);

  // Fallback for browsers without native HTMLMediaElement.prototype.loading (lazy-load-video-and-audio)
  useEffect(() => {
    const media = videoRef.current;
    if (!media) return;

    const supportsNativeLazyMedia = Object.hasOwn(
      HTMLMediaElement.prototype,
      "loading"
    );

    if (supportsNativeLazyMedia) {
      if (
        featured &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        media
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
      return;
    }

    // Hold back network fetches until within 200px of viewport
    const deferredPoster = clip.posterSrc;
    media.removeAttribute("poster");
    media.preload = "none";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          media.poster = deferredPoster;
          media.preload = "metadata";
          media.load();
          if (
            featured &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ) {
            media
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          }
          observer.unobserve(media);
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(media);
    return () => observer.disconnect();
  }, [clip.posterSrc, featured]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleQuickAdd = () => {
    if (!linkedProduct) return;
    const defaultSize = linkedProduct.sizes.includes("M")
      ? "M"
      : linkedProduct.sizes[0];
    addToCart(linkedProduct.id, clip.swatchId, defaultSize, 1);
    showToast(`Quick-added ${linkedProduct.name} (${defaultSize}) to Bag`);
  };

  // Cast newly shipped loading="lazy" attribute for React TypeScript compatibility
  const lazyVideoAttr = { loading: "lazy" } as Record<string, string>;

  return (
    <article
      className={`group relative flex shrink-0 flex-col overflow-hidden border border-[var(--border-hairline)] bg-[#0D0D0D] text-white ${
        featured
          ? "w-full"
          : "w-[268px] sm:w-[296px]"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden ${
          featured ? "aspect-[9/14] sm:aspect-[16/11] lg:aspect-[9/13]" : "aspect-[9/16]"
        }`}
      >
        <video
          ref={videoRef}
          src={clip.videoSrc}
          poster={clip.posterSrc}
          width={720}
          height={1280}
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          {...lazyVideoAttr}
          onClick={togglePlay}
          className="h-full w-full cursor-pointer object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />

        {/* Top Row: Story/Reel Pill + Audio Mute Toggle */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
          <span className="border border-white/25 bg-black/50 px-2.5 py-1 text-[9px] font-semibold tracking-[0.22em] uppercase backdrop-blur-xs">
            {clip.kind === "featured"
              ? "FEATURED CAMPAIGN REEL"
              : clip.kind === "story"
              ? "STUDIO STORY"
              : "FIT REEL"}
          </span>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video audio" : "Mute video audio"}
            className="inline-flex h-8 w-8 items-center justify-center border border-white/25 bg-black/50 text-white backdrop-blur-xs transition hover:border-white"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Bottom Caption, Bottom-Left Play/Pause & Quick-Shop Tag */}
        <div className="absolute inset-x-3 bottom-3 space-y-3">
          <div>
            <p className="text-[10px] tracking-[0.18em] text-white/75 uppercase">
              {clip.subtitle}
            </p>
            <h3 className="mt-0.5 font-serif text-lg leading-tight font-medium">
              {clip.title}
            </h3>
          </div>

          <div className="flex items-center justify-between gap-2">
            {/* Bottom-Left Play/Pause Toggle */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={
                isPlaying ? `Pause ${clip.title}` : `Play ${clip.title}`
              }
              className="inline-flex h-9 items-center gap-1.5 border border-white/35 bg-black/60 px-3 text-[10px] font-semibold tracking-[0.16em] uppercase backdrop-blur-xs transition hover:border-white hover:bg-black/80"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  <span>Play</span>
                </>
              )}
            </button>

            {/* Quick-Shop Product Tag */}
            {linkedProduct && (
              <button
                type="button"
                onClick={handleQuickAdd}
                className="inline-flex h-9 flex-1 items-center justify-between gap-1.5 truncate bg-white px-3 text-[10px] font-bold tracking-[0.12em] text-[#0D0D0D] uppercase transition hover:bg-[#F5F2EB]"
              >
                <span className="truncate">{clip.tagLabel}</span>
                <span className="shrink-0 opacity-75">
                  {formatMoney(
                    linkedProduct.priceRwf,
                    linkedProduct.priceUsd,
                    hydrated ? currency : "RWF"
                  )}
                </span>
                <ShoppingBag className="h-3 w-3 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function MovementReelsCarousel() {
  const railRef = useRef<HTMLDivElement | null>(null);

  const featuredClip = REEL_CLIPS[0];
  const storyAndReelClips = REEL_CLIPS.slice(1);

  const scrollRail = (dir: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section
      id="movement"
      aria-label="Movement in Real Life Video Reels and Stories"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[var(--text-muted)] uppercase">
            AUTHENTIC @MAX_IMPACT_INC ARCHIVE
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
            Movement in Real Life
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            aria-label="Scroll stories carousel left"
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] transition hover:border-[var(--text-primary)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail(1)}
            aria-label="Scroll stories carousel right"
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] transition hover:border-[var(--text-primary)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Col 1-4: Featured Editorial Campaign Reel */}
        <div className="lg:col-span-4">
          <ReelVideoCard clip={featuredClip} featured />
        </div>

        {/* Right Col 5-12: Horizontal "Studio Stories & Fit Clips" Carousel */}
        <div className="flex flex-col justify-between lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              Studio Stories & Fit Clips ({storyAndReelClips.length} Clips)
            </p>
            <span className="text-[11px] text-[var(--text-muted)]">
              Tap Play or Quick-Shop any clip
            </span>
          </div>

          <div
            ref={railRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          >
            {storyAndReelClips.map((clip) => (
              <div key={clip.id} className="snap-start">
                <ReelVideoCard clip={clip} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
