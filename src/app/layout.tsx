import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { CatalogProvider } from "@/components/catalog/catalog-provider";
import { site } from "@/data/site";
import { getCatalog } from "@/lib/catalog";
import "./globals.css";

// Inter (variable, latin) is self-hosted so builds never depend on Google Fonts.
const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | PS controllers, games, kids pads & gadgets`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    locale: "en_NG",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const products = await getCatalog();
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <CatalogProvider products={products}>
          <AnnouncementBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CatalogProvider>
      </body>
    </html>
  );
}
