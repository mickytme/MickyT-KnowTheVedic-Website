
import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mickyt – Know the Vedic",
    template: "%s | Mickyt – Know the Vedic",
  },
  description:
    "Explore ancient Indian knowledge, the Vedas, Upanishads, philosophy, cosmology and Vedic traditions.",
  metadataBase: new URL("https://mickyt-knowthevedic.com"),
  openGraph: {
    title: "Mickyt – Know the Vedic",
    description:
      "An Eternal Journey into Ancient Knowledge.",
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
      <body>{children}</body>
    </html>
  );
}