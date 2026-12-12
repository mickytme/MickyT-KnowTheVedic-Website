import type { Metadata } from "next";
import "../styles/globals.css";
import LocaleHtmlLang from "../components/LocaleHtmlLang";

export const metadata: Metadata = {
  metadataBase: new URL("https://mickyt-knowthevedic.com"),
  title: {
    default: "Mickyt – Know the Vedic",
    template: "%s | Mickyt – Know the Vedic",
  },
  description:
    "Explore ancient Indian knowledge, the Vedas, Upanishads, philosophy, cosmology and Vedic traditions.",
  openGraph: {
    title: "Mickyt – Know the Vedic",
    description: "An Eternal Journey into Ancient Knowledge.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LocaleHtmlLang />
        {children}
      </body>
    </html>
  );
}