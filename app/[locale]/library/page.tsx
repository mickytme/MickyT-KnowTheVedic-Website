
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

const content = {
  en: {
    eyebrow: "EXPLORE THE KNOWLEDGE",
    title: "The Vedic Knowledge Library",
    description:
      "Explore the scriptures, philosophy and knowledge traditions of ancient India.",
    back: "Return Home",
  },
  th: {
    eyebrow: "สำรวจองค์ความรู้",
    title: "คลังความรู้แห่งพระเวท",
    description:
      "สำรวจคัมภีร์ ปรัชญา และขนบธรรมเนียมแห่งองค์ความรู้ของอินเดียโบราณ",
    back: "กลับสู่หน้าหลัก",
  },
};

export default async function LibraryPage({ params }: Props) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "th") {
    notFound();
  }

  const t = content[locale];

  return (
    <main className="min-h-screen bg-[#eee3cc] text-[#24190f]">
      <header className="bg-[#21170f] text-[#e8d8b5] border-b border-[#a47b3c]/40">
        <div className="site-container py-8">
          <Link href={`/${locale}`} className="no-underline">
            <div className="text-[#c6a568] text-xs tracking-[.35em]">
              MICKYT
            </div>
            <div className="font-serif text-2xl tracking-wider">
              KNOW THE VEDIC
            </div>
          </Link>
        </div>
      </header>

      <section className="site-container py-24 text-center">
        <p className="ornament text-xs mb-5">
          {t.eyebrow}
        </p>

        <h1 className="section-title">
          {t.title}
        </h1>

        <div className="gold-line w-24 mx-auto my-8" />

        <p className="text-[#82715c] leading-8 max-w-2xl mx-auto">
          {t.description}
        </p>

        <Link
          href={`/${locale}`}
          className="vedic-button inline-block mt-10"
        >
          {t.back}
        </Link>
      </section>
    </main>
  );
}