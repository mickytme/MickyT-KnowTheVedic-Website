
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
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

  // MARKDOWN IMAGE RENDERER
  img: ({
    src,
    alt,
  }: React.ComponentProps<"img">) => {
    if (typeof src !== "string" || !src.trim()) {
      return null;
    }

    return (
      <figure className="article-figure">
        <img
          src={src}
          alt={alt || ""}
          loading="lazy"
          decoding="async"
          className="article-image"
        />

        {alt && (
          <figcaption className="article-image-caption">
            {alt}
          </figcaption>
        )}
      </figure>
    );
  },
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
      <div className="manuscript-breadcrumb">
        <Link href="/library">
          Knowledge Library
        </Link>

        <span>✦</span>

        <Link href={`/library/${categorySlug}`}>
          {category.title}
        </Link>
      </div>

      {/* ANCIENT MANUSCRIPT */}
      <article className="manuscript-page">

        <div className="manuscript-inner">

          {/* DECORATIVE TOP */}
          <div className="manuscript-ornament">
            <span>❧</span>
            <span>✦</span>
            <span>❧</span>
          </div>

          {/* ARTICLE HEADER */}
          <header className="manuscript-header">

            <p className="manuscript-sanskrit">
              {category.sanskrit}
            </p>

            <p className="manuscript-collection">
              {category.title}
            </p>

            <h1>
              {article.title}
            </h1>

            <div className="manuscript-divider">
              <span>✦</span>
            </div>

            <p className="manuscript-description">
              {article.description}
            </p>

            <div className="manuscript-meta">
              <span>{article.author}</span>
              <span>❧</span>
              <span>{article.readingTime} read</span>
            </div>

          </header>

          {/* ARTICLE CONTENT */}
          <div className="article-prose">
            <MDXRemote
              source={article.content}
              components={components}
            />
          </div>

          {/* TEXTUAL REFERENCES */}
          <section className="manuscript-references">

            <div className="manuscript-section-ornament">
              ❧ ✦ ❧
            </div>

            <h2>
              Textual References
            </h2>

            <p className="references-description">
              Sources and further reading for this article.
            </p>

            {article.references.length > 0 ? (
              <ol>
                {article.references.map((reference) => (
                  <li key={reference}>
                    {reference}
                  </li>
                ))}
              </ol>
            ) : (
              <p>
                References are being prepared.
              </p>
            )}

          </section>

          {/* FOOTER */}
          <footer className="manuscript-footer">

            <span>
              Source: {article.sourceType}
            </span>

            <Link href={`/library/${categorySlug}`}>
              ← Return to collection
            </Link>

          </footer>

          {/* DECORATIVE BOTTOM */}
          <div className="manuscript-bottom-ornament">
            ❧ &nbsp; ॐ &nbsp; ❧
          </div>

        </div>

      </article>

    </main>
  );
}