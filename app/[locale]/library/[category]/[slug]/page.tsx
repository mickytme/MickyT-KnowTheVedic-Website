
import type { Metadata } from "next";
import type { ComponentProps } from "react";

import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import ArticleShare from "@/components/ArticleShare";
import ArticleSectionMap from "@/components/ArticleSectionMap";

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

type ArticleSection = {
  title: string;
  id: string;
};

// ==========================================
// SECTION UTILITIES
// ==========================================

function createSlug(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .trim()
    .replace(/[`*_~]/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

// ==========================================
// EXTRACT ARTICLE SECTIONS
// ==========================================

function extractSections(content: string): ArticleSection[] {
  const lines = content.split(/\r?\n/);
  const sections: ArticleSection[] = [];

  let insideCodeBlock = false;
  let codeFence = "";
  let codeFenceLength = 0;

  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);

    if (fenceMatch) {
      const fence = fenceMatch[1];
      const fenceChar = fence[0];

      if (!insideCodeBlock) {
        insideCodeBlock = true;
        codeFence = fenceChar;
        codeFenceLength = fence.length;
      } else if (
        fenceChar === codeFence &&
        fence.length >= codeFenceLength
      ) {
        insideCodeBlock = false;
        codeFence = "";
        codeFenceLength = 0;
      }

      continue;
    }

    if (insideCodeBlock) {
      continue;
    }

    const headingMatch = line.match(
      /^##[ \t]+(.+?)[ \t]*#*[ \t]*$/
    );

    if (!headingMatch) {
      continue;
    }

    const title = headingMatch[1]
      .replace(/[`*_~]/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .trim();

    const slug = createSlug(title);

    sections.push({
      title,
      id: `section-${sections.length + 1}-${slug || "heading"}`,
    });
  }

  return sections;
}

// ==========================================
// STATIC PARAMETERS
// ==========================================

export function generateStaticParams() {
  return ["en", "th"].flatMap((locale) =>
    getAllArticles(locale as "en" | "th").map((article) => ({
      locale,
      category: article.category,
      slug: article.slug,
    }))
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

  const article = getArticle(categorySlug, slug, locale);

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

function createMdxComponents(sections: ArticleSection[]) {
  let sectionIndex = 0;

  return {
    h1: (props: ComponentProps<"h1">) => (
      <h1 {...props} />
    ),

    h2: (props: ComponentProps<"h2">) => {
      const section = sections[sectionIndex];
      sectionIndex += 1;

      return (
        <h2
          {...props}
          id={section?.id}
        />
      );
    },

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
}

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

  // ========================================
  // VALIDATE LOCALE
  // ========================================

  if (!isValidLocale(locale)) {
    notFound();
  }

  // ========================================
  // GET ARTICLE AND CATEGORY
  // ========================================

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
  // ARTICLE SECTIONS
  // ========================================

  const sections = extractSections(article.content);

  const mdxComponents = createMdxComponents(sections);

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
      sections: "Sections",
      sectionGuide: "Article Contents",
      sectionEmpty: "No sections available.",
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
      sections: "สารบัญ",
      sectionGuide: "หัวข้อภายในบทความ",
      sectionEmpty: "ไม่มีหัวข้อในบทความนี้",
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

        <Link href={`/${locale}/library/${categorySlug}`}>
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

          {/* ==================================
              TOP-RIGHT SECTION NAVIGATOR
              ANCHORED TO THE PAPER
          ================================== */}

          <ArticleSectionMap
            sections={sections}
            labels={{
              sections: t.sections,
              contents: t.sectionGuide,
              empty: t.sectionEmpty,
            }}
          />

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
              components={mdxComponents}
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
                {article.references.map((reference) => (
                  <li key={reference}>
                    {reference}
                  </li>
                ))}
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