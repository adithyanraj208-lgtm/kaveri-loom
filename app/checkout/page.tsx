"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, MessageCircle, ShoppingBag } from "lucide-react";
import { SITE } from "@/data/site";
import { buildWhatsAppUrl, formatINR } from "@/lib/format";
import { useStore } from "@/lib/store";

const FREE_SHIPPING_THRESHOLD = 1999;

interface FormValues {
  fullName: string;
  phone: string;
  address: string;
  pincode: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export default function CheckoutPage() {
  const { cart, subtotal, hydrated } = useStore();
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    phone: "",
    address: "",
    pincode: "",
    notes: "",
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [orderReadyUrl, setOrderReadyUrl] = useState<string | null>(null);

  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
  const total = subtotal + shippingFee;

  const validateField = (field: keyof FormValues, val: string): string => {
    const trimmed = val.trim();
    if (field === "fullName") {
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
    }
    if (field === "phone") {
      const digits = trimmed.replace(/\D/g, "");
      if (!digits) return "Please enter your phone number.";
      if (digits.length < 10 || digits.length > 13) {
        return "Enter a valid 10-digit Indian mobile number.";
      }
    }
    if (field === "address") {
      if (!trimmed) return "Please enter your complete delivery address.";
      if (trimmed.length < 10) return "Include house number, street, and city/district.";
    }
    if (field === "pincode") {
      if (!trimmed) return "Please enter your 6-digit pincode.";
      if (!/^[1-9]\d{5}$/.test(trimmed)) {
        return "Enter a valid 6-digit Indian pincode (e.g. 600004).";
      }
    }
    return "";
  };

  const orderMessage = useMemo(() => {
    const itemLines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name}\n   Size: ${item.size} | Qty: ${item.quantity} | ${formatINR(
          item.price * item.quantity
        )} (${item.dispatchType})`
    );
    return [
      `Hello ${SITE.brandName},`,
      `I would like to place the following order:`,
      ``,
      `*ORDER ITEMS*`,
      ...itemLines,
      ``,
      `Subtotal: ${formatINR(subtotal)}`,
      `Shipping: ${shippingFee === 0 ? "Free" : formatINR(shippingFee)}`,
      `*Total: ${formatINR(total)}*`,
      ``,
      `*DELIVERY DETAILS*`,
      `Name: ${values.fullName.trim() || "—"}`,
      `Phone: ${values.phone.trim() || "—"}`,
      `Address: ${values.address.trim() || "—"}`,
      `Pincode: ${values.pincode.trim() || "—"}`,
      values.notes.trim() ? `Notes: ${values.notes.trim()}` : "",
      ``,
      `Please confirm availability and share payment instructions.`,
    ]
      .filter((line) => line !== undefined)
      .join("\n")
      .replace(/\n{3,}/g, "\n\n");
  }, [cart, subtotal, shippingFee, total, values]);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
    if (orderReadyUrl) setOrderReadyUrl(null);
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fields: (keyof FormValues)[] = ["fullName", "phone", "address", "pincode"];
    const nextErrors: FormErrors = {};
    let firstInvalidId: string | null = null;
    for (const f of fields) {
      const err = validateField(f, values[f]);
      if (err) {
        nextErrors[f] = err;
        if (!firstInvalidId) firstInvalidId = `checkout-${f}`;
      }
    }
    setTouched({ fullName: true, phone: true, address: true, pincode: true });
    setErrors(nextErrors);

    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    const url = buildWhatsAppUrl(orderMessage);
    setOrderReadyUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="mb-8 pb-5 border-b border-gold/30">
        <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-2">
          No Online Payment Required
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-maroon">
          Checkout via WhatsApp
        </h1>
        <p className="text-sm sm:text-base text-muted mt-2 max-w-2xl">
          Enter your delivery details below. We will format your bag and address into a neat WhatsApp order message — pay only after our studio confirms availability.
        </p>
      </header>

      {!hydrated ? (
        <div className="py-16 text-center text-muted text-sm">Loading checkout...</div>
      ) : cart.length === 0 ? (
        <div className="py-20 px-4 text-center bg-cream/45 border border-line rounded-[4px]">
          <ShoppingBag className="w-12 h-12 text-gold mx-auto mb-4" strokeWidth={1.3} aria-hidden="true" />
          <h2 className="font-serif text-3xl text-charcoal mb-2">Add an item before checking out</h2>
          <p className="text-sm text-muted max-w-sm mx-auto mb-7">
            Your shopping bag is currently empty. Browse our collections to add your favourite styles.
          </p>
          <Link
            href="/collections/all"
            className="inline-flex items-center justify-center min-h-12 px-8 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark rounded-[2px]"
          >
            Shop Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Delivery form */}
          <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-2xl text-charcoal border-b border-line pb-2">
              Delivery Details
            </h2>

            {/* Full Name */}
            <div>
              <label htmlFor="checkout-fullName" className="block text-xs uppercase tracking-[0.1em] font-medium text-charcoal mb-1.5">
                Full Name *
              </label>
              <input
                id="checkout-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={values.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                onBlur={() => handleBlur("fullName")}
                aria-invalid={errors.fullName ? "true" : "false"}
                aria-describedby={errors.fullName ? "error-fullName" : undefined}
                placeholder="e.g. Meenakshi Raman"
                className={`field-input ${errors.fullName ? "is-invalid" : ""}`}
              />
              {errors.fullName ? (
                <p id="error-fullName" role="alert" className="flex items-start gap-1.5 text-xs text-danger mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              ) : null}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="checkout-phone" className="block text-xs uppercase tracking-[0.1em] font-medium text-charcoal mb-1">
                Phone / WhatsApp Number *
              </label>
              <span id="hint-phone" className="block text-xs text-muted mb-1.5">
                Format: 10-digit Indian mobile number (e.g. 98400 12345)
              </span>
              <input
                id="checkout-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={values.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                aria-invalid={errors.phone ? "true" : "false"}
                aria-describedby={errors.phone ? "hint-phone error-phone" : "hint-phone"}
                placeholder="98400 12345"
                className={`field-input ${errors.phone ? "is-invalid" : ""}`}
              />
              {errors.phone ? (
                <p id="error-phone" role="alert" className="flex items-start gap-1.5 text-xs text-danger mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              ) : null}
            </div>

            {/* Address */}
            <div>
              <label htmlFor="checkout-address" className="block text-xs uppercase tracking-[0.1em] font-medium text-charcoal mb-1">
                Full Delivery Address *
              </label>
              <span id="hint-address" className="block text-xs text-muted mb-1.5">
                Include flat/house number, street, landmark, city, and state.
              </span>
              <textarea
                id="checkout-address"
                name="address"
                rows={3}
                autoComplete="street-address"
                required
                value={values.address}
                onChange={(e) => handleChange("address", e.target.value)}
                onBlur={() => handleBlur("address")}
                aria-invalid={errors.address ? "true" : "false"}
                aria-describedby={errors.address ? "hint-address error-address" : "hint-address"}
                placeholder="No. 14, West Masi Street, Near Temple Tank, Madurai, Tamil Nadu"
                className={`field-input resize-y min-h-24 ${errors.address ? "is-invalid" : ""}`}
              />
              {errors.address ? (
                <p id="error-address" role="alert" className="flex items-start gap-1.5 text-xs text-danger mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errors.address}</span>
                </p>
              ) : null}
            </div>

            {/* Pincode */}
            <div className="sm:max-w-xs">
              <label htmlFor="checkout-pincode" className="block text-xs uppercase tracking-[0.1em] font-medium text-charcoal mb-1">
                Pincode *
              </label>
              <span id="hint-pincode" className="block text-xs text-muted mb-1.5">
                6 digits (e.g. 600004)
              </span>
              <input
                id="checkout-pincode"
                name="pincode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                required
                value={values.pincode}
                onChange={(e) =>
                  handleChange("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                onBlur={() => handleBlur("pincode")}
                aria-invalid={errors.pincode ? "true" : "false"}
                aria-describedby={errors.pincode ? "hint-pincode error-pincode" : "hint-pincode"}
                placeholder="600004"
                className={`field-input ${errors.pincode ? "is-invalid" : ""}`}
              />
              {errors.pincode ? (
                <p id="error-pincode" role="alert" className="flex items-start gap-1.5 text-xs text-danger mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errors.pincode}</span>
                </p>
              ) : null}
            </div>

            {/* Optional Notes */}
            <div>
              <label htmlFor="checkout-notes" className="block text-xs uppercase tracking-[0.1em] font-medium text-charcoal mb-1.5">
                Tailoring or Gift Note (Optional)
              </label>
              <input
                id="checkout-notes"
                name="notes"
                type="text"
                value={values.notes}
                onChange={(e) => handleChange("notes", e.target.value)}
                placeholder="e.g. Please gift wrap or suggest matching blouse"
                className="field-input"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-12 px-8 bg-[#1d503c] text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-[#153e2e] transition-colors rounded-[2px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Send Order on WhatsApp
            </button>

            {orderReadyUrl ? (
              <div
                role="status"
                aria-live="polite"
                className="p-4 bg-[#f4faf7] border border-[#25634a]/40 rounded-[3px] space-y-2.5 text-sm text-[#1d503c]"
              >
                <p className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Your WhatsApp order message is ready!
                </p>
                <p className="text-xs leading-relaxed">
                  If WhatsApp did not open automatically, use the button below:
                </p>
                <a
                  href={orderReadyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-10 px-4 bg-[#1d503c] text-ivory text-xs uppercase tracking-[0.1em] rounded-[2px]"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  Open WhatsApp Order Link
                </a>
              </div>
            ) : null}

            {/* Live formatted WhatsApp preview */}
            <div className="pt-4 border-t border-line">
              <h3 className="text-xs uppercase tracking-[0.1em] text-muted mb-2">
                WhatsApp Message Preview
              </h3>
              <pre
                data-testid="whatsapp-preview"
                className="text-xs text-charcoal/90 bg-cream/70 border border-line rounded-[3px] p-4 whitespace-pre-wrap font-sans leading-relaxed"
              >
                {orderMessage}
              </pre>
            </div>
          </form>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 bg-cream/70 boutique-card-border rounded-[4px] p-6 space-y-5">
              <h2 className="font-serif text-2xl text-maroon border-b border-gold/30 pb-3">
                Order Summary
              </h2>

              <ul className="divide-y divide-line max-h-96 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <li key={`${item.productId}-${item.size}`} className="py-3 flex gap-3">
                    <div className="relative w-14 aspect-[3/4] shrink-0 overflow-hidden rounded-[2px] bg-cream border border-line">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0 text-sm">
                      <p className="font-medium text-charcoal leading-snug line-clamp-2">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted mt-0.5">
                        Size {item.size} &times; {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-maroon shrink-0">
                      {formatINR(item.price * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <dl className="space-y-2.5 text-sm border-t border-gold/30 pt-4">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="text-charcoal font-medium">{formatINR(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Shipping</dt>
                  <dd className="text-charcoal font-medium">
                    {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
                  </dd>
                </div>
                <div className="pt-3 border-t border-line flex justify-between items-baseline">
                  <dt className="font-medium text-charcoal text-base">Total</dt>
                  <dd className="font-serif text-2xl font-medium text-maroon">
                    {formatINR(total)}
                  </dd>
                </div>
              </dl>

              <p className="text-xs text-muted">
                Note: This store takes no online payments. Confirm UPI or bank transfer securely with our boutique team on WhatsApp.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
