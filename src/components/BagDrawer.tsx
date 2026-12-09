"use client";

import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import {
  formatMoney,
  FREE_DELIVERY_THRESHOLD_RWF,
  KIGALI_COURIER_FEE_RWF,
  KIGALI_COURIER_FEE_USD,
  PRODUCTS,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
} from "@/data/catalog";
import { useStorefront } from "@/store/useStorefront";
import { SlideOverDrawer } from "@/components/SlideOverDrawer";

export function BagDrawer() {
  const hydrated = useStorefront((s) => s.hydrated);
  const theme = useStorefront((s) => s.theme);
  const currency = useStorefront((s) => s.currency);
  const isBagOpen = useStorefront((s) => s.isBagOpen);
  const setBagOpen = useStorefront((s) => s.setBagOpen);
  const cart = useStorefront((s) => s.cart);
  const updateQuantity = useStorefront((s) => s.updateQuantity);
  const removeFromCart = useStorefront((s) => s.removeFromCart);
  const promoApplied = useStorefront((s) => s.promoApplied);
  const applyPromoCode = useStorefront((s) => s.applyPromoCode);
  const removePromoCode = useStorefront((s) => s.removePromoCode);
  const fulfillment = useStorefront((s) => s.fulfillment);
  const setFulfillment = useStorefront((s) => s.setFulfillment);
  const deliveryNeighborhood = useStorefront((s) => s.deliveryNeighborhood);
  const setDeliveryNeighborhood = useStorefront(
    (s) => s.setDeliveryNeighborhood
  );
  const showToast = useStorefront((s) => s.showToast);

  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");
  const [copied, setCopied] = useState(false);

  const isDark = theme === "dark";

  const detailedLines = useMemo(() => {
    if (!hydrated) return [];
    return cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant =
          product.variants.find((v) => v.swatchId === item.swatchId) ??
          product.variants[0];
        const lineSubRwf = product.priceRwf * item.quantity;
        const lineSubUsd = product.priceUsd * item.quantity;
        const isDiscounted = promoApplied && product.saleEligible;
        const discountRwf = isDiscounted ? lineSubRwf * PROMO_DISCOUNT_RATE : 0;
        const discountUsd = isDiscounted ? lineSubUsd * PROMO_DISCOUNT_RATE : 0;
        return {
          ...item,
          product,
          variant,
          lineSubRwf,
          lineSubUsd,
          isDiscounted,
          discountRwf,
          discountUsd,
          finalLineRwf: lineSubRwf - discountRwf,
          finalLineUsd: lineSubUsd - discountUsd,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [cart, hydrated, promoApplied]);

  const subtotalRwf = detailedLines.reduce((s, l) => s + l.lineSubRwf, 0);
  const subtotalUsd = detailedLines.reduce((s, l) => s + l.lineSubUsd, 0);
  const discountTotalRwf = detailedLines.reduce((s, l) => s + l.discountRwf, 0);
  const discountTotalUsd = detailedLines.reduce((s, l) => s + l.discountUsd, 0);
  const afterDiscountRwf = subtotalRwf - discountTotalRwf;
  const afterDiscountUsd = subtotalUsd - discountTotalUsd;

  const qualifiesFreeCourier = afterDiscountRwf >= FREE_DELIVERY_THRESHOLD_RWF;
  const deliveryFeeRwf =
    fulfillment === "pickup" || qualifiesFreeCourier || detailedLines.length === 0
      ? 0
      : KIGALI_COURIER_FEE_RWF;
  const deliveryFeeUsd =
    fulfillment === "pickup" || qualifiesFreeCourier || detailedLines.length === 0
      ? 0
      : KIGALI_COURIER_FEE_USD;

  const grandTotalRwf = afterDiscountRwf + deliveryFeeRwf;
  const grandTotalUsd = afterDiscountUsd + deliveryFeeUsd;

  const freeCourierProgress = Math.min(
    100,
    Math.round((afterDiscountRwf / FREE_DELIVERY_THRESHOLD_RWF) * 100)
  );

  const buildOrderSummaryText = () => {
    const linesText = detailedLines
      .map(
        (l, idx) =>
          `${idx + 1}. ${l.product.name} — ${l.variant.colorName} | Size: ${
            l.size
          } | Qty: ${l.quantity} (${formatMoney(
            l.finalLineRwf,
            l.finalLineUsd,
            currency
          )}${l.isDiscounted ? " • 20% OFF" : ""})`
      )
      .join("\n");

    const fulfillmentLine =
      fulfillment === "pickup"
        ? "Remera–Kisimenti Boutique Pickup (Mon–Sat, 9:00 AM – 8:30 PM)"
        : `Kigali Moto Courier${
            deliveryNeighborhood.trim()
              ? ` — ${deliveryNeighborhood.trim()}`
              : ""
          } (${
            deliveryFeeRwf === 0
              ? "FREE over 50,000 RWF"
              : formatMoney(deliveryFeeRwf, deliveryFeeUsd, currency)
          })`;

    return [
      "Hello Max Impact Inc! I would like to place an order:",
      "",
      linesText,
      "",
      `Subtotal: ${formatMoney(subtotalRwf, subtotalUsd, currency)}`,
      promoApplied && discountTotalRwf > 0
        ? `Promo (${PROMO_CODE} -20%): -${formatMoney(
            discountTotalRwf,
            discountTotalUsd,
            currency
          )}`
        : null,
      `Fulfillment: ${fulfillmentLine}`,
      `Total (${currency}): ${formatMoney(
        grandTotalRwf,
        grandTotalUsd,
        currency
      )}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const whatsappCheckoutHref = `https://wa.me/250792899652?text=${encodeURIComponent(
    buildOrderSummaryText()
  )}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummaryText());
      setCopied(true);
      showToast("Order summary copied to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast("Could not copy automatically — tap Order via WhatsApp");
    }
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyPromoCode(promoInput || PROMO_CODE);
    if (ok) {
      setPromoError("");
      setPromoInput("");
      showToast("Code IMPACT20 applied — 20% off eligible sets");
    } else {
      setPromoError("Invalid code. Use IMPACT20 for 20% off eligible sets.");
    }
  };

  return (
    <SlideOverDrawer
      id="shopping-bag-drawer"
      ariaLabel="Shopping Bag and WhatsApp Checkout"
      open={isBagOpen}
      onClose={() => setBagOpen(false)}
      side="right"
    >
      {/* Bag Drawer Header with Official Icon Mark (01 / 02) */}
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-4">
        <div className="flex items-center gap-3">
          <img
            src={
              isDark
                ? "/brand/02-official-icon-white-on-black.jpg"
                : "/brand/01-official-icon-black-on-white.jpg"
            }
            alt="Max Impact Inc"
            width={34}
            height={34}
            className={`h-8 w-8 object-contain ${
              isDark ? "mix-blend-screen" : "mix-blend-multiply"
            }`}
          />
          <div>
            <h3 className="font-serif text-xl font-semibold">Your Bag</h3>
            <p className="text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
              REMERA–KISIMENTI • WHATSAPP CONCIERGE
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setBagOpen(false)}
          aria-label="Close shopping bag"
          className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] hover:border-[var(--text-primary)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Free Kigali Courier Threshold Bar */}
      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-3">
        <div className="flex items-center justify-between text-[11px]">
          {qualifiesFreeCourier ? (
            <span className="font-semibold text-[var(--text-primary)]">
              Complimentary Kigali Courier Delivery Unlocked
            </span>
          ) : (
            <span className="text-[var(--text-muted)]">
              Add{" "}
              <strong className="text-[var(--text-primary)]">
                {formatMoney(
                  FREE_DELIVERY_THRESHOLD_RWF - afterDiscountRwf,
                  Math.max(0, 38 - afterDiscountUsd),
                  currency
                )}
              </strong>{" "}
              for Free Kigali Delivery
            </span>
          )}
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            {freeCourierProgress}%
          </span>
        </div>
        <div className="mt-1.5 h-1 w-full overflow-hidden bg-[var(--border-hairline)]">
          <div
            style={{ width: `${freeCourierProgress}%` }}
            className="h-full bg-[var(--text-primary)] transition-all duration-300"
          />
        </div>
      </div>

      {/* Bag Items List */}
      <div className="flex-1 overflow-y-auto px-6 py-5">
        {detailedLines.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center py-14 text-center">
            <ShoppingBag className="h-10 w-10 text-[var(--text-muted)] opacity-45" />
            <p className="mt-4 font-serif text-2xl font-semibold">
              Your bag is currently empty
            </p>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
              Explore our Remera Sage Sculpt Sets, Contrast-Piped Fleece
              Tracksuits, and Padel Court Ensembles.
            </p>
            <button
              type="button"
              onClick={() => setBagOpen(false)}
              className="mt-6 bg-[var(--cta-bg)] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[var(--cta-text)] uppercase"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {detailedLines.map((line) => (
              <div
                key={line.key}
                className="flex gap-3.5 border border-[var(--border-hairline)] p-3"
              >
                <img
                  src={line.variant.primaryImage}
                  alt={line.product.name}
                  width={96}
                  height={128}
                  className="h-26 w-20 shrink-0 object-cover object-top"
                />

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-serif text-base leading-tight font-semibold">
                        {line.product.name}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {line.variant.colorName} • Size {line.size}
                      </p>
                      {line.isDiscounted && (
                        <span className="mt-1 inline-block bg-[var(--bg-surface)] px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] uppercase">
                          20% OFF • {PROMO_CODE}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(line.key)}
                      aria-label={`Remove ${line.product.name}`}
                      className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[var(--border-hairline)]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(line.key, -1)}
                        aria-label="Decrease quantity"
                        className="px-2 py-1 hover:bg-[var(--bg-surface)]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-7 text-center text-xs font-semibold">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(line.key, 1)}
                        aria-label="Increase quantity"
                        className="px-2 py-1 hover:bg-[var(--bg-surface)]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold">
                        {formatMoney(
                          line.finalLineRwf,
                          line.finalLineUsd,
                          currency
                        )}
                      </span>
                      {line.isDiscounted && (
                        <span className="block text-[10px] text-[var(--text-muted)] line-through">
                          {formatMoney(
                            line.lineSubRwf,
                            line.lineSubUsd,
                            currency
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Promo Code Module (IMPACT20) */}
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)]/65 p-3.5">
              {promoApplied ? (
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Sparkles className="h-3.5 w-3.5" />
                    Code <strong>{PROMO_CODE}</strong> applied (20% off eligible
                    sets)
                  </span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="text-[11px] underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (IMPACT20)"
                      aria-label="Promo code"
                      className="flex-1 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs uppercase placeholder:normal-case focus:border-[var(--text-primary)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="border border-[var(--text-primary)] px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-[var(--cta-bg)] hover:text-[var(--cta-text)]"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[11px] text-red-600 dark:text-red-400">
                      {promoError}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Fulfillment Toggle: Store Pickup vs Kigali Courier */}
            <div className="space-y-2.5 border border-[var(--border-hairline)] p-3.5">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase">
                Fulfillment Method
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFulfillment("pickup")}
                  aria-pressed={fulfillment === "pickup"}
                  className={`flex flex-col items-start gap-1 border p-2.5 text-left transition ${
                    fulfillment === "pickup"
                      ? "border-[var(--text-primary)] bg-[var(--bg-surface)]"
                      : "border-[var(--border-hairline)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <Store className="h-3.5 w-3.5" />
                    Store Pickup
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)]">
                    Remera–Kisimenti • Free
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment("courier")}
                  aria-pressed={fulfillment === "courier"}
                  className={`flex flex-col items-start gap-1 border p-2.5 text-left transition ${
                    fulfillment === "courier"
                      ? "border-[var(--text-primary)] bg-[var(--bg-surface)]"
                      : "border-[var(--border-hairline)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <Truck className="h-3.5 w-3.5" />
                    Kigali Courier
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)]">
                    {qualifiesFreeCourier
                      ? "Complimentary"
                      : formatMoney(
                          KIGALI_COURIER_FEE_RWF,
                          KIGALI_COURIER_FEE_USD,
                          currency
                        )}
                  </span>
                </button>
              </div>

              {fulfillment === "courier" && (
                <input
                  type="text"
                  value={deliveryNeighborhood}
                  onChange={(e) => setDeliveryNeighborhood(e.target.value)}
                  placeholder="Kigali neighborhood / street (e.g., Kimihurura, KG 14 Ave)"
                  aria-label="Kigali delivery neighborhood"
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs focus:border-[var(--text-primary)] focus:outline-none"
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Checkout Summary & WhatsApp Concierge Trigger */}
      {detailedLines.length > 0 && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-5">
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-[var(--text-muted)]">
              <span>Subtotal</span>
              <span>{formatMoney(subtotalRwf, subtotalUsd, currency)}</span>
            </div>
            {promoApplied && discountTotalRwf > 0 && (
              <div className="flex justify-between font-medium text-[var(--text-primary)]">
                <span>Promo ({PROMO_CODE} • 20% Off)</span>
                <span>
                  -{formatMoney(discountTotalRwf, discountTotalUsd, currency)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-[var(--text-muted)]">
              <span>
                {fulfillment === "pickup"
                  ? "Remera–Kisimenti Store Pickup"
                  : "Kigali Moto Courier"}
              </span>
              <span>
                {deliveryFeeRwf === 0
                  ? "FREE"
                  : formatMoney(deliveryFeeRwf, deliveryFeeUsd, currency)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[var(--border-hairline)] pt-2.5 text-sm font-bold">
              <span>Total ({currency})</span>
              <span>{formatMoney(grandTotalRwf, grandTotalUsd, currency)}</span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <a
              href={whatsappCheckoutHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-[var(--cta-bg)] px-5 py-3.5 text-xs font-bold tracking-[0.18em] text-[var(--cta-text)] uppercase transition hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order via WhatsApp (+250 792 899 652)</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="flex w-full items-center justify-center gap-2 border border-[var(--border-hairline)] px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition hover:border-[var(--text-primary)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Order Summary Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Order Summary</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </SlideOverDrawer>
  );
}
