import { useEffect, useState } from "react";

const links = [
  { label: "Product", href: "#product" },
  { label: "Solutions", href: "#solutions" },
  { label: "Resources", href: "#resources" },
  { label: "Pricing", href: "#pricing" },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.25 10h11.5m-5-5 5 5-5 5" />
    </svg>
  );
}

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 2.5 22 14l11.5 4-11.5 4L18 33.5 14 22l-11.5-4L14 14l4-11.5Z" />
      <circle cx="18" cy="18" r="3.1" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="Northstar home" onClick={closeMenu}>
          <BrandMark />
          <span>northstar</span>
        </a>

        <button
          className={`menu-toggle${menuOpen ? " menu-toggle-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav
          className={`navigation${menuOpen ? " navigation-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <div className="mobile-menu-top">
            <a className="brand brand-light" href="#home" onClick={closeMenu}>
              <BrandMark />
              <span>northstar</span>
            </a>
            <button
              className="menu-close"
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            >
              <CloseIcon />
            </button>
          </div>
          <div className="nav-links">
            {links.map(({ label, href }) => (
              <a className="nav-link" href={href} key={label} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </div>
          <a className="account-button" href="#create-account" onClick={closeMenu}>
            Create Account
            <ArrowIcon />
          </a>
        </nav>
      </div>
      <button
        className={`menu-backdrop${menuOpen ? " backdrop-visible" : ""}`}
        type="button"
        aria-label="Close navigation menu"
        tabIndex={menuOpen ? 0 : -1}
        onClick={closeMenu}
      />
    </header>
  );
}

function App() {
  return (
    <div className="page" id="home">
      <Navbar />
      <main className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            A clearer way forward
          </div>
          <h1>
            Make room for
            <br />
            <span>what&apos;s next.</span>
          </h1>
          <p>
            Big ideas need a little direction. Bring your plans, people, and
            possibilities together in one calm, clear space.
          </p>
          <a className="hero-button" href="#get-started">
            Find your direction
            <ArrowIcon />
          </a>
          <div className="social-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>J</span>
              <span>M</span>
              <span>A</span>
              <span>R</span>
            </div>
            <span>Good things start with a first step.</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract illustration of a compass">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-inner" />
          <div className="art-glow" />
          <div className="compass-card">
            <div className="compass-topline">
              <span>YOUR NORTH</span>
              <span className="live-dot" />
            </div>
            <div className="compass-graphic">
              <span className="compass-label compass-label-n">N</span>
              <span className="compass-label compass-label-e">E</span>
              <span className="compass-label compass-label-s">S</span>
              <span className="compass-label compass-label-w">W</span>
              <div className="compass-ring">
                <div className="compass-needle">
                  <span />
                  <span />
                </div>
                <div className="compass-center" />
              </div>
            </div>
            <div className="compass-caption">
              <span>Stay curious</span>
              <span className="caption-line" />
              <span>Move with purpose</span>
            </div>
          </div>
          <div className="floating-note note-top">
            <span className="note-icon note-sun">✳</span>
            <span>Find your focus</span>
          </div>
          <div className="floating-note note-bottom">
            <span className="note-icon note-check">✓</span>
            <span>One step at a time</span>
          </div>
          <span className="sparkle sparkle-one">✳</span>
          <span className="sparkle sparkle-two">✦</span>
        </div>
        <div className="hero-footer">
          <span>LESS NOISE. MORE NORTH.</span>
          <span>01 — 04</span>
        </div>
      </main>
    </div>
  );
}

export default App;
