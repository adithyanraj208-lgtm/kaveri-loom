"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SITE } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/format";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address (you@example.com).";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please enter at least 10 characters so we can help you.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <header className="max-w-2xl mb-12">
        <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-2">
          Get in Touch
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-maroon leading-tight">
          Contact &amp; Boutique
        </h1>
        <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
          Have a question about sizing, custom tailoring, or immediate dispatch stock? Reach out to our studio team directly or visit us in person.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Boutique info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-cream/70 boutique-card-border rounded-[4px] p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl text-maroon">{SITE.store.name}</h2>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-maroon shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-charcoal">Address</p>
                  <p className="text-muted leading-relaxed">
                    {SITE.store.addressLine1}
                    <br />
                    {SITE.store.addressLine2}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-maroon shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-charcoal">Phone</p>
                  <a href={`tel:${SITE.store.phone.replace(/\s/g, "")}`} className="text-maroon hover:underline">
                    {SITE.store.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-maroon shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-charcoal">Email</p>
                  <a href={`mailto:${SITE.email}`} className="text-maroon hover:underline break-all">
                    {SITE.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-maroon shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-charcoal">Opening Hours</p>
                  <p className="text-muted">{SITE.store.hours}</p>
                </div>
              </li>
            </ul>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl(`Hello ${SITE.brandName}, I have a styling or sizing enquiry.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 bg-[#1d503c] text-ivory text-xs uppercase tracking-[0.12em] rounded-[2px] hover:bg-[#153e2e]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href={SITE.store.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 border border-maroon text-maroon text-xs uppercase tracking-[0.12em] rounded-[2px] hover:bg-maroon/5"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 border border-gold-border text-charcoal text-xs uppercase tracking-[0.12em] rounded-[2px] hover:border-maroon"
              >
                <Instagram className="w-4 h-4 text-maroon" aria-hidden="true" />
                {SITE.instagramHandle}
              </a>
            </div>
            <p className="text-xs text-muted italic">{SITE.store.note}</p>
          </div>
        </div>

        {/* Contact form (demo only) */}
        <div className="lg:col-span-7">
          <div className="bg-[#fffdfa] boutique-card-border rounded-[4px] p-6 sm:p-8">
            <h2 className="font-serif text-2xl sm:text-3xl text-maroon mb-2">
              Send an Enquiry
            </h2>
            <p className="text-sm text-muted mb-6">
              Demo contact form — no messages are stored or transmitted. For urgent orders, use WhatsApp above.
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-3 p-5 bg-[#f4faf7] border border-success/40 rounded-[3px] text-success text-sm"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium">Thank you for your note!</p>
                  <p className="mt-1 text-xs text-success/90">
                    This is a demo form preview. Update /data/site.ts with your WhatsApp and email details before launch.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs uppercase tracking-[0.1em] font-medium text-charcoal mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={errors.name ? "true" : "false"}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={`field-input ${errors.name ? "is-invalid" : ""}`}
                  />
                  {errors.name ? (
                    <p id="contact-name-error" role="alert" className="flex items-center gap-1.5 text-xs text-danger mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs uppercase tracking-[0.1em] font-medium text-charcoal mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={`field-input ${errors.email ? "is-invalid" : ""}`}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" role="alert" className="flex items-center gap-1.5 text-xs text-danger mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs uppercase tracking-[0.1em] font-medium text-charcoal mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    placeholder="Ask about fabric drape, custom sizing, or store appointments..."
                    className={`field-input resize-y ${errors.message ? "is-invalid" : ""}`}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" role="alert" className="flex items-center gap-1.5 text-xs text-danger mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-12 px-8 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark rounded-[2px]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
