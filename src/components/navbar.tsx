"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  navItems: NavItem[];
}

const Navbar = ({ navItems }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const quizNavItem = { label: "Quiz", href: "/quiz" };
  const allNavItems = [...navItems, quizNavItem];

  return (
    <nav
      id="navbar"
      className={`navbar fixed top-0 left-0 right-0 z-50 py-4 px-6 ${isScrolled ? "scrolled" : ""}`}
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link
          href="#"
          className="font-display text-xl tracking-[0.18em] text-[var(--qb-parchment)]"
          aria-label="Maruf Hossain"
        >
          MH
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {allNavItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="qb-label hover:text-[var(--qb-parchment)] transition-colors duration-300"
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={handlePrint}
            className="qb-label hover:text-[var(--qb-parchment)] transition-colors duration-300 flex items-center gap-2"
          >
            <i className="fas fa-print text-[0.65rem]"></i>
            <span>Print</span>
          </button>
        </div>

        <button
          id="mobile-menu-button"
          className="md:hidden text-[var(--qb-parchment)] focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fas ${isMobileMenuOpen ? "fa-times" : "fa-bars"} text-lg`}></i>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`${
          isMobileMenuOpen ? "block" : "hidden"
        } md:hidden absolute top-full left-0 right-0 bg-[var(--qb-ink-elevated)] border-b border-[var(--qb-line)]`}
      >
        <div className="container mx-auto py-5 px-6 flex flex-col gap-4">
          {allNavItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="qb-label hover:text-[var(--qb-parchment)] py-1"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={handlePrint}
            className="qb-label hover:text-[var(--qb-parchment)] py-1 flex items-center gap-2 text-left"
          >
            <i className="fas fa-print text-[0.65rem]"></i>
            <span>Print</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
