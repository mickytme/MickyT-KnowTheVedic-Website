
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  categories,
  getCategory,
  getArticles,
} from "@/lib/library";

export function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) notFound();

  const articles = getArticles(slug);

  return (
    <main className="min-h-screen bg-[#f6efdf]">
      <section className="bg-[#21170f] text-[#f6efdf] py-20">
        <div className="site-container">
          <Link
            href="/library"
            className="text-[#c6a568] text-sm"
          >
            ← Knowledge Library
          </Link>

          <p className="text-[#c6a568] mt-12 tracking-widest text-sm">
            COLLECTION {category.number}
          </p>

          <p className="text-[#c6a568] text-xl mt-4">
            {category.sanskrit}
          </p>

          <h1 className="text-6xl md:text-7xl mt-3">
            {category.title}
          </h1>

          <p className="max-w-2xl text-[#d4c3a1] leading-8 mt-6">
            {category.description}
          </p>
        </div>
      </section>

      <section className="site-container py-20">
        <p className="text-[#a47b3c] text-xs tracking-widest">
          THE COLLECTION
        </p>

        <h2 className="section-title mt-4 mb-10">
          Explore the Articles
        </h2>

        {articles.length === 0 ? (
          <div className="border border-[#dfcfad] p-12 text-center">
            <div className="text-4xl text-[#a47b3c]">ॐ</div>
            <h3 className="text-3xl mt-5">
              Knowledge is being prepared
            </h3>
            <p className="text-[#82715c] mt-4">
              New educational articles will be added to
              this collection.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/library/${slug}/${article.slug}`}
                className="knowledge-card p-8 no-underline text-[#24190f]"
              >
                <p className="text-[#a47b3c] text-xs">
                  {article.readingTime} read
                </p>

                <h3 className="text-3xl mt-4">
                  {article.title}
                </h3>

                <p className="text-[#82715c] text-sm leading-7 mt-4">
                  {article.description}
                </p>

                <div className="text-[#a47b3c] text-sm mt-7">
                  Read article →
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}