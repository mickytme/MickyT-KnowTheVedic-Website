
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getCategories,
  getArticles,
  isValidLocale,
  type Locale,
} from "@/lib/library";

// ==========================================
// METADATA
// ==========================================

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {
      title: "Knowledge Library",
    };
  }

  const metadata = {
    en: {
      title: "Knowledge Library | Mickyt",
      description:
        "Explore the Vedas, Upanishads, philosophy, ancient Indian literature and knowledge traditions.",
    },
    th: {
      title: "คลังความรู้ | Mickyt",
      description:
        "สำรวจพระเวท อุปนิษัท ปรัชญา วรรณกรรมอินเดียโบราณ และระบบองค์ความรู้ดั้งเดิม",
    },
  };

  return metadata[locale];
}

// ==========================================
// LIBRARY TRANSLATIONS
// ==========================================

const translations = {
  en: {
    eyebrow: "THE COLLECTION OF ANCIENT KNOWLEDGE",
    title: "Knowledge Library",
    description:
      "Explore the scriptures, philosophies, literature and knowledge systems of ancient India through an organized educational encyclopedia.",
    sectionEyebrow: "EXPLORE THE COLLECTIONS",
    sectionTitle: "The Knowledge Collections",
    collection: "collections",
    articles: "articles",
    explore: "Explore →",
  },

  th: {
    eyebrow: "แหล่งรวบรวมองค์ความรู้โบราณ",
    title: "คลังความรู้",
    description:
      "สำรวจคัมภีร์ ปรัชญา วรรณกรรม และระบบองค์ความรู้ของอินเดียโบราณ ผ่านสารานุกรมเพื่อการเรียนรู้ที่จัดหมวดหมู่อย่างเป็นระบบ",
    sectionEyebrow: "สำรวจหมวดหมู่ความรู้",
    sectionTitle: "หมวดหมู่องค์ความรู้",
    collection: "หมวดหมู่",
    articles: "บทความ",
    explore: "สำรวจ →",
  },
};

// ==========================================
// LIBRARY PAGE
// ==========================================

export default async function LibraryPage({ params }: Props) {
  const { locale } = await params;

  // Validate language
  if (!isValidLocale(locale)) {
    notFound();
  }

  const currentLocale: Locale = locale;

  // Get localized content
  const t = translations[currentLocale];

  // Get categories in the selected language
  const categories = getCategories(currentLocale);

  return (
    <main className="min-h-screen bg-[#f6efdf]">

      {/* =====================================
          HERO
      ===================================== */}

      <section className="bg-[#21170f] text-[#f6efdf] py-24">

        <div className="site-container text-center">

          <p className="text-[#c6a568] tracking-[.3em] text-xs">
            {t.eyebrow}
          </p>

          <h1 className="text-6xl md:text-8xl mt-7">
            {t.title}
          </h1>

          <p className="max-w-2xl mx-auto text-[#d4c3a1] leading-8 mt-7">
            {t.description}
          </p>

          <div className="text-[#c6a568] text-4xl mt-10">
            ❈
          </div>

        </div>

      </section>

      {/* =====================================
          KNOWLEDGE COLLECTIONS
      ===================================== */}

      <section className="site-container py-20">

        {/* SECTION HEADING */}

        <div className="flex justify-between items-end mb-12">

          <div>

            <p className="text-[#a47b3c] text-xs tracking-widest">
              {t.sectionEyebrow}
            </p>

            <h2 className="section-title mt-4">
              {t.sectionTitle}
            </h2>

          </div>

          <p className="text-sm text-[#82715c] hidden md:block">
            {categories.length} {t.collection}
          </p>

        </div>

        {/* CATEGORY GRID */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {categories.map((category) => {

            // Get articles for the current language
            const articles = getArticles(
              category.slug,
              currentLocale
            );

            return (

              <Link
                key={category.slug}
                href={`/${currentLocale}/library/${category.slug}`}
                className="knowledge-card p-8 no-underline text-[#24190f]"
              >

                {/* CATEGORY NUMBER */}

                <div className="text-xs tracking-widest text-[#a47b3c]">
                  {category.number}
                </div>

                {/* CATEGORY TITLE */}

                <h3 className="text-3xl mt-5">
                  {category.title}
                </h3>

                {/* SANSKRIT */}

                <p className="text-[#a47b3c] mt-2">
                  {category.sanskrit}
                </p>

                {/* DECORATIVE LINE */}

                <div className="gold-line w-16 my-5" />

                {/* DESCRIPTION */}

                <p className="text-[#82715c] text-sm leading-7">
                  {category.description}
                </p>

                {/* ARTICLE COUNT */}

                <div className="mt-7 flex justify-between items-center text-sm">

                  <span className="text-[#a47b3c]">
                    {articles.length} {t.articles}
                  </span>

                  <span className="text-[#493020]">
                    {t.explore}
                  </span>

                </div>

              </Link>

            );

          })}

        </div>

      </section>

    </main>
  );
}