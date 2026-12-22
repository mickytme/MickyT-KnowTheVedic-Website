import LanguageSwitcher from "../../../components/LanguageSwitcher";
import MobileNavigation from "../../../components/MobileNavigation";

import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getCategories,
  getArticles,
  isValidLocale,
  type Locale,
} from "@/lib/library";

// ==========================================
// NAVIGATION TYPE
// ==========================================

type NavigationLabels = {
  home: string;
  library: string;
  philosophy: string;
  sciences: string;
  about: string;
  explore: string;
};

// ==========================================
// PAGE PROPS
// ==========================================

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

// ==========================================
// METADATA
// ==========================================

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {
      title: "Knowledge Library",
    };
  }

  const metadata: Record<
    Locale,
    {
      title: string;
      description: string;
    }
  > = {
    en: {
      title: "Knowledge Library | Mickyt",
      description:
        "Explore the Vedas, Upanishads, philosophy, ancient Indian literature and knowledge traditions.",
    },

    th: {
      title: "คลังความรู้ | Mickyt",
      description:
        "สำรวจพระเวท อุปนิษัท ปรัชญา วรรณกรรมอินเดียโบราณ และระบบองค์ความรู้ดั้งเดิม",
    },
  };

  return metadata[locale];
}

// ==========================================
// LIBRARY TRANSLATIONS
// ==========================================

const translations: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    description: string;
    sectionEyebrow: string;
    sectionTitle: string;
    collection: string;
    articles: string;
    explore: string;
    footer: {
      tagline: string;
      copyright: string;
    };
  }
> = {
  en: {
    eyebrow: "THE COLLECTION OF ANCIENT KNOWLEDGE",

    title: "Knowledge Library",

    description:
      "Explore the scriptures, philosophies, literature and knowledge systems of ancient India through an organized educational encyclopedia.",

    sectionEyebrow: "EXPLORE THE COLLECTIONS",

    sectionTitle: "The Knowledge Collections",

    collection: "collections",

    articles: "articles",

    explore: "Explore →",

    footer: {
      tagline:
        "Exploring the wisdom, philosophy and knowledge of the Vedic tradition.",

      copyright: "All knowledge, preserved through time.",
    },
  },

  th: {
    eyebrow: "แหล่งรวบรวมองค์ความรู้โบราณ",

    title: "คลังความรู้",

    description:
      "สำรวจคัมภีร์ ปรัชญา วรรณกรรม และระบบองค์ความรู้ของอินเดียโบราณ ผ่านสารานุกรมเพื่อการเรียนรู้ที่จัดหมวดหมู่อย่างเป็นระบบ",

    sectionEyebrow: "สำรวจหมวดหมู่ความรู้",

    sectionTitle: "หมวดหมู่องค์ความรู้",

    collection: "หมวดหมู่",

    articles: "บทความ",

    explore: "สำรวจ →",

    footer: {
      tagline: "สำรวจภูมิปัญญา ปรัชญา และองค์ความรู้แห่งประเพณีพระเวท",

      copyright: "สืบสานองค์ความรู้จากอดีตกาลสู่ปัจจุบัน",
    },
  },
};

// ==========================================
// NAVIGATION TRANSLATIONS
// ==========================================

const navigationTranslations: Record<Locale, NavigationLabels> = {
  en: {
    home: "Home",
    library: "Library",
    philosophy: "Philosophy",
    sciences: "Sciences",
    about: "About",
    explore: "Explore",
  },

  th: {
    home: "หน้าหลัก",
    library: "คลังความรู้",
    philosophy: "ปรัชญา",
    sciences: "วิทยาศาสตร์",
    about: "เกี่ยวกับเรา",
    explore: "สำรวจ",
  },
};

// ==========================================
// LIBRARY PAGE
// ==========================================

