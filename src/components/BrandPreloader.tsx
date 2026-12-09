"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStorefront } from "@/store/useStorefront";

const SESSION_KEY = "max-impact-intro-seen-v1";

export function BrandPreloader() {
  const theme = useStorefront((s) => s.theme);
  const replayNonce = useStorefront((s) => s.preloaderReplayNonce);

  const [visible, setVisible] = useState(false);
  const [useFallbackLockup, setUseFallbackLockup] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastReplayRef = useRef(0);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restriction
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(prefersReduced);

    if (new URLSearchParams(window.location.search).get("skipIntro") === "1") {
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (!alreadySeen) {
      setUseFallbackLockup(prefersReduced);
      setVisible(true);
      if (prefersReduced) {
        const timer = setTimeout(dismiss, 950);
        return () => clearTimeout(timer);
      }
    }
  }, [dismiss]);

  // Handle explicit Replay trigger from Footer
  useEffect(() => {
    if (replayNonce > lastReplayRef.current) {
      lastReplayRef.current = replayNonce;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setReducedMotion(prefersReduced);
      setUseFallbackLockup(prefersReduced);
      setVisible(true);

      if (prefersReduced) {
        const timer = setTimeout(dismiss, 1100);
        return () => clearTimeout(timer);
      }
    }
  }, [replayNonce, dismiss]);

  // Safety timeout & Escape key support while visible
  useEffect(() => {
    if (!visible) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    // Ensure preloader never hangs beyond 9.2s even if autoplay is throttled
    const safetyTimer = setTimeout(dismiss, 9200);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(safetyTimer);
    };
  }, [visible, dismiss]);

  // Trigger playback whenever visible & video mode active
  useEffect(() => {
    if (!visible || useFallbackLockup) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setUseFallbackLockup(true);
        setTimeout(dismiss, 2400);
      });
    }
  }, [visible, useFallbackLockup, theme, dismiss]);

  const isDark = theme === "dark";
  const videoSrc = isDark
    ? "/brand/intro-motion-nighttime-wordmark.mp4"
    : "/brand/intro-motion-daylight-wordmark.mp4";
  const fallbackLockupSrc = isDark
    ? "/brand/04-official-lockup-nighttime-black.jpg"
    : "/brand/03-official-lockup-daylight-white.jpg";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-preloader"
          role="dialog"
          aria-label="Max Impact Inc Brand Intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.25 : 0.65, ease: "easeInOut" }}
          style={{
            backgroundColor: isDark ? "#0D0D0D" : "#FFFFFF",
            color: isDark ? "#FFFFFF" : "#0D0D0D",
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
        >
          {!useFallbackLockup ? (
            <video
              ref={videoRef}
              key={videoSrc}
              src={videoSrc}
              muted
              playsInline
              autoPlay
              width={1280}
              height={720}
              onEnded={dismiss}
              onError={() => {
                setUseFallbackLockup(true);
                setTimeout(dismiss, 2400);
              }}
              className={`h-full w-full max-w-5xl object-contain ${
                isDark ? "mix-blend-screen" : "mix-blend-multiply"
              }`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center px-6 text-center">
              <motion.img
                src={fallbackLockupSrc}
                alt="Max Impact Inc — Since 2025 Official Wordmark Lockup"
                width={420}
                height={420}
                initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reducedMotion ? 0.2 : 0.7 }}
                className={`h-56 w-56 object-contain sm:h-72 sm:w-72 ${
                  isDark ? "mix-blend-screen" : "mix-blend-multiply"
                }`}
              />
              {!reducedMotion && (
                <motion.p
                  initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                  animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 1.1, delay: 0.35, ease: "easeOut" }}
                  className="mt-3 font-sans text-[11px] font-medium tracking-[0.34em] uppercase opacity-75"
                >
                  REMERA–KISIMENTI • KIGALI
                </motion.p>
              )}
            </div>
          )}

          <div className="pointer-events-none absolute inset-x-0 bottom-7 flex items-center justify-between px-6 sm:px-10">
            <span className="font-sans text-[10px] font-medium tracking-[0.28em] uppercase opacity-55">
              MAX IMPACT INC • SINCE 2025
            </span>
            <button
              type="button"
              onClick={dismiss}
              className="pointer-events-auto border border-current/25 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.2em] uppercase transition hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
