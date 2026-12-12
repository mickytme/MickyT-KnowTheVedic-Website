
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getCategories,
  getArticles,
  isValidLocale,
} from "@/lib/library";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

const translations = {
  en: {
    eyebrow: "THE COLLECTION OF ANCIENT KNOWLEDGE",
    title: "Knowledge Library",
    description:
      "Explore the scriptures, philosophies, literature and knowledge systems of ancient India through an organized educational encyclopedia.",
    collections: "EXPLORE THE COLLECTIONS",
    collectionTitle: "The Knowledge Collections",
    collectionsCount: "collections",
    articles: "articles",
    read: "Read Article",
    empty: "Articles are being prepared.",
    back: "Return Home",
  },
  th: {
    eyebrow: "คลังองค์ความรู้แห่งอินเดียโบราณ",
    title: "คลังความรู้",
    description:
      "สำรวจคัมภีร์ ปรัชญา วรรณกรรม และระบบองค์ความรู้ของอินเดียโบราณผ่านสารานุกรมเพื่อการศึกษา",
    collections: "สำรวจหมวดหมู่",
    collectionTitle: "หมวดหมู่องค์ความรู้",
    collectionsCount: "หมวดหมู่",
    articles: "บทความ",
    read: "อ่านบทความ",
    empty: "กำลังเตรียมบทความ",
    back: "กลับสู่หน้าหลัก",
  },
};

export default async function LibraryPage({
  params,
}: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = translations[locale];
  const categories = getCategories(locale);

  return (
    <main className="min-h-screen bg-[#f6efdf] text-[#24190f]">

      {/* HERO */}
      <section className="bg-[#21170f] text-[#f6efdf] py-24">
        <div className="site-container text-center">

          <p className="text-[#c6a568] tracking-[.3em] text-xs">
            {t.eyebrow}
          </p>

          <h1 className="text-5xl md:text-8xl mt-7 font-serif">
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

      {/* COLLECTIONS */}
      <section className="site-container py-20">

        <div className="flex justify-between items-end mb-12">

          <div>
            <p className="text-[#a47b3c] text-xs tracking-widest">
              {t.collections}
            </p>

            <h2 className="section-title mt-4">
              {t.collectionTitle}
            </h2>
          </div>

          <p className="text-sm text-[#82715c] hidden md:block">
            {categories.length} {t.collectionsCount}
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {categories.map((category) => {
            const articles = getArticles(
              category.slug,
              locale
            );

            return (
              <div
                key={category.slug}
                id={category.slug}
                className="knowledge-card p-8 text-[#24190f]"
              >

                <p className="text-[#a47b3c] text-xs tracking-widest">
                  COLLECTION {category.number}
                </p>

                <h3 className="text-3xl font-serif mt-4">
                  {category.title}
                </h3>

                <p className="text-[#a47b3c] mt-2">
                  {category.sanskrit}
                </p>

                <div className="gold-line w-16 my-5" />

                <p className="text-[#82715c] text-sm leading-7">
                  {category.description}
                </p>

                <div className="mt-7 flex justify-between items-center text-sm">
                  <span className="text-[#a47b3c]">
                    {articles.length} {t.articles}
                  </span>
                </div>

                {/* ARTICLE LIST */}
                {articles.length > 0 ? (
                  <div className="mt-6 border-t border-[#a47b3c]/30 pt-5 space-y-4">

                    {articles.map((article) => (
                      <Link
                        key={article.slug}
                        href={`/${locale}/library/${category.slug}/${article.slug}`}
                        className="group block no-underline"
                      >

                        <div className="flex justify-between items-center gap-3">

                          <span className="text-[#493020] group-hover:text-[#a47b3c] transition-colors font-medium">
                            {article.title}
                          </span>

                          <span className="text-[#a47b3c]">
                            →
                          </span>

                        </div>

                        {article.description && (
                          <p className="text-[#82715c] text-xs leading-6 mt-2">
                            {article.description}
                          </p>
                        )}

                        <span className="text-[#a47b3c] text-xs mt-2 inline-block">
                          {t.read}
                        </span>

                      </Link>
                    ))}

                  </div>
                ) : (
                  <p className="mt-6 pt-5 border-t border-[#a47b3c]/30 text-sm text-[#82715c]">
                    {t.empty}
                  </p>
                )}

              </div>
            );
          })}

        </div>

        <div className="text-center mt-16">
          <Link
            href={`/${locale}`}
            className="vedic-button inline-block"
          >
            ← {t.back}
          </Link>
        </div>

      </section>
    </main>
  );
}