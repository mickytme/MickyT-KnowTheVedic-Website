"use client";

import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname.split("/")[1] === "th" ? "th" : "en";

  function switchLanguage(locale: "en" | "th") {
    const segments = pathname.split("/").filter(Boolean);

    if (segments.length > 0 && ["en", "th"].includes(segments[0])) {
      segments[0] = locale;
    } else {
      segments.unshift(locale);
    }

    const newPath = `/${segments.join("/")}`;

    router.push(newPath);
  }

  return (
    <div
      className="flex items-center gap-1 rounded-full border border-[#a47b3c]/50 p-1"
      aria-label="Choose language"
    >
      <button
        type="button"
        onClick={() => switchLanguage("en")}
        aria-label="Switch to English"
        aria-pressed={currentLocale === "en"}
        className={`rounded-full px-3 py-2 text-xs tracking-wide transition-colors ${
          currentLocale === "en"
            ? "bg-[#a47b3c] text-[#21170f]"
            : "text-[#e8d8b5] hover:bg-[#a47b3c]/20"
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => switchLanguage("th")}
        aria-label="เปลี่ยนเป็นภาษาไทย"
        aria-pressed={currentLocale === "th"}
        className={`rounded-full px-3 py-2 text-xs tracking-wide transition-colors ${
          currentLocale === "th"
            ? "bg-[#a47b3c] text-[#21170f]"
            : "text-[#e8d8b5] hover:bg-[#a47b3c]/20"
        }`}
      >
        TH
      </button>
    </div>
  );
}