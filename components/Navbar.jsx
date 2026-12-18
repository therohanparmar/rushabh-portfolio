"use client";
import { useEffect, useRef, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import ThemeToggle from "./ThemeToggle";
import content, { site } from "@/lib/content";

const ids = content.nav.map((n) => n.href.slice(1));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(ids[0]);
  const menuButton = useRef(null);
  const firstLink = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy: highlight the section nearest the top of the viewport.
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const close = () => {
    setOpen(false);
    menuButton.current?.focus();
  };

  // Mobile drawer: Escape closes, focus moves in on open and back on close.
  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Soft colour glow behind the header (replaces a background image). */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-72 dark:hidden" aria-hidden="true">
        <div className="absolute -top-24 left-[15%] h-56 w-[40%] rounded-full bg-teal-200/50 blur-3xl" />
        <div className="absolute -top-24 right-[10%] h-56 w-[35%] rounded-full bg-amber-100/70 blur-3xl" />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-canvas/80 shadow-sm backdrop-blur-lg" : ""
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 lg:px-8 xl:px-[8%]">
          <a href="#home" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {site.firstName}
            <span className="text-brand">.</span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul
              className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 lg:gap-2 ${
                scrolled ? "" : "border border-line bg-surface/70 shadow-sm"
              }`}
            >
              {content.nav.map(({ label, href }) => {
                const isActive = active === href.slice(1);
                return (
                  <li key={href}>
                    <a
                      href={href}
                      aria-current={isActive ? "true" : undefined}
                      className={`block rounded-full px-4 py-1.5 text-sm transition-colors ${
                        isActive ? "bg-brand font-medium text-brand-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href={content.navCta.href}
              className="hidden items-center rounded-full border border-brand px-5 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-brand-ink lg:flex"
            >
              {content.navCta.label}
            </a>
            <button
              ref={menuButton}
              type="button"
              className="grid h-10 w-10 place-items-center md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <FaBars className="text-2xl" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile side drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/30 transition-opacity md:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={close}
        aria-hidden="true"
      />
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        inert={!open}
        className={`fixed bottom-0 right-0 top-0 z-50 w-64 bg-surface px-10 py-20 shadow-xl transition-transform duration-500 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button type="button" className="absolute right-6 top-6" onClick={close} aria-label="Close menu">
          <FaXmark className="text-2xl" aria-hidden="true" />
        </button>
        <ul className="flex flex-col gap-4">
          {content.nav.map(({ label, href }, i) => (
            <li key={href}>
              <a
                ref={i === 0 ? firstLink : undefined}
                href={href}
                onClick={() => setOpen(false)}
                className={active === href.slice(1) ? "font-semibold text-brand" : ""}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
