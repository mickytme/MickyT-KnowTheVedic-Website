import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// ==========================================
// CONFIGURATION
// ==========================================

export type Locale = "en" | "th";

const CONTENT_DIR = path.join(
  process.cwd(),
  "content",
  "library"
);

const SUPPORTED_LOCALES: Locale[] = ["en", "th"];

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
  locale: Locale;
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
// CATEGORY TRANSLATIONS
// ==========================================

const categoryTranslations: Record<
  Locale,
  Record<
    string,
    Pick<Category, "title" | "description">
  >
> = {
  en: {
    "vedic-samhitas": {
      title: "Vedic Samhitas",
      description:
        "Explore the four Vedas, their hymns, structure, traditions and teachings.",
    },
    brahmanas: {
      title: "Brahmanas",
      description:
        "Discover the ritual explanations and theological literature associated with the Vedas.",
    },
    aranyakas: {
      title: "Aranyakas",
      description:
        "Explore contemplative teachings and symbolic interpretations of Vedic ritual.",
    },
    upanishads: {
      title: "Upanishads",
      description:
        "Study Brahman, Atman, consciousness, knowledge and liberation.",
    },
    vedangas: {
      title: "Vedangas",
      description:
        "Explore the six disciplines supporting Vedic study and preservation.",
    },
    upavedas: {
      title: "Upavedas",
      description:
        "Discover traditional classifications of applied knowledge.",
    },
    itihasas: {
      title: "Itihasas",
      description:
        "Explore the Ramayana, Mahabharata and Bhagavad Gita.",
    },
    puranas: {
      title: "Puranas",
      description:
        "Explore Puranic literature, cosmology, genealogies and sacred narratives.",
    },
    darshanas: {
      title: "Darshanas",
      description:
        "Study the six classical schools of Indian philosophy.",
    },
    "dharma-sutras": {
      title: "Dharma and Sutra Literature",
      description:
        "Explore Dharma traditions, Sutras, social thought and classical texts.",
    },
    "knowledge-systems": {
      title: "Traditional Knowledge Systems",
      description:
        "Explore astronomy, mathematics, Ayurveda, linguistics and architecture.",
    },
    "history-civilizations": {
      title: "History and Civilizations",
      description:
        "Explore Sanskrit, archaeology, chronology and ancient Indian civilizations.",
    },
    jyotisha: {
      title: "Jyotisha (Vedic Astrology)",
      description:
        "Explore Jyotisha, the traditional Indian science of celestial movements, planetary calculations, calendars, nakshatras and astrological interpretation.",
    },
  },

  th: {
    "vedic-samhitas": {
      title: "คัมภีร์พระเวท",
      description:
        "สำรวจพระเวททั้งสี่ บทสวด โครงสร้าง ประเพณี และคำสอน",
    },
    brahmanas: {
      title: "คัมภีร์พราหมณะ",
      description:
        "ศึกษาคำอธิบายเกี่ยวกับพิธีกรรมและแนวคิดทางเทววิทยาในคัมภีร์พระเวท",
    },
    aranyakas: {
      title: "คัมภีร์อารัณยกะ",
      description:
        "สำรวจคำสอนเพื่อการใคร่ครวญและความหมายเชิงสัญลักษณ์ของพิธีกรรมพระเวท",
    },
    upanishads: {
      title: "อุปนิษัท",
      description:
        "ศึกษาพรหมัน อาตมัน จิตสำนึก ความรู้ และความหลุดพ้น",
    },
    vedangas: {
      title: "เวทางคะ",
      description:
        "สำรวจศาสตร์ทั้งหกที่สนับสนุนการศึกษาและการรักษาคัมภีร์พระเวท",
    },
    upavedas: {
      title: "อุปเวท",
      description:
        "ศึกษาการจำแนกองค์ความรู้ประยุกต์ตามประเพณีอินเดียโบราณ",
    },
    itihasas: {
      title: "อิติหาสะ",
      description:
        "สำรวจรามายณะ มหาภารตะ และภควัทคีตา",
    },
    puranas: {
      title: "ปุราณะ",
      description:
        "ศึกษาวรรณกรรมปุราณะ จักรวาลวิทยา วงศ์ตระกูล และเรื่องเล่าศักดิ์สิทธิ์",
    },
    darshanas: {
      title: "ทัศนะปรัชญา",
      description:
        "ศึกษาสำนักปรัชญาอินเดียคลาสสิกทั้งหก",
    },
    "dharma-sutras": {
      title: "ธรรมศาสตร์และคัมภีร์สูตร",
      description:
        "สำรวจแนวคิดธรรมะ คัมภีร์สูตร และความคิดทางสังคมในอินเดียโบราณ",
    },
    "knowledge-systems": {
      title: "ระบบองค์ความรู้ดั้งเดิม",
      description:
        "ศึกษาดาราศาสตร์ คณิตศาสตร์ อายุรเวท ภาษาศาสตร์ และสถาปัตยกรรม",
    },
    "history-civilizations": {
      title: "ประวัติศาสตร์และอารยธรรม",
      description:
        "สำรวจภาษาสันสกฤต โบราณคดี ลำดับเวลา และอารยธรรมอินเดียโบราณ",
    },
    jyotisha: {
      title: "โหราศาสตร์พระเวท",
      description:
        "ศึกษาศาสตร์แห่งโชติษะตามประเพณีอินเดียโบราณ ทั้งการเคลื่อนที่ของวัตถุท้องฟ้า การคำนวณตำแหน่งดาวเคราะห์ ปฏิทิน นักษัตร และการพยากรณ์ทางโหราศาสตร์",
    },
  },
};