export default async function LibraryPage({ params }: Props) {
  const { locale } = await params;

  // ==========================================
  // VALIDATE LOCALE
  // ==========================================

  if (!isValidLocale(locale)) {
    notFound();
  }

  const currentLocale: Locale = locale;

  // ==========================================
  // GET TRANSLATIONS
  // ==========================================

  const navigation: NavigationLabels = navigationTranslations[currentLocale];

  const t = translations[currentLocale];

  // ==========================================
  // GET CATEGORIES
  // ==========================================

  const categories = getCategories(currentLocale);

  // ==========================================
  // RENDER PAGE
  // ==========================================

  return (
    <main className="min-h-screen bg-[#f6efdf]">
      {/* =========================================
          NAVIGATION
      ========================================= */}

      <header className="site-header bg-[#21170f] text-[#e8d8b5] border-b border-[#a47b3c]/40">
        <div className="site-container min-h-24 flex items-center justify-between gap-4">
          {/* LOGO */}

          <Link href={`/${currentLocale}`} className="no-underline shrink-0">
            <div className="text-[#c6a568] text-xs tracking-[.35em]">
              MICKYT
            </div>

            <div className="font-serif text-xl sm:text-2xl tracking-wider">
              KNOW THE VEDIC
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden lg:flex items-center gap-7 text-sm">
            <Link
              href={`/${currentLocale}`}
              className="hover:text-[#c6a568] transition-colors"
            >
              {navigation.home}
            </Link>

            <Link
              href={`/${currentLocale}/library`}
              aria-current="page"
              className="text-[#c6a568] border-b border-[#c6a568] pb-1"
            >
              {navigation.library}
            </Link>

            <Link
              href={`/${currentLocale}#philosophy`}
              className="hover:text-[#c6a568] transition-colors"
            >
              {navigation.philosophy}
            </Link>

            <Link
              href={`/${currentLocale}#sciences`}
              className="hover:text-[#c6a568] transition-colors"
            >
              {navigation.sciences}
            </Link>

            <Link
              href={`/${currentLocale}#about`}
              className="hover:text-[#c6a568] transition-colors"
            >
              {navigation.about}
            </Link>
          </nav>

          {/* RIGHT SIDE */}

          <div className="flex items-center gap-3 shrink-0">
            {/* LANGUAGE SWITCHER */}

            <LanguageSwitcher />

            {/* MOBILE NAVIGATION */}

            <MobileNavigation locale={currentLocale} navigation={navigation} />
          </div>
        </div>
      </header>

      {/* =========================================
          LIBRARY HERO
      ========================================= */}

      <section className="ancient-pattern relative overflow-hidden text-[#f6efdf]">
        <div className="site-container min-h-[500px] py-24 flex flex-col items-center justify-center text-center">
          {/* OM SYMBOL */}

          <div className="text-[#c6a568] text-5xl mb-8">ॐ</div>

          {/* EYEBROW */}

          <p className="ornament text-xs md:text-sm mb-7">{t.eyebrow}</p>

          {/* TITLE */}

          <h1 className="text-5xl md:text-8xl max-w-4xl leading-[.95]">
            {t.title}
          </h1>

          {/* DECORATIVE LINE */}

          <div className="gold-line w-36 my-9" />

          {/* DESCRIPTION */}

          <p className="max-w-2xl text-[#d4c3a1] leading-8 text-base md:text-lg">
            {t.description}
          </p>

          {/* DECORATION */}

          <div className="mt-16 text-[#a47b3c] text-3xl">❈</div>
        </div>
      </section>

      {/* =========================================
          KNOWLEDGE COLLECTIONS
      ========================================= */}

      <section className="py-24">
        <div className="site-container">
          {/* SECTION HEADING */}

          <div className="text-center mb-16">
            <p className="ornament text-xs mb-5">{t.sectionEyebrow}</p>

            <h2 className="section-title">{t.sectionTitle}</h2>

            <p className="text-[#82715c] mt-5">
              {categories.length} {t.collection}
            </p>
          </div>

          {/* CATEGORY GRID */}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => {
              const articles = getArticles(category.slug, currentLocale);

              return (
                <Link
                  key={category.slug}
                  href={`/${currentLocale}/library/${category.slug}`}
                  className="knowledge-card p-8 no-underline text-[#24190f]"
                >
                  {/* CATEGORY NUMBER */}

                  <div className="text-xs tracking-widest text-[#a47b3c]">
                    {category.number}
                  </div>

                  {/* CATEGORY TITLE */}

                  <h3 className="text-3xl mt-5">{category.title}</h3>

                  {/* SANSKRIT */}

                  <p className="text-[#a47b3c] mt-2">{category.sanskrit}</p>

                  {/* DECORATIVE LINE */}

                  <div className="gold-line w-16 my-5" />

                  {/* DESCRIPTION */}

                  <p className="text-[#82715c] text-sm leading-7">
                    {category.description}
                  </p>

                  {/* ARTICLE COUNT */}

                  <div className="mt-7 flex justify-between items-center text-sm">
                    <span className="text-[#a47b3c]">
                      {articles.length} {t.articles}
                    </span>

                    <span className="text-[#493020]">{t.explore}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          FOOTER
      ========================================= */}

      <footer className="bg-[#21170f] text-[#e8d8b5] py-14">
        <div className="site-container text-center">
          {/* OM SYMBOL */}

          <div className="text-[#c6a568] text-3xl mb-3">ॐ</div>

          {/* BRAND */}

          <h2 className="text-3xl">MICKYT — KNOW THE VEDIC</h2>

          {/* TAGLINE */}

          <p className="text-[#a99a7d] text-sm mt-4">{t.footer.tagline}</p>

          {/* DECORATIVE LINE */}

          <div className="gold-line my-8" />

          {/* COPYRIGHT */}

          <p className="text-xs text-[#82715c]">
            © {new Date().getFullYear()} Mickyt – Know the Vedic.{" "}
            {t.footer.copyright}
          </p>
        </div>
      </footer>
    </main>
  );
}
