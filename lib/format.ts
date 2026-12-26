import { SITE } from "@/data/site";

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDiscountPercent(price: number, oldPrice: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function buildWhatsAppUrl(message: string): string {
  const digits = SITE.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(params: {
  name: string;
  size: string;
  quantity: number;
  price: number;
  slug: string;
}): string {
  const lineTotal = params.price * params.quantity;
  return [
    `Hello ${SITE.brandName},`,
    ``,
    `I would like to order:`,
    `• Product: ${params.name}`,
    `• Size: ${params.size}`,
    `• Quantity: ${params.quantity}`,
    `• Unit Price: ${formatINR(params.price)}`,
    `• Total: ${formatINR(lineTotal)}`,
    `• Link: ${SITE.domain}/products/${params.slug}`,
    ``,
    `Please confirm availability and delivery timeline.`,
  ].join("\n");
}
