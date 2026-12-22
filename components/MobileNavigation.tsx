"use client";

import { useState } from "react";
import Link from "next/link";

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
// COMPONENT PROPS
// ==========================================

type Props = {
  locale: string;
  navigation: NavigationLabels;
};

// ==========================================
// MOBILE NAVIGATION
// ==========================================

export default function MobileNavigation({ locale, navigation }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  // ==========================================
  // CLOSE MENU
  // ==========================================

  const closeMenu = () => {
    setIsOpen(false);
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="mobile-navigation lg:hidden">
      {/* ========================================
          HAMBURGER BUTTON
      ======================================== */}

      <button
        type="button"
        className="mobile-menu-button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        <span className={`menu-line line-one ${isOpen ? "active" : ""}`} />

        <span className={`menu-line line-two ${isOpen ? "active" : ""}`} />

        <span className={`menu-line line-three ${isOpen ? "active" : ""}`} />
      </button>

      {/* ========================================
          MOBILE MENU
      ======================================== */}

      {isOpen && (
        <nav
          id="mobile-menu"
          className="mobile-menu-panel"
          aria-label="Mobile navigation"
        >
          <Link href={`/${locale}`} onClick={closeMenu}>
            {navigation.home}
          </Link>

          <Link
            href={`/${locale}/library`}
            aria-current="page"
            onClick={closeMenu}
          >
            {navigation.library}
          </Link>

          <Link href={`/${locale}#philosophy`} onClick={closeMenu}>
            {navigation.philosophy}
          </Link>

          <Link href={`/${locale}#sciences`} onClick={closeMenu}>
            {navigation.sciences}
          </Link>

          <Link href={`/${locale}#about`} onClick={closeMenu}>
            {navigation.about}
          </Link>

          <Link
            href={`/${locale}/library`}
            className="mobile-explore-link"
            onClick={closeMenu}
          >
            {navigation.explore}
          </Link>
        </nav>
      )}
    </div>
  );
}
