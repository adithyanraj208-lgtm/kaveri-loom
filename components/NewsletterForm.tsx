"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const validate = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      return "Enter a valid email address in the format you@example.com.";
    }
    return "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const msg = validate(email);
    setError(msg);
    if (msg) {
      document.getElementById("newsletter-email")?.focus();
      return;
    }
    setSubmitted(true);
    setEmail("");
    setTouched(false);
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center"
    >
      <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-2">
        Private Previews
      </p>
      <h2
        id="newsletter-heading"
        className="font-serif text-3xl sm:text-4xl text-maroon leading-tight"
      >
        Join the Loom Letter
      </h2>
      <p className="text-sm sm:text-base text-muted mt-3 max-w-lg mx-auto leading-relaxed">
        Receive quiet notes on seasonal silk edits, restocks, and studio previews. Demo signup only — no emails are sent.
      </p>

      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-7 inline-flex items-center gap-2.5 bg-cream border border-success/40 text-success px-5 py-3.5 rounded-[3px] text-sm"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Thank you for subscribing to this demo preview list.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-7 max-w-md mx-auto text-left">
          <label
            htmlFor="newsletter-email"
            className="block text-xs uppercase tracking-[0.08em] text-charcoal font-medium mb-1.5"
          >
            Email Address
          </label>
          <span id="newsletter-hint" className="block text-xs text-muted mb-2">
            Format: you@example.com
          </span>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="flex-1">
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (touched) setError(validate(e.target.value));
                }}
                onBlur={() => {
                  setTouched(true);
                  if (email) setError(validate(email));
                }}
                aria-invalid={error ? "true" : "false"}
                aria-describedby={error ? "newsletter-hint newsletter-error" : "newsletter-hint"}
                placeholder="you@example.com"
                className={`field-input ${error ? "is-invalid" : ""}`}
              />
              {error ? (
                <p id="newsletter-error" role="alert" className="flex items-start gap-1.5 text-xs text-danger mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              className="min-h-11 px-6 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark transition-colors rounded-[2px] shrink-0 self-start w-full sm:w-auto"
            >
              Subscribe
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
