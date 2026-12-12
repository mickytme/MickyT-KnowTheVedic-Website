
import type { Translation } from "../types";

const en: Translation = {
  navigation: {
    home: "Home",
    library: "Library",
    philosophy: "Philosophy",
    sciences: "Sciences",
    about: "About",
    explore: "Explore Knowledge",
  },

  hero: {
    eyebrow: "ANCIENT WISDOM · ETERNAL KNOWLEDGE",
    title: "Discover the Wisdom",
    titleAccent: "of the Vedas",
    description:
      "Journey through the ancient knowledge traditions of India. Explore sacred scriptures, philosophy, cosmology and the timeless questions of existence.",
    explore: "Explore the Library",
    begin: "Begin Your Journey",
  },

  introduction: {
    eyebrow: "THE FOUNDATION OF KNOWLEDGE",
    title: "A Journey Into Ancient Indian Wisdom",
    description:
      "The Vedic knowledge traditions preserve profound explorations of existence, consciousness, nature, philosophy and the human experience. This library brings together their scriptures, ideas and historical traditions in an organized learning environment.",
  },

  library: {
    eyebrow: "EXPLORE THE KNOWLEDGE",
    title: "The Vedic Knowledge Library",
    description:
      "Explore the foundations of ancient Indian knowledge.",
    explore: "Explore collection →",

    categories: [
      {
        number: "01",
        title: "The Four Vedas",
        sanskrit: "चतुर्वेद",
        description:
          "Discover the Rigveda, Samaveda, Yajurveda and Atharvaveda.",
        symbol: "ॐ",
        href: "#vedas",
      },
      {
        number: "02",
        title: "The Upanishads",
        sanskrit: "उपनिषद्",
        description:
          "Explore Brahman, Atman, consciousness and the nature of reality.",
        symbol: "◈",
        href: "#upanishads",
      },
      {
        number: "03",
        title: "The Itihasas",
        sanskrit: "इतिहास",
        description:
          "Study the Ramayana, Mahabharata and Bhagavad Gita.",
        symbol: "❋",
        href: "#itihasas",
      },
      {
        number: "04",
        title: "The Puranas",
        sanskrit: "पुराण",
        description:
          "Explore ancient narratives, cosmology and cosmic cycles.",
        symbol: "☼",
        href: "#puranas",
      },
      {
        number: "05",
        title: "Six Darshanas",
        sanskrit: "षड्दर्शन",
        description:
          "Understand the six classical schools of Indian philosophy.",
        symbol: "✧",
        href: "#darshanas",
      },
      {
        number: "06",
        title: "Vedic Sciences",
        sanskrit: "वैदिक विज्ञान",
        description:
          "Explore astronomy, mathematics, language and traditional knowledge.",
        symbol: "✺",
        href: "#sciences",
      },
    ],
  },

  journey: {
    eyebrow: "LEARN STEP BY STEP",
    title: "Your Journey Into Knowledge",

    levels: [
      {
        number: "I",
        title: "Beginner",
        description:
          "Discover the scriptures and fundamental concepts.",
      },
      {
        number: "II",
        title: "Intermediate",
        description:
          "Explore philosophical systems and their teachings.",
      },
      {
        number: "III",
        title: "Advanced",
        description:
          "Study original texts, interpretations and commentaries.",
      },
    ],
  },

  about: {
    title: "Preserving Knowledge.",
    accent: "Inspiring Understanding.",
    description:
      "Know the Vedic is an independent educational project dedicated to exploring, organizing and sharing the knowledge preserved in ancient Indian traditions.",
  },

  footer: {
    tagline: "An Eternal Journey into Ancient Knowledge",
    copyright: "An independent educational project.",
  },
};

export default en;