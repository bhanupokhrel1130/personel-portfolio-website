import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { site } from "@/data/site";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://digitalbhanu.com"),
  title: {
    default: `${site.brand} | AI Marketing Expert & Consultant`,
    template: `%s | ${site.brand}`,
  },
  description:
    "Premium AI marketing strategy, SEO, paid ads, content marketing, social media marketing, and business automation consulting by Digital Bhanu.",
  keywords: [
    "Digital Bhanu",
    "AI Marketing Expert",
    "Bhanu Bhakta Pokhrel",
    "AI marketing consultant",
    "SEO Nepal",
    "marketing automation",
  ],
  openGraph: {
    title: `${site.brand} | AI Marketing Expert & Consultant`,
    description:
      "Modern AI marketing consulting for strategy, social media, SEO, paid ads, content, and automation.",
    type: "website",
    images: ["/images/digital-bhanu-hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
