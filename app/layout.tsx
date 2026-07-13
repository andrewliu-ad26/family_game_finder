import type { Metadata } from "next";
import { headers } from "next/headers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getLocale } from "@/lib/server-locale";
import { ui } from "@/lib/i18n";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const description = ui[locale].heroText;
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: { default: "Family Game Finder", template: "%s | Family Game Finder" },
    description,
    openGraph: {
      type: "website",
      title: "Family Game Finder",
      description,
      images: [{ url: `${origin}/og.jpg`, width: 1734, height: 907, alt: "Family Game Finder — Less searching. More playing." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Family Game Finder",
      description,
      images: [`${origin}/og.jpg`],
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  return <html lang={locale === "zh" ? "zh-CN" : locale}><body><Header />{children}<Footer /></body></html>;
}
