"use client";

import { useCallback, useEffect, useRef } from "react";

interface SlideOverDrawerProps {
  id: string;
  ariaLabel: string;
  open: boolean;
  onClose: () => void;
  side?: "left" | "right";
  wide?: boolean;
  children: React.ReactNode;
}

export function SlideOverDrawer({
  id,
  ariaLabel,
  open,
  onClose,
  side = "right",
  wide = false,
  children,
}: SlideOverDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const closingRef = useRef(false);

  const requestAnimatedClose = useCallback(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !dialog.open || !scroller) {
      onClose();
      return;
    }
    closingRef.current = true;
    const closedScrollLeft = side === "right" ? 0 : scroller.offsetWidth;
    scroller.scrollTo({ left: closedScrollLeft, behavior: "auto" });

    // Safety fallback if reduced-motion or instant scroll finishes immediately
    setTimeout(() => {
      if (closingRef.current && dialog.open) {
        dialog.close();
        closingRef.current = false;
        onClose();
      }
    }, 380);
  }, [onClose, side]);

  // Open / Close synchronization with native <dialog> top-layer API
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    let cancelled = false;

    const runOpen = async () => {
      closingRef.current = false;
      if (!dialog.open) {
        dialog.showModal();
      }

      const closedStop = side === "right" ? 0 : scroller.offsetWidth;
      const openStop = side === "right" ? sheet.offsetWidth : 0;

      if (
        typeof CSS === "undefined" ||
        !CSS.supports("scroll-initial-target", "nearest")
      ) {
        scroller.scrollTo({ left: closedStop, behavior: "instant" as ScrollBehavior });
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        );
      }

      if (!cancelled) {
        scroller.scrollTo({ left: openStop, behavior: "auto" });
      }
    };

    if (open) {
      void runOpen();
    } else if (dialog.open && !closingRef.current) {
      requestAnimatedClose();
    }

    return () => {
      cancelled = true;
    };
  }, [open, side, requestAnimatedClose]);

  // IntersectionObserver + scroll-driven backdrop fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const supportsScrollTimeline =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");

    const handleScroll = () => {
      if (!supportsScrollTimeline && sheet.offsetWidth > 0) {
        const ratio =
          side === "right"
            ? Math.min(1, Math.max(0, scroller.scrollLeft / sheet.offsetWidth))
            : Math.min(1, Math.max(0, 1 - scroller.scrollLeft / sheet.offsetWidth));
        dialog.style.setProperty("--drawer-backdrop", String(ratio));
      }
    };

    scroller.addEventListener("scroll", handleScroll, { passive: true });

    const visibleThreshold = Math.max(0.002, 2 / Math.max(window.innerWidth, 320));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry || !dialog.open) return;
        if (entry.intersectionRatio < visibleThreshold && closingRef.current) {
          dialog.close();
          closingRef.current = false;
          onClose();
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.95] }
    );
    observer.observe(sheet);

    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        requestAnimatedClose();
      } else {
        closingRef.current = false;
        onClose();
      }
    };

    dialog.addEventListener("cancel", handleCancel);

    return () => {
      scroller.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      dialog.removeEventListener("cancel", handleCancel);
    };
  }, [onClose, requestAnimatedClose, side]);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-label={ariaLabel}
      onClick={(e) => {
        if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
          requestAnimatedClose();
        }
      }}
      className={`mi-drawer ${
        side === "right" ? "mi-drawer--right" : "mi-drawer--left"
      } ${wide ? "mi-drawer--wide" : ""}`}
    >
      <div ref={scrollerRef} className="mi-drawer-scroller">
        <div
          ref={sheetRef}
          className={`mi-drawer-sheet border-[var(--border-hairline)] ${
            side === "right" ? "border-l" : "border-r"
          }`}
        >
          {children}
        </div>
      </div>
    </dialog>
  );
}
