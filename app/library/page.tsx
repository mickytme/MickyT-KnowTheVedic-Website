
import Link from "next/link";
import { categories, getArticles } from "@/lib/library";

export const metadata = {
  title: "Knowledge Library",
  description:
    "Explore the Vedas, Upanishads, philosophy, ancient Indian literature and knowledge traditions.",
};

export default function LibraryPage() {
  return (
    <main className="min-h-screen bg-[#f6efdf]">
      <section className="bg-[#21170f] text-[#f6efdf] py-24">
        <div className="site-container text-center">
          <p className="text-[#c6a568] tracking-[.3em] text-xs">
            THE COLLECTION OF ANCIENT KNOWLEDGE
          </p>

          <h1 className="text-6xl md:text-8xl mt-7">
            Knowledge Library
          </h1>

          <p className="max-w-2xl mx-auto text-[#d4c3a1] leading-8 mt-7">
            Explore the scriptures, philosophies, literature
            and knowledge systems of ancient India through
            an organized educational encyclopedia.
          </p>

          <div className="text-[#c6a568] text-4xl mt-10">
            ❈
          </div>
        </div>
      </section>

      <section className="site-container py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-[#a47b3c] text-xs tracking-widest">
              EXPLORE THE COLLECTIONS
            </p>
            <h2 className="section-title mt-4">
              The Knowledge Collections
            </h2>
          </div>
          <p className="text-sm text-[#82715c] hidden md:block">
            {categories.length} collections
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const articles = getArticles(category.slug);

            return (
              <Link
                key={category.slug}
                href={`/library/${category.slug}`}
                className="knowledge-card p-8 no-underline text-[#24190f]"
              >
                <div className="flex justify-between">
                  <span className="text-xs text-[#a47b3c] tracking-widest">
                    COLLECTION {category.number}
                  </span>
                  <span className="text-[#a47b3c]">✧</span>
                </div>

                <p className="text-[#a47b3c] mt-9">
                  {category.sanskrit}
                </p>

                <h3 className="text-3xl mt-2">
                  {category.title}
                </h3>

                <div className="gold-line w-16 my-5" />

                <p className="text-[#82715c] text-sm leading-7">
                  {category.description}
                </p>

                <div className="mt-7 flex justify-between items-center text-sm">
                  <span className="text-[#a47b3c]">
                    {articles.length} articles
                  </span>
                  <span className="text-[#493020]">
                    Explore →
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