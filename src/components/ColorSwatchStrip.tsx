"use client";

import { PRODUCTS, SIGNATURE_SWATCHES } from "@/data/catalog";
import { useStorefront } from "@/store/useStorefront";

export function ColorSwatchStrip() {
  const activeSwatch = useStorefront((s) => s.activeSwatch);
  const setActiveSwatch = useStorefront((s) => s.setActiveSwatch);

  const scrollToCatalog = () => {
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="Shop by Colour"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] text-[var(--text-muted)] uppercase">
              CURATED CHROMATIC SYSTEM
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold sm:text-3xl">
              Shop by Colour
            </h2>
          </div>

          {activeSwatch && (
            <button
              type="button"
              onClick={() => setActiveSwatch(null)}
              className="border-b border-[var(--text-primary)] pb-0.5 text-[11px] font-semibold tracking-[0.18em] uppercase"
            >
              Clear Colour Filter
            </button>
          )}
        </div>

        <div className="no-scrollbar mt-6 flex items-stretch gap-3 overflow-x-auto pb-2">
          {SIGNATURE_SWATCHES.map((swatch) => {
            const isSelected = activeSwatch === swatch.id;
            const matchingCount = PRODUCTS.filter((p) =>
              p.variants.some((v) => v.swatchId === swatch.id)
            ).length;

            return (
              <button
                key={swatch.id}
                type="button"
                onClick={() => {
                  setActiveSwatch(isSelected ? null : swatch.id);
                  scrollToCatalog();
                }}
                aria-pressed={isSelected}
                className={`group flex min-w-[132px] shrink-0 flex-col justify-between border p-3 text-left transition ${
                  isSelected
                    ? "border-[var(--text-primary)] bg-[var(--bg-canvas)] shadow-sm"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)]/65 hover:border-[var(--text-primary)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: swatch.hex }}
                    className={`h-7 w-7 rounded-full transition-transform duration-200 group-hover:scale-110 ${
                      swatch.lightRing
                        ? "border border-black/20"
                        : "border border-white/15"
                    } ${
                      isSelected
                        ? "ring-2 ring-[var(--text-primary)] ring-offset-2 ring-offset-[var(--bg-canvas)]"
                        : ""
                    }`}
                  />
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {swatch.hex}
                  </span>
                </div>

                <div className="mt-3">
                  <p className="text-xs font-semibold tracking-wide text-[var(--text-primary)]">
                    {swatch.shortName}
                  </p>
                  <p className="mt-0.5 text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {matchingCount} {matchingCount === 1 ? "Style" : "Styles"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
