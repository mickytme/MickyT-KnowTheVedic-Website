"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function LocaleHtmlLang() {
  const pathname = usePathname();

  useEffect(() => {
    const locale = pathname.split("/")[1];

    document.documentElement.lang =
      locale === "th" ? "th" : "en";
  }, [pathname]);

  return null;
}