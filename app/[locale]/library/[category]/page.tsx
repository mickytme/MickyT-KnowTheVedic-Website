
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getArticles,
  getCategory,
  isValidLocale,
} from "@/lib/library";

type Props = {
  params: Promise<{
    locale: string;
    category: string;
  }>;
};

export default async function CategoryPage({
  params,
}: Props) {
  const { locale, category: categorySlug } =
    await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const category = getCategory(
    categorySlug,
    locale
  );

  if (!category) {
    notFound();
  }

  const articles = getArticles(
    categorySlug,
    locale
  );

  const t = {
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
  }[locale];

  return (
    <main className="min-h-screen bg-[#f6efdf] text-[#24190f]">

      <section className="bg-[#21170f] text-[#f6efdf] py-24">
        <div className="site-container text-center">

          <p className="text-[#c6a568] text-xs tracking-[.3em]">
            {t.eyebrow}
          </p>

          <h1 className="text-5xl md:text-7xl font-serif mt-7">
            {category.title}
          </h1>

          <p className="text-[#c6a568] mt-4">
            {category.sanskrit}
          </p>

          <p className="max-w-2xl mx-auto text-[#d4c3a1] leading-8 mt-7">
            {category.description}
          </p>

          <div className="text-[#c6a568] text-4xl mt-10">
            ❈
          </div>

        </div>
      </section>

      <section className="site-container py-20">

        <h2 className="section-title mb-10">
          {t.articles}
        </h2>

        {articles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/${locale}/library/${categorySlug}/${article.slug}`}
                className="knowledge-card p-8 no-underline text-[#24190f]"
              >

                {article.image && (
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full aspect-video object-cover mb-6"
                  />
                )}

                <h3 className="text-2xl font-serif">
                  {article.title}
                </h3>

                <div className="gold-line w-16 my-5" />

                <p className="text-[#82715c] text-sm leading-7">
                  {article.description}
                </p>

                <div className="mt-7 text-[#a47b3c] text-sm">
                  {t.read} →
                </div>

              </Link>
            ))}

          </div>
        ) : (
          <p className="text-[#82715c]">
            {t.empty}
          </p>
        )}

        <div className="mt-14 text-center">
          <Link
            href={`/${locale}/library`}
            className="vedic-button inline-block"
          >
            ← {t.back}
          </Link>
        </div>

      </section>
    </main>
  );
}