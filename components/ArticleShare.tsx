
"use client";

import { useState } from "react";

type ArticleShareProps = {
  title: string;
  description: string;
  locale: string;
};

export default function ArticleShare({
  title,
  description,
  locale,
}: ArticleShareProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "";

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.prompt(
        locale === "th"
          ? "คัดลอกลิงก์บทความ:"
          : "Copy article link:",
        window.location.href
      );
    }
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url: window.location.href,
        });
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== "AbortError"
        ) {
          console.error("Sharing failed:", error);
        }
      }
    } else {
      await copyLink();
    }
  };

  const labels = {
    en: {
      share: "Share",
      copy: "Copy link",
      copied: "Copied!",
      facebook: "Facebook",
      twitter: "X",
      whatsapp: "WhatsApp",
      native: "Share article",
    },
    th: {
      share: "แชร์",
      copy: "คัดลอกลิงก์",
      copied: "คัดลอกแล้ว!",
      facebook: "Facebook",
      twitter: "X",
      whatsapp: "WhatsApp",
      native: "แชร์บทความ",
    },
  };

  const t =
    locale === "th" ? labels.th : labels.en;

  return (
    <div className="article-share">

      <button
        type="button"
        className="article-share-button"
        onClick={nativeShare}
        aria-label={t.share}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.7 10.7 6.6-4.4" />
          <path d="m8.7 13.3 6.6 4.4" />
        </svg>

        <span>{t.share}</span>
      </button>

      <div className="article-share-menu">

        <button
          type="button"
          onClick={copyLink}
          className="article-share-item"
        >
          <span>🔗</span>
          {copied ? t.copied : t.copy}
        </button>

        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="article-share-item"
        >
          <span>f</span>
          {t.facebook}
        </a>

        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="article-share-item"
        >
          <span>𝕏</span>
          {t.twitter}
        </a>

        <a
          href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="article-share-item"
        >
          <span>◉</span>
          {t.whatsapp}
        </a>

      </div>

    </div>
  );
}