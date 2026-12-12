
import LanguageSwitcher from "../../components/LanguageSwitcher";
import MobileNavigation from "../../components/MobileNavigation";

import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslation } from "../../i18n";

export const instant = false;

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return [
    { locale: "en" },
    { locale: "th" },
  ];
}

export default async function Home({ params }: Props) {
  const { locale } = await params;

  const t = getTranslation(locale);

  if (!t) {
    notFound();
  }

  return (
    <main>

      {/* =========================================
          NAVIGATION
      ========================================= */}

      <header className="site-header bg-[#21170f] text-[#e8d8b5] border-b border-[#a47b3c]/40">

        <div className="site-container min-h-24 flex items-center justify-between gap-4">

          {/* LOGO */}

          <Link
            href={`/${locale}`}
            className="no-underline shrink-0"
          >
            <div className="text-[#c6a568] text-xs tracking-[.35em]">
              MICKYT
            </div>

            <div className="font-serif text-xl sm:text-2xl tracking-wider">
              KNOW THE VEDIC
            </div>
          </Link>


          {/* DESKTOP NAVIGATION */}

          <nav className="hidden lg:flex items-center gap-7 text-sm">

            <a
              href="#home"
              className="hover:text-[#c6a568]"
            >
              {t.navigation.home}
            </a>

            <Link
              href={`/${locale}/library`}
              className="hover:text-[#c6a568]"
            >
              {t.navigation.library}
            </Link>

            <a
              href="#philosophy"
              className="hover:text-[#c6a568]"
            >
              {t.navigation.philosophy}
            </a>

            <a
              href="#sciences"
              className="hover:text-[#c6a568]"
            >
              {t.navigation.sciences}
            </a>

            <a
              href="#about"
              className="hover:text-[#c6a568]"
            >
              {t.navigation.about}
            </a>

          </nav>


          {/* RIGHT SIDE */}

          <div className="flex items-center gap-3 shrink-0">

            {/* LANGUAGE SWITCHER */}

            <LanguageSwitcher />

            {/* MOBILE NAVIGATION */}

            <MobileNavigation
              locale={locale}
              navigation={t.navigation}
            />

          </div>

        </div>

      </header>


      {/* =========================================
          HERO
      ========================================= */}

      <section
        id="home"
        className="ancient-pattern relative overflow-hidden text-[#f6efdf]"
      >

        <div className="site-container min-h-[650px] py-28 flex flex-col items-center justify-center text-center">

          <div className="text-[#c6a568] text-5xl mb-8">
            ॐ
          </div>

          <p className="ornament text-xs md:text-sm mb-7">
            {t.hero.eyebrow}
          </p>

          <h1 className="text-6xl md:text-8xl max-w-4xl leading-[.95]">

            {t.hero.title}

            <span className="block italic text-[#c6a568] mt-3">
              {t.hero.titleAccent}
            </span>

          </h1>

          <div className="gold-line w-36 my-9" />

          <p className="max-w-2xl text-[#d4c3a1] leading-8 text-base md:text-lg">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <a
              href="#library"
              className="vedic-button"
            >
              {t.hero.explore}
            </a>

            <a
              href="#journey"
              className="vedic-outline"
            >
              {t.hero.begin}
            </a>

          </div>

          <div className="mt-20 text-[#a47b3c] text-3xl">
            ❈
          </div>

        </div>

      </section>


      {/* =========================================
          INTRODUCTION
      ========================================= */}

      <section className="py-24">

        <div className="site-container max-w-4xl text-center">

          <p className="ornament text-xs mb-6">
            {t.introduction.eyebrow}
          </p>

          <h2 className="section-title">
            {t.introduction.title}
          </h2>

          <p className="font-serif text-xl text-[#a47b3c] mt-5">
            ज्ञानम् अनन्तम्
          </p>

          <div className="gold-line w-24 mx-auto my-8" />

          <p className="text-[#82715c] leading-8 text-base md:text-lg">
            {t.introduction.description}
          </p>

        </div>

      </section>


      {/* =========================================
          KNOWLEDGE LIBRARY
      ========================================= */}

      <section
        id="library"
        className="py-24 bg-[#eee3cc]"
      >

        <div className="site-container">

          <div className="text-center mb-16">

            <p className="ornament text-xs mb-5">
              {t.library.eyebrow}
            </p>

            <h2 className="section-title">
              {t.library.title}
            </h2>

            <p className="text-[#82715c] mt-5">
              {t.library.description}
            </p>

          </div>


          {/* LIBRARY CATEGORIES */}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {t.library.categories.map((category) => (

              <a
                key={category.number}
                href={category.href}
                className="knowledge-card p-8 no-underline text-[#24190f]"
              >

                <div className="flex justify-between items-center">

                  <span className="text-xs tracking-widest text-[#a47b3c]">
                    {category.number}
                  </span>

                  <span className="text-4xl text-[#a47b3c]">
                    {category.symbol}
                  </span>

                </div>

                <p className="text-[#a47b3c] mt-8 text-sm">
                  {category.sanskrit}
                </p>

                <h3 className="text-3xl mt-2">
                  {category.title}
                </h3>

                <div className="gold-line w-16 my-5" />

                <p className="text-[#82715c] leading-7 text-sm">
                  {category.description}
                </p>

                <div className="text-[#a47b3c] mt-7 text-sm">
                  {t.library.explore}
                </div>

              </a>

            ))}

          </div>

        </div>

      </section>


      {/* =========================================
          LEARNING JOURNEY
      ========================================= */}

      <section
        id="journey"
        className="py-24 bg-[#21170f] text-[#f6efdf]"
      >

        <div className="site-container text-center">

          <p className="ornament text-xs mb-5">
            {t.journey.eyebrow}
          </p>

          <h2 className="section-title">
            {t.journey.title}
          </h2>


          {/* LEARNING LEVELS */}

          <div className="grid md:grid-cols-3 gap-12 mt-16">

            {t.journey.levels.map((level) => (

              <div
                key={level.number}
                className="border border-[#a47b3c]/40 p-8"
              >

                <div className="text-4xl text-[#c6a568] font-serif">
                  {level.number}
                </div>

                <h3 className="text-3xl mt-5">
                  {level.title}
                </h3>

                <p className="text-[#c6b99f] leading-7 text-sm mt-4">
                  {level.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =========================================
          ABOUT
      ========================================= */}

      <section
        id="about"
        className="py-24"
      >

        <div className="site-container max-w-3xl text-center">

          <div className="text-4xl text-[#a47b3c] mb-7">
            ॐ
          </div>

          <h2 className="section-title">

            {t.about.title}

            <span className="block italic text-[#a47b3c] mt-2">
              {t.about.accent}
            </span>

          </h2>

          <p className="text-[#82715c] leading-8 mt-8">
            {t.about.description}
          </p>

        </div>

      </section>


      {/* =========================================
          FOOTER
      ========================================= */}

      <footer className="bg-[#21170f] text-[#e8d8b5] py-14">

        <div className="site-container text-center">

          <div className="text-[#c6a568] text-3xl mb-3">
            ॐ
          </div>

          <h2 className="text-3xl">
            MICKYT — KNOW THE VEDIC
          </h2>

          <p className="text-[#a99a7d] text-sm mt-4">
            {t.footer.tagline}
          </p>

          <div className="gold-line my-8" />

          <p className="text-xs text-[#82715c]">
            © 2026 Mickyt – Know the Vedic.{" "}
            {t.footer.copyright}
          </p>

        </div>

      </footer>

    </main>
  );
}