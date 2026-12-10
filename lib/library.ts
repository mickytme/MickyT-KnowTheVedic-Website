
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(
  process.cwd(),
  "content",
  "library"
);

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
};

export const categories: Category[] = [
  {
    slug: "vedic-samhitas",
    number: "01",
    title: "Vedic Samhitas",
    sanskrit: "वेद संहिता",
    description: "Explore the four Vedas, their hymns, structure, traditions and teachings.",
  },
  {
    slug: "brahmanas",
    number: "02",
    title: "Brahmanas",
    sanskrit: "ब्राह्मण",
    description: "Discover the ritual explanations and theological literature associated with the Vedas.",
  },
  {
    slug: "aranyakas",
    number: "03",
    title: "Aranyakas",
    sanskrit: "आरण्यक",
    description: "Explore contemplative teachings and symbolic interpretations of Vedic ritual.",
  },
  {
    slug: "upanishads",
    number: "04",
    title: "Upanishads",
    sanskrit: "उपनिषद्",
    description: "Study Brahman, Atman, consciousness, knowledge and liberation.",
  },
  {
    slug: "vedangas",
    number: "05",
    title: "Vedangas",
    sanskrit: "वेदाङ्ग",
    description: "Explore the six disciplines supporting Vedic study and preservation.",
  },
  {
    slug: "upavedas",
    number: "06",
    title: "Upavedas",
    sanskrit: "उपवेद",
    description: "Discover traditional classifications of applied knowledge.",
  },
  {
    slug: "itihasas",
    number: "07",
    title: "Itihasas",
    sanskrit: "इतिहास",
    description: "Explore the Ramayana, Mahabharata and Bhagavad Gita.",
  },
  {
    slug: "puranas",
    number: "08",
    title: "Puranas",
    sanskrit: "पुराण",
    description: "Explore Puranic literature, cosmology, genealogies and sacred narratives.",
  },
  {
    slug: "darshanas",
    number: "09",
    title: "Darshanas",
    sanskrit: "दर्शन",
    description: "Study the six classical schools of Indian philosophy.",
  },
  {
    slug: "dharma-sutras",
    number: "10",
    title: "Dharma and Sutra Literature",
    sanskrit: "धर्मशास्त्र",
    description: "Explore Dharma traditions, Sutras, social thought and classical texts.",
  },
  {
    slug: "knowledge-systems",
    number: "11",
    title: "Traditional Knowledge Systems",
    sanskrit: "विद्या",
    description: "Explore astronomy, mathematics, Ayurveda, linguistics and architecture.",
  },
  {
    slug: "history-civilizations",
    number: "12",
    title: "History and Civilizations",
    sanskrit: "इतिहास एवं संस्कृति",
    description: "Explore Sanskrit, archaeology, chronology and ancient Indian civilizations.",
  },
];

export function getCategory(slug: string) {
  return categories.find((item) => item.slug === slug);
}

function getCategoryDirectory(slug: string) {
  return path.join(CONTENT_DIR, slug);
}

export function getArticles(categorySlug: string): Article[] {
  const directory = getCategoryDirectory(categorySlug);

  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const filePath = path.join(directory, file);
      const raw = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(raw);

      return {
        slug: file.replace(/\.mdx$/, ""),
        category: categorySlug,
        title: data.title ?? "Untitled Article",
        description: data.description ?? "",
        date: data.date ?? "",
        author: data.author ?? "Mickyt Editorial",
        readingTime: data.readingTime ?? "5 min",
        tags: data.tags ?? [],
        references: data.references ?? [],
        sourceType: data.sourceType ?? "Research and editorial",
        content,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getArticle(
  categorySlug: string,
  articleSlug: string
) {
  return getArticles(categorySlug).find(
    (article) => article.slug === articleSlug
  );
}

export function getAllArticles(): Article[] {
  return categories.flatMap((category) =>
    getArticles(category.slug)
  );
}