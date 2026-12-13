
"use client";

import { useEffect, useId, useRef, useState } from "react";

// ==========================================
// TYPES
// ==========================================

type ArticleSection = {
  id: string;
  title: string;
};

type Props = {
  sections: ArticleSection[];

  labels: {
    sections: string;
    contents: string;
    empty: string;
  };
};

// ==========================================
// ARTICLE SECTION MAP
// ==========================================

export default function ArticleSectionMap({
  sections,
  labels,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isArticleVisible, setIsArticleVisible] = useState(false);

  const [position, setPosition] = useState({
    top: 0,
    right: 0,
  });

  const navigatorRef = useRef<HTMLElement>(null);
  const panelId = useId();

  // ========================================
  // POSITION NAVIGATOR AT ARTICLE TOP-RIGHT
  // ========================================

  useEffect(() => {
    let animationFrame = 0;

    function updatePosition() {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const article = document.querySelector(".article-prose");

        if (!article || sections.length === 0) {
          setIsArticleVisible(false);
          return;
        }

        const articleRect = article.getBoundingClientRect();

        // Show navigator while the article is in the viewport.
        const articleVisible =
          articleRect.bottom > 0 &&
          articleRect.top < window.innerHeight;

        setIsArticleVisible(articleVisible);

        if (!articleVisible) return;

        // Measure the navigator trigger.
        const trigger = navigatorRef.current?.querySelector(
          ".section-map-trigger"
        );

        const triggerHeight = trigger?.getBoundingClientRect().height ?? 145;

        // Align the trigger with the top-right corner of the article.
        const topOffset = 12;

        const nextTop = Math.max(
          12,
          Math.min(
            articleRect.top + topOffset,
            window.innerHeight - triggerHeight - 12
          )
        );

        // Align the navigator's right edge with the paper's right edge.
        const nextRight = Math.max(
          0,
          window.innerWidth - articleRect.right
        );

        setPosition({
          top: Math.round(nextTop),
          right: Math.round(nextRight),
        });
      });
    }

    updatePosition();

    window.addEventListener("scroll", updatePosition, {
      passive: true,
    });

    window.addEventListener("resize", updatePosition);

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, [sections]);

  // ========================================
  // CLOSE NAVIGATOR WHEN CLICKING OUTSIDE
  // ========================================

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target;

      if (
        target instanceof Node &&
        navigatorRef.current &&
        !navigatorRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // ========================================
  // CLOSE AFTER SELECTING A SECTION
  // ========================================

  function handleSectionClick() {
    setIsOpen(false);
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <nav
      ref={navigatorRef}
      className={`manuscript-section-map ${
        isOpen ? "is-open" : ""
      } ${
        isArticleVisible ? "is-article-visible" : "is-outside-article"
      }`}
      style={{
        top: `${position.top}px`,
        right: `${position.right}px`,
      }}
      aria-label={labels.sections}
    >
      {/* ==================================
          VERTICAL NAVIGATOR TRIGGER
      ================================== */}

      <button
        type="button"
        className="section-map-trigger"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={labels.sections}
        onClick={() => {
          setIsOpen((current) => !current);
        }}
      >
        <span className="section-map-icon" aria-hidden="true">
          ☷
        </span>

        <span className="section-map-trigger-label">
          {labels.sections}
        </span>

        <span className="section-map-chevron" aria-hidden="true">
          ‹
        </span>
      </button>

      {/* ==================================
          SLIDING PARCHMENT PANEL
      ================================== */}

      <div
        id={panelId}
        className="section-map-dropdown"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="section-map-heading">
          <span className="section-map-ornament" aria-hidden="true">
            ✦
          </span>

          <span>{labels.contents}</span>

          <span className="section-map-ornament" aria-hidden="true">
            ✦
          </span>
        </div>

        <div className="section-map-divider" aria-hidden="true">
          ❧ ───── ✦ ───── ❧
        </div>

        {/* ==================================
            SECTION LINKS
        ================================== */}

        {sections.length > 0 ? (
          <ol className="section-map-list">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={handleSectionClick}
                >
                  <span className="section-map-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="section-map-title">
                    {section.title}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        ) : (
          <p className="section-map-empty">
            {labels.empty}
          </p>
        )}
      </div>
    </nav>
  );
}