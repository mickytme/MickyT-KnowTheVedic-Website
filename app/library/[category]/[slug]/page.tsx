
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  categories,
  getAllArticles,
  getArticle,
  getCategory,
} from "@/lib/library";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({
    category: article.category,
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const article = getArticle(category, slug);

  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
  };
}

const components = {
  h1: (props: React.ComponentProps<"h1">) => (
    <h1 {...props} />
  ),
  h2: (props: React.ComponentProps<"h2">) => (
    <h2 {...props} />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3 {...props} />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p {...props} />
  ),
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol {...props} />
  ),
};

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;

  const article = getArticle(categorySlug, slug);
  const category = getCategory(categorySlug);

  if (!article || !category) notFound();

  return (
    <main className="manuscript-shell">

      {/* BREADCRUMB */}
      <div className="max-w-[1040px] mx-auto mb-7 text-sm">
        <Link href="/library" className="text-[#946b2f]">
          Knowledge Library
        </Link>

        <span className="mx-2 text-[#89775e]">/</span>

        <Link
          href={`/library/${categorySlug}`}
          className="text-[#946b2f]"
        >
          {category.title}
        </Link>
      </div>

      {/* MANUSCRIPT */}
      <article className="manuscript-page">

        {/* ARTICLE HEADING */}
        <header className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs tracking-[.25em] text-[#a47b3c]">
            {category.sanskrit}
          </p>

          <p className="text-sm text-[#89775e] mt-5">
            {category.title}
          </p>

          <h1 className="font-serif text-5xl md:text-7xl text-[#493020] mt-5 leading-tight">
            {article.title}
          </h1>

          <div className="gold-line w-28 mx-auto my-7" />

          <p className="text-[#66533d] leading-8">
            {article.description}
          </p>

          <div className="text-xs text-[#89775e] mt-7">
            {article.author} · {article.readingTime} read
          </div>
        </header>

        {/* ARTICLE BODY */}
        <div className="max-w-[720px] mx-auto article-prose">
          <MDXRemote
            source={article.content}
            components={components}
          />
        </div>

        {/* ARTICLE REFERENCES */}
        <section className="max-w-[720px] mx-auto mt-16 pt-8 border-t border-[#cdb78d]">
          <h2 className="font-serif text-3xl text-[#493020]">
            Textual References
          </h2>

          <p className="text-sm text-[#89775e] mt-3 mb-5">
            Sources and further reading for this article.
          </p>

          {article.references.length > 0 ? (
            <ol className="list-decimal pl-6 space-y-3 text-sm text-[#66533d]">
              {article.references.map((reference) => (
                <li key={reference}>{reference}</li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-[#89775e]">
              References are being prepared.
            </p>
          )}
        </section>

        {/* ARTICLE FOOTER */}
        <div className="max-w-[720px] mx-auto mt-14 pt-7 border-t border-[#cdb78d] flex justify-between flex-wrap gap-4 text-sm">
          <span className="text-[#89775e]">
            Source: {article.sourceType}
          </span>

          <Link
            href={`/library/${categorySlug}`}
            className="text-[#946b2f]"
          >
            ← Return to collection
          </Link>
        </div>

      </article>
    </main>
  );
}