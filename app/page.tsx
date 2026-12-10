
const categories = [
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
];

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <header className="bg-[#21170f] text-[#e8d8b5] border-b border-[#a47b3c]/40">
        <div className="site-container min-h-24 flex items-center justify-between gap-6">
          <a href="/" className="no-underline">
            <div className="text-[#c6a568] text-xs tracking-[.35em]">
              MICKYT
            </div>
            <div className="font-serif text-2xl tracking-wider">
              KNOW THE VEDIC
            </div>
          </a>

          <nav className="hidden lg:flex gap-7 text-sm">
            <a href="#home" className="hover:text-[#c6a568]">Home</a>
            <a href="/library" className="hover:text-[#c6a568]">Library</a>
            <a href="#philosophy" className="hover:text-[#c6a568]">Philosophy</a>
            <a href="#sciences" className="hover:text-[#c6a568]">Sciences</a>
            <a href="#about" className="hover:text-[#c6a568]">About</a>
          </nav>

          <a href="#library" className="vedic-outline text-sm">
            Explore Knowledge
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="ancient-pattern relative overflow-hidden text-[#f6efdf]"
      >
        <div className="site-container min-h-[650px] py-28 flex flex-col items-center justify-center text-center">
          <div className="text-[#c6a568] text-5xl mb-8">
            ॐ
          </div>

          <p className="ornament text-xs md:text-sm mb-7">
            ANCIENT WISDOM · ETERNAL KNOWLEDGE
          </p>

          <h1 className="text-6xl md:text-8xl max-w-4xl leading-[.95]">
            Discover the Wisdom
            <span className="block italic text-[#c6a568] mt-3">
              of the Vedas
            </span>
          </h1>

          <div className="gold-line w-36 my-9" />

          <p className="max-w-2xl text-[#d4c3a1] leading-8 text-base md:text-lg">
            Journey through the ancient knowledge traditions of India.
            Explore sacred scriptures, philosophy, cosmology and the
            timeless questions of existence.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a href="#library" className="vedic-button">
              Explore the Library
            </a>
            <a href="#journey" className="vedic-outline">
              Begin Your Journey
            </a>
          </div>

          <div className="mt-20 text-[#a47b3c] text-3xl">
            ❈
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-24">
        <div className="site-container max-w-4xl text-center">
          <p className="ornament text-xs mb-6">
            THE FOUNDATION OF KNOWLEDGE
          </p>

          <h2 className="section-title">
            A Journey Into Ancient Indian Wisdom
          </h2>

          <p className="font-serif text-xl text-[#a47b3c] mt-5">
            ज्ञानम् अनन्तम्
          </p>

          <div className="gold-line w-24 mx-auto my-8" />

          <p className="text-[#82715c] leading-8 text-base md:text-lg">
            The Vedic knowledge traditions preserve profound
            explorations of existence, consciousness, nature,
            philosophy and the human experience. This library
            brings together their scriptures, ideas and historical
            traditions in an organized learning environment.
          </p>
        </div>
      </section>

      {/* KNOWLEDGE LIBRARY */}
      <section id="library" className="py-24 bg-[#eee3cc]">
        <div className="site-container">
          <div className="text-center mb-16">
            <p className="ornament text-xs mb-5">
              EXPLORE THE KNOWLEDGE
            </p>
            <h2 className="section-title">
              The Vedic Knowledge Library
            </h2>
            <p className="text-[#82715c] mt-5">
              Explore the foundations of ancient Indian knowledge.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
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
                  Explore collection →
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section id="journey" className="py-24 bg-[#21170f] text-[#f6efdf]">
        <div className="site-container text-center">
          <p className="ornament text-xs mb-5">
            LEARN STEP BY STEP
          </p>

          <h2 className="section-title">
            Your Journey Into Knowledge
          </h2>

          <div className="grid md:grid-cols-3 gap-12 mt-16">
            {[
              ["I", "Beginner", "Discover the scriptures and fundamental concepts."],
              ["II", "Intermediate", "Explore philosophical systems and their teachings."],
              ["III", "Advanced", "Study original texts, interpretations and commentaries."],
            ].map(([number, title, description]) => (
              <div key={number} className="border border-[#a47b3c]/40 p-8">
                <div className="text-4xl text-[#c6a568] font-serif">
                  {number}
                </div>
                <h3 className="text-3xl mt-5">{title}</h3>
                <p className="text-[#c6b99f] leading-7 text-sm mt-4">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24">
        <div className="site-container max-w-3xl text-center">
          <div className="text-4xl text-[#a47b3c] mb-7">ॐ</div>
          <h2 className="section-title">
            Preserving Knowledge.
            <span className="block italic text-[#a47b3c] mt-2">
              Inspiring Understanding.
            </span>
          </h2>
          <p className="text-[#82715c] leading-8 mt-8">
            Know the Vedic is an independent educational project
            dedicated to exploring, organizing and sharing the
            knowledge preserved in ancient Indian traditions.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#21170f] text-[#e8d8b5] py-14">
        <div className="site-container text-center">
          <div className="text-[#c6a568] text-3xl mb-3">ॐ</div>
          <h2 className="text-3xl">MICKYT — KNOW THE VEDIC</h2>
          <p className="text-[#a99a7d] text-sm mt-4">
            An Eternal Journey into Ancient Knowledge
          </p>
          <div className="gold-line my-8" />
          <p className="text-xs text-[#82715c]">
            © {new Date().getFullYear()} Mickyt – Know the Vedic.
            An independent educational project.
          </p>
        </div>
      </footer>
    </main>
  );
}