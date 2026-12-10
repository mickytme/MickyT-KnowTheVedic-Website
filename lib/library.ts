
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(
  process.cwd(),
  "content",
  "library"
);

// ==========================================
// TYPES
// ==========================================

export type Category = {
  slug: string;
  number: string;
  title: string;
  sanskrit: string;
  description: string;
};

export type Article = {
  slug: string;
  category: string;
  title: string;
  description: string;
  date: string;
  author: string;
  readingTime: string;
  tags: string[];
  references: string[];
  sourceType: string;
  content: string;
  image?: string;
};

// ==========================================
// CATEGORIES
// ==========================================

export const categories: Category[] = [
  {
    slug: "vedic-samhitas",
    number: "01",
    title: "Vedic Samhitas",
    sanskrit: "वेद संहिता",
    description:
      "Explore the four Vedas, their hymns, structure, traditions and teachings.",
  },
  {
    slug: "brahmanas",
    number: "02",
    title: "Brahmanas",
    sanskrit: "ब्राह्मण",
    description:
      "Discover the ritual explanations and theological literature associated with the Vedas.",
  },
  {
    slug: "aranyakas",
    number: "03",
    title: "Aranyakas",
    sanskrit: "आरण्यक",
    description:
      "Explore contemplative teachings and symbolic interpretations of Vedic ritual.",
  },
  {
    slug: "upanishads",
    number: "04",
    title: "Upanishads",
    sanskrit: "उपनिषद्",
    description:
      "Study Brahman, Atman, consciousness, knowledge and liberation.",
  },
  {
    slug: "vedangas",
    number: "05",
    title: "Vedangas",
    sanskrit: "वेदाङ्ग",
    description:
      "Explore the six disciplines supporting Vedic study and preservation.",
  },
  {
    slug: "upavedas",
    number: "06",
    title: "Upavedas",
    sanskrit: "उपवेद",
    description:
      "Discover traditional classifications of applied knowledge.",
  },
  {
    slug: "itihasas",
    number: "07",
    title: "Itihasas",
    sanskrit: "इतिहास",
    description:
      "Explore the Ramayana, Mahabharata and Bhagavad Gita.",
  },
  {
    slug: "puranas",
    number: "08",
    title: "Puranas",
    sanskrit: "पुराण",
    description:
      "Explore Puranic literature, cosmology, genealogies and sacred narratives.",
  },
  {
    slug: "darshanas",
    number: "09",
    title: "Darshanas",
    sanskrit: "दर्शन",
    description:
      "Study the six classical schools of Indian philosophy.",
  },
  {
    slug: "dharma-sutras",
    number: "10",
    title: "Dharma and Sutra Literature",
    sanskrit: "धर्मशास्त्र",
    description:
      "Explore Dharma traditions, Sutras, social thought and classical texts.",
  },
  {
    slug: "knowledge-systems",
    number: "11",
    title: "Traditional Knowledge Systems",
    sanskrit: "विद्या",
    description:
      "Explore astronomy, mathematics, Ayurveda, linguistics and architecture.",
  },
  {
    slug: "history-civilizations",
    number: "12",
    title: "History and Civilizations",
    sanskrit: "इतिहास एवं संस्कृति",
    description:
      "Explore Sanskrit, archaeology, chronology and ancient Indian civilizations.",
  },
];

// ==========================================
// CATEGORY FUNCTIONS
// ==========================================

export function getCategory(slug: string) {
  return categories.find(
    (item) => item.slug === slug
  );
}

function getCategoryDirectory(slug: string) {
  return path.join(CONTENT_DIR, slug);
}

// ==========================================
// ARTICLE FUNCTIONS
// ==========================================

export function getArticles(
  categorySlug: string
): Article[] {
  const directory = getCategoryDirectory(categorySlug);

  // Check whether the category directory exists
  if (!fs.existsSync(directory)) {
    console.warn(
      `[Library] Category directory not found: ${directory}`
    );

    return [];
  }

  // Find all MDX files
  const files = fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"));

  // Parse each MDX article
  const articles: Article[] = files.map((file) => {
    const filePath = path.join(directory, file);

    // Read file content
    const raw = fs.readFileSync(filePath, "utf8");

    // Remove UTF-8 BOM and leading whitespace
    const normalizedRaw = raw
      .replace(/^\uFEFF/, "")
      .trimStart();

    // Parse frontmatter
    const { data, content } = matter(normalizedRaw);

    // Validate article title
    const title =
      typeof data.title === "string"
        ? data.title.trim()
        : "";

    if (!title) {
      console.error(
        "[Library] Frontmatter parsing failed:",
        {
          filePath,
          rawStart: JSON.stringify(
            raw.slice(0, 100)
          ),
          parsedData: data,
        }
      );

      throw new Error(
        `[Library] Missing or invalid title in MDX file: ${filePath}`
      );
    }

    // Normalize metadata
    const description =
      typeof data.description === "string"
        ? data.description.trim()
        : "";

    const date =
      typeof data.date === "string"
        ? data.date
        : "";

    const author =
      typeof data.author === "string"
        ? data.author
        : "Mickyt Editorial";

    const readingTime =
      typeof data.readingTime === "string"
        ? data.readingTime
        : "5 min";

    // Normalize image path
    const image =
      typeof data.image === "string" &&
      data.image.trim()
        ? data.image.trim()
        : undefined;

    // Normalize tags
    const tags = Array.isArray(data.tags)
      ? data.tags.filter(
          (tag: unknown): tag is string =>
            typeof tag === "string"
        )
      : [];

    // Normalize references
    const references = Array.isArray(
      data.references
    )
      ? data.references.filter(
          (reference: unknown): reference is string =>
            typeof reference === "string"
        )
      : [];

    const sourceType =
      typeof data.sourceType === "string"
        ? data.sourceType
        : "Research and editorial";

    // Return complete article data
    return {
      slug: file.replace(/\.mdx$/, ""),
      category: categorySlug,
      title,
      description,
      date,
      author,
      readingTime,
      tags,
      references,
      sourceType,
      image,
      content,
    };
  });

  // Sort articles alphabetically by title
  return articles.sort((a, b) =>
    a.title.localeCompare(b.title)
  );
}

// ==========================================
// SINGLE ARTICLE
// ==========================================

export function getArticle(
  categorySlug: string,
  articleSlug: string
) {
  return getArticles(categorySlug).find(
    (article) => article.slug === articleSlug
  );
}

// ==========================================
// ALL ARTICLES
// ==========================================

export function getAllArticles(): Article[] {
  return categories.flatMap((category) =>
    getArticles(category.slug)
  );
}