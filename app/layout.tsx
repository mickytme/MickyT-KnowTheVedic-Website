import type { Metadata } from "next";
import { Suspense } from "react";

import "../styles/globals.css";
import LocaleHtmlLang from "../components/LocaleHtmlLang";

// ==========================================
// WEBSITE METADATA
// ==========================================

export const metadata: Metadata = {
  metadataBase: new URL("https://mickyt-knowthevedic.com"),

  title: {
    default: "Micky T – Know the Vedic",
    template: "%s | Mickyt – Know the Vedic",
  },

  description:
    "Explore ancient Indian knowledge, the Vedas, Upanishads, philosophy, cosmology and Vedic traditions.",

  openGraph: {
    title: "Micky T – Know the Vedic",
    description: "An Eternal Journey into Ancient Knowledge.",
    type: "website",
    url: "https://mickyt-knowthevedic.com",
  },
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* =====================================
            DYNAMIC LANGUAGE DETECTION
        ===================================== */}

        <Suspense fallback={null}>
          <LocaleHtmlLang />
        </Suspense>

        {/* =====================================
            PAGE CONTENT
        ===================================== */}

        {children}
      </body>
    </html>
  );
}