// ==========================================
// CATEGORIES
// ==========================================

const categoryDefinitions = [
  {
    slug: "vedic-samhitas",
    number: "01",
    sanskrit: "वेद संहिता",
  },
  {
    slug: "brahmanas",
    number: "02",
    sanskrit: "ब्राह्मण",
  },
  {
    slug: "aranyakas",
    number: "03",
    sanskrit: "आरण्यक",
  },
  {
    slug: "upanishads",
    number: "04",
    sanskrit: "उपनिषद्",
  },
  {
    slug: "vedangas",
    number: "05",
    sanskrit: "वेदाङ्ग",
  },
  {
    slug: "upavedas",
    number: "06",
    sanskrit: "उपवेद",
  },
  {
    slug: "itihasas",
    number: "07",
    sanskrit: "इतिहास",
  },
  {
    slug: "puranas",
    number: "08",
    sanskrit: "पुराण",
  },
  {
    slug: "darshanas",
    number: "09",
    sanskrit: "दर्शन",
  },
  {
    slug: "dharma-sutras",
    number: "10",
    sanskrit: "धर्मशास्त्र",
  },
  {
    slug: "knowledge-systems",
    number: "11",
    sanskrit: "विद्या",
  },
  {
    slug: "history-civilizations",
    number: "12",
    sanskrit: "इतिहास एवं संस्कृति",
  },
  {
    slug: "jyotisha",
    number: "13",
    sanskrit: "ज्योतिष",
  },
];

export function isValidLocale(
  locale: string
): locale is Locale {
  return SUPPORTED_LOCALES.includes(
    locale as Locale
  );
}

// ==========================================
// GET CATEGORIES
// ==========================================

export function getCategories(
  locale: Locale = "en"
): Category[] {
  return categoryDefinitions.map((category) => {
    const translation =
      categoryTranslations[locale][category.slug];

    return {
      ...category,
      title: translation.title,
      description: translation.description,
    };
  });
}

export function getCategory(
  slug: string,
  locale: Locale = "en"
): Category | undefined {
  return getCategories(locale).find(
    (category) => category.slug === slug
  );
}

// ==========================================
// CONTENT DIRECTORY
// ==========================================

function getCategoryDirectory(
  categorySlug: string,
  locale: Locale
) {
  return path.join(
    CONTENT_DIR,
    locale,
    categorySlug
  );
}

// ==========================================
// ARTICLE READER
// ==========================================

export function getArticles(
  categorySlug: string,
  locale: Locale = "en"
): Article[] {
  if (!isValidLocale(locale)) {
    return [];
  }

  if (!getCategory(categorySlug, locale)) {
    return [];
  }

  const directory = getCategoryDirectory(
    categorySlug,
    locale
  );

  if (!fs.existsSync(directory)) {
    return [];
  }

  const files = fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"));

  const articles: Article[] = files.map((file) => {
    const filePath = path.join(directory, file);

    const raw = fs.readFileSync(filePath, "utf8");

    const normalizedRaw = raw
      .replace(/^\uFEFF/, "")
      .trimStart();

    const { data, content } = matter(normalizedRaw);

    const title =
      typeof data.title === "string"
        ? data.title.trim()
        : "";

    if (!title) {
      throw new Error(
        `[Library] Missing title in ${filePath}`
      );
    }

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

    const image =
      typeof data.image === "string" &&
      data.image.trim()
        ? data.image.trim()
        : undefined;

    const tags = Array.isArray(data.tags)
      ? data.tags.filter(
          (tag: unknown): tag is string =>
            typeof tag === "string"
        )
      : [];

    const references = Array.isArray(data.references)
      ? data.references.filter(
          (reference: unknown): reference is string =>
            typeof reference === "string"
        )
      : [];

    const sourceType =
      typeof data.sourceType === "string"
        ? data.sourceType
        : "Research and editorial";

    return {
      slug: file.replace(/\.mdx$/, ""),
      category: categorySlug,
      locale,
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

  return articles.sort((a, b) =>
    a.title.localeCompare(b.title, locale)
  );
}

// ==========================================
// GET SINGLE ARTICLE
// ==========================================

export function getArticle(
  categorySlug: string,
  articleSlug: string,
  locale: Locale = "en"
): Article | undefined {
  return getArticles(categorySlug, locale).find(
    (article) => article.slug === articleSlug
  );
}

// ==========================================
// GET ALL ARTICLES
// ==========================================

export function getAllArticles(
  locale: Locale = "en"
): Article[] {
  return getCategories(locale).flatMap((category) =>
    getArticles(category.slug, locale)
  );
}