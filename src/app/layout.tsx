import type { Metadata } from "next";
import { Lora, Source_Sans_3 } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { baseOpenGraph, ogImage, site } from "@/lib/site";
import "./globals.css";

const lora = Lora({ variable: "--font-lora", subsets: ["latin"] });
const sourceSans = Source_Sans_3({ variable: "--font-source-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  // Lets every page use relative URLs for canonical, Open Graph, etc.
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.subtitle}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author }],
  keywords: ["children's sermons", "children's messages", "object lessons", "Sunday school", "Bible lessons for kids"],
  // No canonical here: it would be inherited by every page that doesn't set one.
  openGraph: { ...baseOpenGraph, type: "website" },
  twitter: { card: "summary_large_image", images: [ogImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lora.variable} ${sourceSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10 sm:py-14 print:max-w-none print:p-0">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
