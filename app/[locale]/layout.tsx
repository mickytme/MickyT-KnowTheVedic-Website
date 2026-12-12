import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

const languages = {
  en: {
    title: "Mickyt – Know the Vedic",
    description:
      "Explore ancient Indian knowledge, the Vedas, Upanishads, philosophy, cosmology and Vedic traditions.",
  },
  th: {
    title: "Mickyt – Know the Vedic",
    description:
      "สำรวจองค์ความรู้โบราณของอินเดีย พระเวท อุปนิษัท ปรัชญา จักรวาลวิทยา และประเพณีเวท",
  },
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;

  if (locale !== "en" && locale !== "th") {
    return {};
  }

  return {
    title: languages[locale].title,
    description: languages[locale].description,
    alternates: {
      languages: {
        en: "/en",
        th: "/th",
      },
    },
  };
}

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "th" }];
}

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "th") {
    notFound();
  }

  return children;
}