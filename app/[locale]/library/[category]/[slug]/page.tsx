
import type { Metadata } from "next";
import type { ComponentProps } from "react";

import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import ArticleShare from "@/components/ArticleShare";

import {
  getAllArticles,
  getArticle,
  getCategory,
  isValidLocale,
} from "@/lib/library";

// ==========================================
// TYPES
// ==========================================

type Props = {
  params: Promise<{
    locale: string;
    category: string;
    slug: string;
  }>;
};

// ==========================================
// STATIC PARAMETERS
// ==========================================

export function generateStaticParams() {
  return ["en", "th"].flatMap((locale) =>
    getAllArticles(locale as "en" | "th").map(
      (article) => ({
        locale,
        category: article.category,
        slug: article.slug,
      })
    )
  );
}

// ==========================================
// METADATA
// ==========================================

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const {
    locale,
    category: categorySlug,
    slug,
  } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const article = getArticle(
    categorySlug,
    slug,
    locale
  );

  if (!article) {
    return {};
  }

  return {
    title: article.title,
    description: article.description,
  };
}

// ==========================================
// MDX COMPONENTS
// ==========================================

const components = {
  h1: (props: ComponentProps<"h1">) => (
    <h1 {...props} />
  ),

  h2: (props: ComponentProps<"h2">) => (
    <h2 {...props} />
  ),

  h3: (props: ComponentProps<"h3">) => (
    <h3 {...props} />
  ),

  h4: (props: ComponentProps<"h4">) => (
    <h4 {...props} />
  ),

  p: (props: ComponentProps<"p">) => (
    <p {...props} />
  ),

  blockquote: (
    props: ComponentProps<"blockquote">
  ) => <blockquote {...props} />,

  ul: (props: ComponentProps<"ul">) => (
    <ul {...props} />
  ),

  ol: (props: ComponentProps<"ol">) => (
    <ol {...props} />
  ),

  img: ({
    src,
    alt,
  }: ComponentProps<"img">) => {
    if (
      typeof src !== "string" ||
      !src.trim()
    ) {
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

// ==========================================
// ARTICLE PAGE
// ==========================================

export default async function ArticlePage({
  params,
}: Props) {
  const {
    locale,
    category: categorySlug,
    slug,
  } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const article = getArticle(
    categorySlug,
    slug,
    locale
  );

  const category = getCategory(
    categorySlug,
    locale
  );

  if (!article || !category) {
    notFound();
  }

  // ========================================
  // TRANSLATIONS
  // ========================================

  const labels = {
    en: {
      library: "Knowledge Library",
      references: "Textual References",
      referenceDescription:
        "Sources and further reading for this article.",
      referenceEmpty:
        "References are being prepared.",
      source: "Source",
      back: "Return to collection",
    },

    th: {
      library: "คลังความรู้",
      references: "เอกสารอ้างอิง",
      referenceDescription:
        "แหล่งข้อมูลและเอกสารเพิ่มเติมสำหรับบทความนี้",
      referenceEmpty:
        "กำลังจัดเตรียมเอกสารอ้างอิง",
      source: "แหล่งที่มา",
      back: "กลับสู่หมวดหมู่",
    },
  };

  const t = labels[locale];

  // ========================================
  // RENDER
  // ========================================

  return (
    <main className="manuscript-shell">

      {/* ==================================
          BREADCRUMB
      ================================== */}

      <div className="manuscript-breadcrumb">

        <Link href={`/${locale}/library`}>
          {t.library}
        </Link>

        <span>✦</span>

        <Link
          href={`/${locale}/library/${categorySlug}`}
        >
          {category.title}
        </Link>

      </div>

      {/* ==================================
          ARTICLE TOOLBAR
      ================================== */}

      <div className="manuscript-toolbar">

        <ArticleShare
          title={article.title}
          description={article.description}
          locale={locale}
        />

      </div>

      {/* ==================================
          ANCIENT MANUSCRIPT
      ================================== */}

      <article className="manuscript-page">

        <div className="manuscript-inner">

          {/* DECORATIVE TOP */}

          <div className="manuscript-top-bottom-ornament">
            &nbsp; ॐ &nbsp;
          </div>

          {/* ==================================
              ARTICLE HEADER
          ================================== */}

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

          </header>

          {/* ==================================
              ARTICLE CONTENT
          ================================== */}

          <div className="article-prose">

            <MDXRemote
              source={article.content}
              components={components}
            />

          </div>

          {/* ==================================
              TEXTUAL REFERENCES
          ================================== */}

          <section className="manuscript-references">

            <div className="manuscript-section-ornament">
              ❧ ✦ ❧
            </div>

            <h2>
              {t.references}
            </h2>

            <p className="references-description">
              {t.referenceDescription}
            </p>

            {article.references.length > 0 ? (
              <ol>
                {article.references.map(
                  (reference) => (
                    <li key={reference}>
                      {reference}
                    </li>
                  )
                )}
              </ol>
            ) : (
              <p>
                {t.referenceEmpty}
              </p>
            )}

          </section>

          {/* ==================================
              FOOTER
          ================================== */}

          <footer className="manuscript-footer">

            <span>
              {t.source}: {article.sourceType}
            </span>

            <Link href={`/${locale}/library`}>
              ← {t.back}
            </Link>

          </footer>

          {/* DECORATIVE BOTTOM */}

          <div className="manuscript-top-bottom-ornament">
            &nbsp; ॐ &nbsp;
          </div>

        </div>

      </article>

    </main>
  );
}