import { useState, useRef, useEffect } from "react";
import studioLogo from "@/imports/Untitled-1.png";
import Portfolio, { getPortfolioRoute } from "./Portfolio";
import ClientHome from "./ClientHome";

// ─── Email config ────────────────────────────────────────────────────────────
// To activate form submissions:
// 1. Go to https://web3forms.com
// 2. Enter studiodesk21@gmail.com → click "Create Access Key"
// 3. Copy the key from your inbox and paste it below
const WEB3FORMS_ACCESS_KEY = "9da18754-e1a4-4326-ba5e-a355d8ee7bdf";
// ─────────────────────────────────────────────────────────────────────────────

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Packages", href: "#plans" },
  { label: "Process", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function NavLink({ href, label, current }: { href: string; label: string; current?: boolean }) {
  return (
    <a
      href={href}
      aria-current={current ? "page" : undefined}
      className="relative inline-flex min-h-11 items-center whitespace-nowrap text-caption font-semibold text-[#242424] group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e452d]"
    >
      {label}
      <span
        className={`absolute left-0 right-0 bottom-1.5 h-px bg-[#e8754f] origin-left motion-safe:transition-transform duration-300 group-hover:scale-x-100 ${current ? "scale-x-100" : "scale-x-0"}`}
      />
    </a>
  );
}

export default function App() {
  const portfolioRoute = getPortfolioRoute(window.location.pathname);
  const homeHref = (anchor: string) => portfolioRoute ? `/${anchor}` : anchor;
  useEffect(() => {
    document.title = portfolioRoute
      ? `${portfolioRoute.project?.title ?? "Selected Works"} | StudioDesk`
      : "StudioDesk | Architect-Led Design & Construction";
  }, [portfolioRoute?.project]);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuTrigger.current?.focus();
      }
    }
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [menuOpen]);

  return (
    <div className="bg-[#f8f4ef] font-sans text-copy text-[#242424]">

      {/* HEADER */}
      <header className="w-full border-b border-[#ded4ca] bg-[#f8f4ef]/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-[76px] flex items-center justify-between gap-4">
          <a href={homeHref("#home")} className="inline-flex min-h-11 shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e452d]">
            <img src={studioLogo} alt="StudioDesk" className="h-10 w-auto" />
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navLinks.map(l => <NavLink key={l.href} href={l.href.startsWith("#") ? homeHref(l.href) : l.href} label={l.label} current={!!portfolioRoute && l.href === "/portfolio"} />)}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={homeHref("#contact")}
              className="hidden min-h-11 items-center justify-center bg-[#e8754f] px-4 py-3 text-sm font-bold text-[#242424] hover:bg-[#242424] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e452d] sm:inline-flex"
            >
              Discuss Your Project
            </a>
            <button
              type="button"
              ref={menuTrigger}
              onClick={() => setMenuOpen(open => !open)}
              className="lg:hidden w-11 h-11 inline-flex items-center justify-center border border-[#242424] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e452d]"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-navigation" : undefined}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                {menuOpen
                  ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                  : <><line x1="4" y1="8" x2="20" y2="8" /><line x1="4" y1="16" x2="20" y2="16" /></>}
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Main navigation" className="lg:hidden max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[#ded4ca] px-5 py-6 bg-[#f8f4ef] flex flex-col gap-1">
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href.startsWith("#") ? homeHref(l.href) : l.href}
                aria-current={portfolioRoute && l.href === "/portfolio" ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className="min-h-11 py-3 text-caption font-semibold aria-[current=page]:text-[#9e452d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e452d]"
              >
                {l.label}
              </a>
            ))}
            <a
              href={homeHref("#contact")}
              onClick={() => setMenuOpen(false)}
              className="mt-4 min-h-11 w-full bg-[#e8754f] px-3 py-3 text-center text-sm font-bold text-[#242424] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e452d]"
            >
              Discuss Your Project
            </a>
          </nav>
        )}
      </header>

      <main>
        {portfolioRoute ? <Portfolio route={portfolioRoute} /> : <ClientHome accessKey={WEB3FORMS_ACCESS_KEY} />}
      </main>

      {/* FOOTER */}
      <footer className="w-full bg-[#171717] text-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12 grid md:grid-cols-[1.2fr_.8fr_.8fr] gap-10">
          <div>
            <img src={studioLogo} alt="StudioDesk" className="h-10 w-auto brightness-0 invert" />
            <p className="mt-5 max-w-xs font-display text-subheading text-[#e7ddd4]">
              Architect-led design and construction for homes and commercial spaces.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-y-3 text-caption">
            {navLinks.map(l => (
              <a key={l.href} href={l.href.startsWith("#") ? homeHref(l.href) : l.href} className="hover:underline">{l.label}</a>
            ))}
          </nav>
          <div className="text-caption leading-7">
            <a href="mailto:studiodesk21@gmail.com" className="block hover:underline">studiodesk21@gmail.com</a>
            <a href="tel:8074549485" className="block hover:underline">+91 80745 49485</a>
            <div className="flex gap-4 mt-4">
              <a href="https://www.instagram.com/studio_desk_21?igsi=am9udjZ6bHdwa2lw" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Instagram</a>
              <a href="https://www.linkedin.com/in/studio-desk-860b4a42a" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <p className="max-w-7xl mx-auto px-5 lg:px-8 py-5 text-sm text-[#d4c9bf]">
            © {new Date().getFullYear()} StudioDesk. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
