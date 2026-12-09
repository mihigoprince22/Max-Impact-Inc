"use client";

import { CheckCircle2, Quote } from "lucide-react";
import { CLIENT_REVIEWS } from "@/data/catalog";

export function BrandEthosSection() {
  return (
    <section
      id="ethos"
      aria-label="Brand Ethos and Verified Kigali Client Reviews"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[var(--text-muted)] uppercase">
            MAX IMPACT INC • SINCE 2025
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold sm:text-4xl">
            From Fabric to Fit. Made With Intention.
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
            Rooted in Remera–Kisimenti, Kigali, every silhouette is tested across
            strength training, mat Pilates, court sports, and everyday wear.
          </p>
        </div>

        {/* 3-Card Authentic Brand Ethos Gallery */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: POV Quality over Quantity */}
          <article className="flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <div className="aspect-[4/5] overflow-hidden bg-[var(--bg-surface)]">
              <img
                src="/media/editorial/ethos-pov-quality-over-quantity.jpg"
                alt="POV: You're choosing quality over quantity — Size inclusive Remera Sage set"
                width={720}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--text-muted)] uppercase">
                  01 • QUALITY OVER QUANTITY
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold">
                  Inclusive Sizing. Uncompromising Hold.
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  Available across sizes XS through 2XL in ten signature tones—cut
                  to contour, support, and move with every body without sheer
                  stretch-out.
                </p>
              </div>
            </div>
          </article>

          {/* Card 2: Centerpiece — MADE WITH INTENTION */}
          <article className="flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <div className="aspect-[4/5] overflow-hidden bg-[#F5F2EB]">
              <img
                src="/media/editorial/ethos-made-with-intention.jpg"
                alt="MADE WITH INTENTION — Sustainability manifesto card by Max Impact Inc Since 2025"
                width={720}
                height={900}
                loading="lazy"
                className="h-full w-full object-contain p-4"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--text-muted)] uppercase">
                  02 • OUR MANIFESTO • SINCE 2025
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold">
                  Pieces With Purpose & Care
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  Longevity is our highest sustainability standard: reinforced
                  flatlock seams, high-recovery compression knits, and timeless
                  colorways built for years of repeat wear.
                </p>
              </div>
            </div>
          </article>

          {/* Card 3: FROM FABRIC TO FIT */}
          <article className="flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <div className="aspect-[4/5] overflow-hidden bg-[var(--bg-surface)]">
              <img
                src="/media/editorial/ethos-from-fabric-to-fit.jpg"
                alt="From Fabric to Fit — Charcoal Contrast-Piped Fleece Tracksuit"
                width={720}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--text-muted)] uppercase">
                  03 • FROM FABRIC TO FIT
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold">
                  Tailored in Detail, Tested in Kigali
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  From crisp contrast piping on our heavyweight street fleece to
                  lockable zippers and breathable court linings—visit our
                  Remera–Kisimenti showroom to experience the drape firsthand.
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Verified Kigali Client Reviews */}
        <div className="mt-16 border-t border-[var(--border-hairline)] pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.26em] text-[var(--text-muted)] uppercase">
                COMMUNITY SOCIAL PROOF
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold sm:text-3xl">
                Verified Kigali Client Notes
              </h3>
            </div>
            <a
              href="https://www.instagram.com/max_impact_inc/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold tracking-[0.16em] uppercase underline underline-offset-4"
            >
              @max_impact_inc Client Highlights →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLIENT_REVIEWS.map((rev) => (
              <blockquote
                key={rev.id}
                className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6"
              >
                <div>
                  <Quote className="h-5 w-5 text-[var(--text-muted)] opacity-50" />
                  <p className="mt-3 font-serif text-lg leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wide">
                      {rev.clientName} • {rev.neighborhood}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      <CheckCircle2 className="h-3 w-3 text-[var(--text-primary)]" />
                      Verified
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                    {rev.purchasedItem} • via {rev.verifiedChannel}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
