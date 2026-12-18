import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_IDENTITY } from "@/data/project";

export const metadata: Metadata = {
  title: {
    default: SITE_IDENTITY.fullTitle,
    template: `%s | ${SITE_IDENTITY.shortTitle}`,
  },
  description: SITE_IDENTITY.metaDescription,
  openGraph: {
    title: SITE_IDENTITY.fullTitle,
    description: SITE_IDENTITY.metaDescription,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-[#101010] text-[#f2f2f2] antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[6px] focus:bg-[#00d992] focus:px-4 focus:py-2 focus:text-[14px] focus:font-semibold focus:text-[#101010]"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
