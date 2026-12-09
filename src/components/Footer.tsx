"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Play,
} from "lucide-react";
import { useStorefront } from "@/store/useStorefront";

export function Footer() {
  const theme = useStorefront((s) => s.theme);
  const triggerPreloaderReplay = useStorefront((s) => s.triggerPreloaderReplay);
  const setActiveCollection = useStorefront((s) => s.setActiveCollection);
  const showToast = useStorefront((s) => s.showToast);

  const [alertContact, setAlertContact] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleDropAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertContact.trim()) return;
    setSubscribed(true);
    setAlertContact("");
    showToast("Subscribed to Kigali Studio Drop Alerts");
  };

  const scrollToCatalog = (
    slug:
      | "new-trending"
      | "tracksuits"
      | "sets-rompers"
      | "flared-leggings"
      | "loungewear"
      | "sale"
  ) => {
    setActiveCollection(slug);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#2A2A2A] bg-[#0D0D0D] text-white">
      {/* Subtle Architectural Official Nighttime Emblem Watermark (02-official-icon-white-on-black.jpg) */}
      <img
        src="/brand/02-official-icon-white-on-black.jpg"
        alt=""
        aria-hidden="true"
        width={520}
        height={520}
        loading="lazy"
        className="pointer-events-none absolute -right-16 -bottom-20 h-[360px] w-[360px] object-contain opacity-[0.045] mix-blend-screen select-none"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Col 1-4: Official Nighttime Full Wordmark Lockup (04) & Store Credentials */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <img
                src="/brand/04-official-lockup-nighttime-black.jpg"
                alt="Max Impact Inc — Since 2025 Official Lockup"
                width={140}
                height={140}
                loading="lazy"
                className="h-28 w-28 border border-[#2A2A2A] object-cover"
              />
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.18em] uppercase">
                  MAX IMPACT INC
                </p>
                <p className="mt-1 text-[10px] tracking-[0.28em] text-[#A8A6A1] uppercase">
                  SINCE 2025 • KIGALI
                </p>
                <p className="mt-2 text-xs text-[#A8A6A1]">
                  Activewear & Loungewear Boutique
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 text-xs text-[#A8A6A1]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <span>
                  <strong className="text-white">Remera–Kisimenti</strong>,
                  Kigali, Rwanda
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <span>Monday – Saturday, 9:00 AM – 8:30 PM</span>
              </p>
              <p className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <a
                  href="https://wa.me/250792899652"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  Phone / WhatsApp: +250 792 899 652
                </a>
              </p>
            </div>

            {/* Social Channels & Replay Day/Night Motion Intro Trigger */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.instagram.com/max_impact_inc/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#2A2A2A] px-3 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition hover:border-white"
              >
                Instagram: @max_impact_inc
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="https://www.snapchat.com/add/maximpactinc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#2A2A2A] px-3 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition hover:border-white"
              >
                <span>Snapchat: maximpactinc</span>
              </a>
            </div>
          </div>

          {/* Col 5-7: Merchandising & Client Care Navigation */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.22em] text-white uppercase">
                Shop Boutique
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#A8A6A1]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog("new-trending")}
                    className="hover:text-white"
                  >
                    New & Trending
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog("tracksuits")}
                    className="hover:text-white"
                  >
                    Piped Tracksuits
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog("sets-rompers")}
                    className="hover:text-white"
                  >
                    Sets, Skorts & Rompers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog("flared-leggings")}
                    className="hover:text-white"
                  >
                    Flared & Leggings
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog("loungewear")}
                    className="hover:text-white"
                  >
                    Everyday Loungewear
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog("sale")}
                    className="font-semibold text-white underline underline-offset-4"
                  >
                    20% Off Sale (IMPACT20)
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.22em] text-white uppercase">
                Experience
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#A8A6A1]">
                <li>
                  <a href="#lookbooks" className="hover:text-white">
                    Shop This Look Capsules
                  </a>
                </li>
                <li>
                  <a href="#movement" className="hover:text-white">
                    Movement Reels & Stories
                  </a>
                </li>
                <li>
                  <a href="#ethos" className="hover:text-white">
                    Made With Intention Ethos
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:maximpactinc1@gmail.com"
                    className="hover:text-white"
                  >
                    maximpactinc1@gmail.com
                  </a>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={triggerPreloaderReplay}
                    className="inline-flex items-center gap-1.5 border border-white/30 bg-white/5 px-3 py-2 text-[10px] font-semibold tracking-[0.16em] text-white uppercase transition hover:border-white hover:bg-white/15"
                  >
                    <Play className="h-3 w-3" />
                    Replay {theme === "dark" ? "Night" : "Day"} Intro
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 9-12: Drop Alerts Card (badged with 05-official-lockup-remera-sage.jpg) */}
          <div className="lg:col-span-4">
            <div className="border border-[#2A2A2A] bg-[#161616] p-6">
              <div className="flex items-center gap-3.5">
                <img
                  src="/brand/05-official-lockup-remera-sage.jpg"
                  alt="Max Impact Inc Remera Sage Edition Badge"
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 object-cover"
                />
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-[#8EA38E] uppercase">
                    KIGALI STUDIO DROP ALERTS
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-white">
                    First Access to Limited Runs
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#A8A6A1]">
                Receive WhatsApp or email alerts before new colorways, padel
                capsules, and piped fleece restocks land at Remera–Kisimenti.
              </p>

              {subscribed ? (
                <div className="mt-4 flex items-center gap-2 border border-[#8EA38E]/50 bg-[#8EA38E]/15 px-4 py-3 text-xs font-medium text-white">
                  <Check className="h-4 w-4 text-[#8EA38E]" />
                  <span>You&rsquo;re on the Remera–Kisimenti priority list.</span>
                </div>
              ) : (
                <form onSubmit={handleDropAlertSubmit} className="mt-4 flex gap-2">
                  <input
                    type="text"
                    required
                    value={alertContact}
                    onChange={(e) => setAlertContact(e.target.value)}
                    placeholder="WhatsApp (+250...) or Email"
                    aria-label="WhatsApp number or email for drop alerts"
                    className="min-w-0 flex-1 border border-[#2A2A2A] bg-[#0D0D0D] px-3.5 py-2.5 text-xs text-white placeholder:text-[#A8A6A1]/60 focus:border-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 bg-white px-4 py-2.5 text-[11px] font-bold tracking-[0.16em] text-[#0D0D0D] uppercase transition hover:bg-[#F5F2EB]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Architectural Signature */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#2A2A2A] pt-6 text-[11px] text-[#A8A6A1] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} MAX IMPACT INC • SINCE 2025. All Rights
            Reserved.
          </p>
          <p className="tracking-[0.16em] uppercase">
            REMERA–KISIMENTI, KIGALI • MADE WITH INTENTION
          </p>
        </div>
      </div>
    </footer>
  );
}
