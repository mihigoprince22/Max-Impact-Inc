"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useStorefront } from "@/store/useStorefront";

export function HeroSection() {
  const setActiveCollection = useStorefront((s) => s.setActiveCollection);
  const setActiveActivity = useStorefront((s) => s.setActiveActivity);
  const resetCatalogFilters = useStorefront((s) => s.resetCatalogFilters);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = (reduce: boolean) => {
      if (reduce) {
        vid.pause();
        setIsPlaying(false);
      } else {
        vid
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    syncMotion(mql.matches);
    const listener = (e: MediaQueryListEvent) => syncMotion(e.matches);
    mql.addEventListener("change", listener);
    return () => mql.removeEventListener("change", listener);
  }, []);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="Editorial Campaign Hero"
      className="relative flex min-h-[88svh] w-full items-end overflow-hidden border-b border-[var(--border-hairline)] bg-[#0D0D0D] text-white"
    >
      {/* Background Split: Studio Campaign Video + Trio Editorial Backdrop for 1440px architectural width */}
      <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-12">
        <div className="relative hidden overflow-hidden lg:col-span-7 lg:block">
          <img
            src="/media/editorial/group-studio-six.jpg"
            alt="Max Impact Inc Kigali Studio Campaign"
            width={1600}
            height={1400}
            fetchPriority="high"
            className="h-full w-full object-cover object-top brightness-[0.82]"
          />
        </div>
        <div className="relative h-full w-full overflow-hidden lg:col-span-5">
          {/* Above-the-fold hero video: omit loading="lazy" per lazy-load-video-and-audio */}
          <video
            ref={videoRef}
            src="/media/editorial/hero-built-for-every-move.mp4"
            poster="/media/editorial/hero-poster.jpg"
            width={720}
            height={1280}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-center brightness-[0.88]"
          />
        </div>
      </div>

      {/* Architectural Monochrome Gradient Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/55 to-black/25 lg:bg-gradient-to-r lg:from-[#0D0D0D]/92 lg:via-[#0D0D0D]/60 lg:to-black/20" />

      {/* Editorial Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-end px-4 pt-28 pb-12 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
        <div className="max-w-2xl">
          <p className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 border border-white/25 bg-black/35 px-3 py-1 text-[9px] font-semibold tracking-[0.22em] text-white/90 uppercase backdrop-blur-xs sm:text-[10px] sm:tracking-[0.28em]">
            <span>MAX IMPACT INC • SINCE 2025</span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span>REMERA–KISIMENTI, KIGALI</span>
          </p>

          <h1 className="mt-5 font-serif text-4xl leading-[1.06] font-medium tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
            Designed with Intention.{" "}
            <span className="italic">Crafted for Impact.</span>
          </h1>

          <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-white/80 sm:text-base">
            Sustainability isn&rsquo;t just about fabric, it&rsquo;s about making
            pieces with purpose and care. Sculpting four-way compression sets,
            court skorts, and contrast-piped fleece tracksuits designed to be
            worn and loved again and again.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                resetCatalogFilters();
                setActiveCollection("new-trending");
                scrollToSection("catalog");
              }}
              className="inline-flex items-center gap-2.5 bg-white px-7 py-4 text-xs font-bold tracking-[0.2em] text-[#0D0D0D] uppercase transition hover:bg-[#F5F2EB]"
            >
              <span>Shop New Arrivals</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                resetCatalogFilters();
                setActiveActivity("Street Tracksuits");
                scrollToSection("catalog");
              }}
              className="inline-flex items-center gap-2.5 border border-white/60 bg-black/30 px-7 py-4 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-xs transition hover:border-white hover:bg-white/15"
            >
              <span>Explore Tracksuits</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar: Movement Loop Control & Quick Jump */}
        <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-5 text-[11px] tracking-[0.18em] text-white/70 uppercase">
          <div className="flex flex-wrap items-center gap-4">
            <span>XS – 2XL INCLUSIVE FIT</span>
            <span className="hidden sm:inline opacity-40">•</span>
            <span className="hidden sm:inline">10 SIGNATURE KIGALI TONES</span>
            <span className="hidden md:inline opacity-40">•</span>
            <button
              type="button"
              onClick={() => scrollToSection("lookbooks")}
              className="hidden underline underline-offset-4 hover:text-white md:inline"
            >
              SHOP CURATED LOOKBOOKS
            </button>
          </div>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause hero campaign video" : "Play hero campaign video"}
            className="inline-flex items-center gap-2 border border-white/30 bg-black/40 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white uppercase transition hover:border-white"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" />
                <span>Pause Film</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" />
                <span>Play Film</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
