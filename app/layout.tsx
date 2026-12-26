import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { SITE } from "@/data/site";
import { StoreProvider } from "@/lib/store";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.brandName} — ${SITE.tagline}`,
    template: `%s | ${SITE.brandName}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${SITE.brandName} — South Indian Women's Boutique`,
    description: SITE.description,
    type: "website",
    locale: "en_IN",
    siteName: SITE.brandName,
    images: [
      {
        url: "/products/hero-maroon-saree.webp",
        width: 900,
        height: 1200,
        alt: `${SITE.brandName} signature maroon silk saree`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brandName} — ${SITE.tagline}`,
    description: SITE.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="font-sans bg-ivory text-charcoal antialiased flex flex-col min-h-dvh">
        <a href="#main-content" className="visually-hidden skip-link">
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <StoreProvider>
            <AnnouncementBar />
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <Footer />
            <CartDrawer />
            <SearchModal />
          </StoreProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
