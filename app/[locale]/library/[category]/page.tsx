import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  getArticles,
  getCategory,
  isValidLocale,
  type Locale,
} from "@/lib/library";

// ==========================================
// PAGE PROPS
// ==========================================

type Props = {
  params: Promise<{
    locale: string;
    category: string;
  }>;
};

// ==========================================
// TRANSLATIONS
// ==========================================

const translations: Record<
  Locale,
  {
    eyebrow: string;
    articles: string;
    empty: string;
    read: string;
    back: string;
  }
> = {
  en: {
    eyebrow: "EXPLORE THE COLLECTION",
    articles: "Articles in this collection",
    empty: "No articles are available yet.",
    read: "Read Article",
    back: "Back to Knowledge Library",
  },

  th: {
    eyebrow: "สำรวจหมวดหมู่",
    articles: "บทความในหมวดหมู่นี้",
    empty: "ยังไม่มีบทความในหมวดหมู่นี้",
    read: "อ่านบทความ",
    back: "กลับสู่คลังความรู้",
  },
};

// ==========================================
// LOADING FALLBACK
// ==========================================

function CategoryLoading() {
  return (
    <main className="min-h-screen bg-[#f6efdf] text-[#24190f]">
      <section className="bg-[#21170f] text-[#f6efdf] py-24">
        <div className="site-container text-center">
          <div className="text-[#c6a568] text-4xl mb-6">ॐ</div>

          <div className="h-10 max-w-md mx-auto rounded bg-[#c6a568]/20 animate-pulse" />

          <div className="h-4 max-w-xs mx-auto mt-7 rounded bg-[#c6a568]/20 animate-pulse" />

          <div className="h-3 max-w-2xl mx-auto mt-8 rounded bg-[#c6a568]/20 animate-pulse" />
        </div>
      </section>

      <section className="site-container py-20">
        <div className="h-8 w-64 rounded bg-[#a47b3c]/20 animate-pulse mb-10" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="knowledge-card p-8">
              <div className="aspect-video bg-[#a47b3c]/10 animate-pulse mb-6" />

              <div className="h-6 w-3/4 bg-[#a47b3c]/20 animate-pulse" />

              <div className="h-3 w-full bg-[#a47b3c]/10 animate-pulse mt-6" />

              <div className="h-3 w-5/6 bg-[#a47b3c]/10 animate-pulse mt-3" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

// ==========================================
// CATEGORY CONTENT
// ==========================================

async function CategoryContent({ params }: Props) {
  // ==========================================
  // GET ROUTE PARAMETERS
  // ==========================================

  const { locale, category: categorySlug } = await params;

  // ==========================================
  // VALIDATE LOCALE
  // ==========================================

  if (!isValidLocale(locale)) {
    notFound();
  }

  const currentLocale: Locale = locale;

  // ==========================================
  // GET CATEGORY
  // ==========================================

  const category = getCategory(categorySlug, currentLocale);

  if (!category) {
    notFound();
  }

  // ==========================================
  // GET ARTICLES
  // ==========================================

  const articles = getArticles(categorySlug, currentLocale);

  // ==========================================
  // GET TRANSLATIONS
  // ==========================================

  const t = translations[currentLocale];

  // ==========================================
  // RENDER CATEGORY PAGE
  // ==========================================

  return (
    <main className="min-h-screen bg-[#f6efdf] text-[#24190f]">
      {/* ==========================================
          CATEGORY HERO
      ========================================== */}

      <section className="bg-[#21170f] text-[#f6efdf] py-24">
        <div className="site-container text-center">
          {/* EYEBROW */}

          <p className="text-[#c6a568] text-xs tracking-[.3em]">{t.eyebrow}</p>

          {/* CATEGORY TITLE */}

          <h1 className="text-5xl md:text-7xl font-serif mt-7">
            {category.title}
          </h1>

          {/* SANSKRIT */}

          <p className="text-[#c6a568] mt-4">{category.sanskrit}</p>

          {/* DESCRIPTION */}

          <p className="max-w-2xl mx-auto text-[#d4c3a1] leading-8 mt-7">
            {category.description}
          </p>

          {/* DECORATION */}

          <div className="text-[#c6a568] text-4xl mt-10">❈</div>
        </div>
      </section>

      {/* ==========================================
          ARTICLES COLLECTION
      ========================================== */}

      <section className="site-container py-20">
        {/* SECTION TITLE */}

        <h2 className="section-title mb-10">{t.articles}</h2>

        {/* ARTICLE GRID */}

        {articles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/${currentLocale}/library/${categorySlug}/${article.slug}`}
                className="knowledge-card p-8 no-underline text-[#24190f]"
              >
                {/* ARTICLE IMAGE */}

                {article.image && (
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full aspect-video object-cover mb-6"
                  />
                )}

                {/* ARTICLE TITLE */}

                <h3 className="text-2xl font-serif">{article.title}</h3>

                {/* DECORATIVE LINE */}

                <div className="gold-line w-16 my-5" />

                {/* ARTICLE DESCRIPTION */}

                <p className="text-[#82715c] text-sm leading-7">
                  {article.description}
                </p>

                {/* READ ARTICLE */}

                <div className="mt-7 text-[#a47b3c] text-sm">{t.read} →</div>
              </Link>
            ))}
          </div>
        ) : (
          /* EMPTY STATE */

          <p className="text-[#82715c]">{t.empty}</p>
        )}

        {/* BACK TO LIBRARY */}

        <div className="mt-14 text-center">
          <Link
            href={`/${currentLocale}/library`}
            className="vedic-button inline-block"
          >
            ← {t.back}
          </Link>
        </div>
      </section>
    </main>
  );
}

// ==========================================
// CATEGORY PAGE
// ==========================================

export default function CategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<CategoryLoading />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}
