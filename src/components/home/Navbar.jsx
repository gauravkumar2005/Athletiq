"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  {
    name: "Platform",
    href: "#platform",
    id: "platform",
    type: "section",
  },
  {
    name: "Features",
    href: "#features",
    id: "features",
    type: "section",
  },
  {
    name: "How It Works",
    href: "#how-it-works",
    id: "how-it-works",
    type: "section",
  },
  {
    name: "Organizations",
    href: "/organizations",
    id: "organizations",
    type: "route",
  },
  {
    name: "Integrations",
    href: "#integrations",
    id: "integrations",
    type: "section",
  },
  {
    name: "About",
    href: "#about",
    id: "about",
    type: "section",
  },
  {
    name: "Contact",
    href: "#contact",
    id: "contact",
    type: "section",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // ============================================================
  // ACTIVE SECTION DETECTION
  // ============================================================

  useEffect(() => {
    const sections = navLinks
      .filter((link) => link.type === "section")
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(
            visibleSections[0].target.id
          );
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  // ============================================================
  // ESCAPE KEY
  // ============================================================

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // ============================================================
  // PREVENT BACKGROUND SCROLL
  // ============================================================

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // ============================================================
  // CLOSE MENU
  // ============================================================

  function closeMenu() {
    setMenuOpen(false);
  }

  // ============================================================
  // SECTION CLICK
  // ============================================================

  function handleSectionClick(sectionId) {
    setActiveSection(sectionId);
    closeMenu();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#102A33] shadow-lg">

      {/* ======================================================
          NAVBAR CONTAINER
      ======================================================= */}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* ====================================================
            LOGO
        ===================================================== */}

        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Coach Inventory home"
          className="group flex items-center gap-2"
        >

          {/* Logo Icon */}

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1F4E5F] text-sm font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            CI
          </div>


          {/* Logo Text */}

          <div className="flex items-center">

            <span className="text-lg font-bold tracking-tight text-white">
              Coach
            </span>

            <span className="text-lg font-bold tracking-tight text-[#8BC4C4]">
              Inventory
            </span>

          </div>

        </Link>


        {/* ====================================================
            DESKTOP NAVIGATION
        ===================================================== */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >

          {navLinks.map((link) => {

            const isActive =
              link.type === "section" &&
              activeSection === link.id;

            /* ================= ROUTE LINK ================= */

            if (link.type === "route") {
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={closeMenu}
                  className="relative py-5 text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-white"
                >
                  {link.name}
                </Link>
              );
            }

            /* ================= SECTION LINK ================= */

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() =>
                  handleSectionClick(link.id)
                }
                className={`relative py-5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >

                {link.name}

                {/* Active Underline */}

                <span
                  className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-[#2E8B8B] transition-all duration-300 ${
                    isActive
                      ? "w-full"
                      : "w-0"
                  }`}
                />

              </a>
            );
          })}

        </nav>


        {/* ====================================================
            DESKTOP ACTIONS
        ===================================================== */}

        <div className="hidden items-center gap-4 md:flex">

          {/* Login */}

          <Link
            href="/login"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-300 transition-all duration-200 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/20"
          >
            Log in
          </Link>


          {/* Get Started */}

          <Link
            href="/register"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#102A33] shadow-sm transition-all duration-200 hover:bg-slate-100 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-[#102A33]"
          >
            Get Started
          </Link>

        </div>


        {/* ====================================================
            MOBILE MENU BUTTON
        ===================================================== */}

        <button
          type="button"
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() =>
            setMenuOpen(
              (previous) => !previous
            )
          }
          className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-all duration-200 hover:border-white/30 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20 md:hidden"
        >

          {/* First Line */}

          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              menuOpen
                ? "rotate-45"
                : "-translate-y-1.5"
            }`}
          />

          {/* Second Line */}

          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              menuOpen
                ? "-rotate-45"
                : "translate-y-1.5"
            }`}
          />

        </button>

      </div>


      {/* ======================================================
          MOBILE MENU
      ======================================================= */}

      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/10 bg-[#102A33] transition-all duration-300 ease-in-out md:hidden ${
          menuOpen
            ? "max-h-[600px] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >

        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-7xl px-6 py-5"
        >

          {/* ==================================================
              MOBILE LINKS
          =================================================== */}

          <div className="flex flex-col">

            {navLinks.map((link) => {

              const isActive =
                link.type === "section" &&
                activeSection === link.id;


              /* ================= ROUTE ================= */

              if (link.type === "route") {
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={closeMenu}
                    className="border-b border-white/10 py-4 text-sm font-medium text-slate-300 transition-all duration-200 hover:translate-x-1 hover:text-white"
                  >

                    <div className="flex items-center justify-between">

                      <span>
                        {link.name}
                      </span>

                      <span className="text-slate-500">
                        →
                      </span>

                    </div>

                  </Link>
                );
              }


              /* ================= SECTION ================= */

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() =>
                    handleSectionClick(link.id)
                  }
                  className={`border-b border-white/10 py-4 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "translate-x-1 text-white"
                      : "text-slate-300 hover:translate-x-1 hover:text-white"
                  }`}
                >

                  <div className="flex items-center justify-between">

                    <span>
                      {link.name}
                    </span>

                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2E8B8B]" />
                    )}

                  </div>

                </a>
              );
            })}

          </div>


          {/* ==================================================
              MOBILE ACTIONS
          =================================================== */}

          <div className="mt-5 flex flex-col gap-3">

            {/* Login */}

            <Link
              href="/login"
              onClick={closeMenu}
              className="rounded-lg border border-white/20 px-5 py-3 text-center text-sm font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              Log in
            </Link>


            {/* Get Started */}

            <Link
              href="/register"
              onClick={closeMenu}
              className="rounded-lg bg-white px-5 py-3 text-center text-sm font-semibold text-[#102A33] transition-all duration-200 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              Get Started
            </Link>

          </div>

        </nav>

      </div>

    </header>
  );
}