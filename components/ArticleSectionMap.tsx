
"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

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
  const [isPositionReady, setIsPositionReady] = useState(false);

  const [position, setPosition] = useState({
    top: 0,
    right: 0,
  });

  const navigatorRef = useRef<HTMLElement>(null);
  const panelId = useId();

  // ========================================
  // INITIAL POSITION BEFORE FIRST PAINT
  // ========================================

  useLayoutEffect(() => {
    let animationFrame = 0;

    function calculatePosition() {
      const article = document.querySelector(".article-prose");

      if (!article || sections.length === 0) {
        setIsArticleVisible(false);
        setIsPositionReady(true);
        return;
      }

      const articleRect = article.getBoundingClientRect();

      // Check whether the article is in the viewport.
      const articleVisible =
        articleRect.bottom > 0 &&
        articleRect.top < window.innerHeight;

      setIsArticleVisible(articleVisible);

      if (!articleVisible) {
        setIsPositionReady(true);
        return;
      }

      // Measure the navigator trigger.
      const trigger = navigatorRef.current?.querySelector(
        ".section-map-trigger"
      );

      const triggerHeight =
        trigger?.getBoundingClientRect().height ?? 145;

      // Position the badge near the article's top edge.
      const topOffset = 12;

      const nextTop = Math.max(
        12,
        Math.min(
          articleRect.top + topOffset,
          window.innerHeight - triggerHeight - 12
        )
      );

      // Align the badge with the paper's right edge.
      const nextRight = Math.max(
        0,
        window.innerWidth - articleRect.right
      );

      const nextPosition = {
        top: Math.round(nextTop),
        right: Math.round(nextRight),
      };

      setPosition((current) => {
        if (
          current.top === nextPosition.top &&
          current.right === nextPosition.right
        ) {
          return current;
        }

        return nextPosition;
      });

      setIsPositionReady(true);
    }

    function schedulePositionUpdate() {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        calculatePosition();
      });
    }

    // Calculate immediately before the browser paints.
    calculatePosition();

    // Continue updating during scrolling and resizing.
    window.addEventListener("scroll", schedulePositionUpdate, {
      passive: true,
    });

    window.addEventListener("resize", schedulePositionUpdate);

    // Recalculate if the article changes dimensions.
    const article = document.querySelector(".article-prose");

    const resizeObserver = article
      ? new ResizeObserver(schedulePositionUpdate)
      : null;

    if (article && resizeObserver) {
      resizeObserver.observe(article);
    }

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("scroll", schedulePositionUpdate);
      window.removeEventListener("resize", schedulePositionUpdate);

      resizeObserver?.disconnect();
    };
  }, [sections]);

  // ========================================
  // START PAGE AT THE TOP ON RELOAD
  // ========================================

  useLayoutEffect(() => {
    // Remove a previously selected section hash.
    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search
      );
    }

    // Restore the page to the top.
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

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
        isArticleVisible
          ? "is-article-visible"
          : "is-outside-article"
      }`}
      style={{
        top: `${position.top}px`,
        right: `${position.right}px`,

        // Prevent the badge from appearing at 0, 0
        // before its initial position is calculated.
        visibility: isPositionReady ? "visible" : "hidden",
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