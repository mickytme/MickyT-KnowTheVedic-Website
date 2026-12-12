
"use client";

import { useState } from "react";
import Link from "next/link";

type Props = {
  locale: string;
  navigation: {
    home: string;
    library: string;
    philosophy: string;
    sciences: string;
    about: string;
    explore: string;
  };
};

export default function MobileNavigation({
  locale,
  navigation,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div className="mobile-navigation lg:hidden">

      {/* HAMBURGER BUTTON */}
      <button
        type="button"
        className="mobile-menu-button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        <span
          className={`menu-line line-one ${
            isOpen ? "active" : ""
          }`}
        />

        <span
          className={`menu-line line-two ${
            isOpen ? "active" : ""
          }`}
        />

        <span
          className={`menu-line line-three ${
            isOpen ? "active" : ""
          }`}
        />
      </button>

      {/* MOBILE MENU */}
      {isOpen && (
        <nav
          id="mobile-menu"
          className="mobile-menu-panel"
          aria-label="Mobile navigation"
        >
          <Link
            href={`/${locale}`}
            onClick={closeMenu}
          >
            {navigation.home}
          </Link>

          <Link
            href={`/${locale}/library`}
            onClick={closeMenu}
          >
            {navigation.library}
          </Link>

          <a
            href="#philosophy"
            onClick={closeMenu}
          >
            {navigation.philosophy}
          </a>

          <a
            href="#sciences"
            onClick={closeMenu}
          >
            {navigation.sciences}
          </a>

          <a
            href="#about"
            onClick={closeMenu}
          >
            {navigation.about}
          </a>

          <a
            href="#library"
            className="mobile-explore-link"
            onClick={closeMenu}
          >
            {navigation.explore}
          </a>
        </nav>
      )}

    </div>
  );
}