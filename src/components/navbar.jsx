
import { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar({
  cvHref = "/CV.pdf",
  cvFileName = "Roselyne-Momanyi-CV.pdf",
}) {
  const [loaded, setLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const downloadTimer = useRef(null);

  useEffect(() => {
    const entranceTimer = window.setTimeout(() => setLoaded(true), 40);
    const updateScrollState = () => setScrolled(window.scrollY > 12);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      window.clearTimeout(entranceTimer);
      window.clearTimeout(downloadTimer.current);
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleDownload = () => {
    if (downloading) return;

    setDownloading(true);

    downloadTimer.current = window.setTimeout(() => {
      setDownloading(false);
    }, 1500);
  };

  return (
    <>
      <header
        className={`ros-nav-shell${loaded ? " is-loaded" : ""}${
          scrolled ? " is-scrolled" : ""
        }`}
      >
        <nav className="ros-nav" aria-label="Primary navigation">
          <NavLink
            className="ros-brand"
            to="/"
            aria-label="Roselynne — Home"
            onClick={closeMenu}
          >
            <span className="ros-brand-mark" aria-hidden="true">R</span>
            <span>Roselynne<span className="ros-brand-period">.</span></span>
          </NavLink>

          <button
            className={`ros-menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="ros-nav-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span className="visually-hidden">Menu</span>
          </button>

          <div
            className={`ros-nav-content${menuOpen ? " is-open" : ""}`}
            id="ros-nav-links"
          >
            <ul className="ros-nav-list">
              {links.map((link, index) => (
                <li
                  className="ros-nav-item"
                  key={link.to}
                  style={{ "--item-index": index }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `ros-nav-link${isActive ? " is-active" : ""}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <a
              className={`ros-cv-button${downloading ? " is-downloading" : ""}`}
              href={cvHref}
              download={cvFileName}
              onClick={handleDownload}
              aria-busy={downloading}
            >
              {downloading ? (
                <>
                  <span className="ros-download-spinner" aria-hidden="true" />
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <span>Download CV</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="ros-download-icon"
                  >
                    <path
                      d="M10 2.75v9.5m0 0 3.5-3.5M10 12.25l-3.5-3.5M3.75 13.5v2.75h12.5V13.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </>
              )}
            </a>
          </div>
        </nav>
      </header>

      <style>{`
        .ros-nav-shell {
          --ros-black: #111318;
          --ros-white: #ffffff;
          --ros-blue: #3268f5;
          --ros-amber: #f1b94d;
          position: fixed;
          z-index: 1000;
          top: 20px;
          left: 50%;
          width: min(1180px, calc(100% - 48px));
          opacity: 0;
          transform: translate(-50%, -18px);
          transition: opacity 520ms ease, transform 520ms cubic-bezier(.2,.7,.2,1), top 240ms ease;
        }

        .ros-nav-shell.is-loaded {
          opacity: 1;
          transform: translate(-50%, 0);
        }

        .ros-nav-shell.is-scrolled { top: 12px; }

        .ros-nav {
          min-height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          padding: 10px 14px 10px 18px;
          color: var(--ros-black);
          background: rgba(255, 255, 255, .94);
          border: 1px solid rgba(17, 19, 24, .08);
          border-radius: 18px;
          box-shadow: 0 10px 36px rgba(17, 19, 24, .08);
          backdrop-filter: blur(18px) saturate(150%);
          -webkit-backdrop-filter: blur(18px) saturate(150%);
          transition: box-shadow 260ms ease, border-color 260ms ease, background 260ms ease;
        }

        .ros-nav-shell.is-scrolled .ros-nav {
          border-color: rgba(17, 19, 24, .12);
          box-shadow: 0 14px 40px rgba(17, 19, 24, .13);
        }

        .ros-brand {
          display: inline-flex;
          flex: 0 0 auto;
          align-items: center;
          gap: 10px;
          color: var(--ros-black);
          font-family: Inter, "Segoe UI", sans-serif;
          font-size: 1.08rem;
          font-weight: 750;
          letter-spacing: -.045em;
          text-decoration: none;
          transition: transform 220ms ease, color 220ms ease;
        }

        .ros-brand:hover { transform: translateY(-1px); }

        .ros-brand:focus-visible,
        .ros-nav-link:focus-visible,
        .ros-cv-button:focus-visible,
        .ros-menu-toggle:focus-visible {
          outline: 3px solid rgba(50, 104, 245, .38);
          outline-offset: 4px;
        }

        .ros-brand-mark {
          display: grid;
          width: 34px;
          height: 34px;
          place-items: center;
          color: var(--ros-white);
          background: var(--ros-black);
          border-radius: 11px;
          font-family: Georgia, serif;
          font-size: 1.05rem;
          font-style: italic;
          font-weight: 700;
          letter-spacing: -.06em;
          transition: background 220ms ease, transform 220ms ease;
        }

        .ros-brand:hover .ros-brand-mark {
          background: var(--ros-blue);
          transform: rotate(-5deg);
        }

        .ros-brand-period { color: var(--ros-blue); }

        .ros-nav-content {
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: flex-end;
          gap: clamp(20px, 3vw, 46px);
        }

        .ros-nav-list {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(4px, 1.2vw, 20px);
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .ros-nav-item {
          opacity: 0;
          transform: translateY(-7px);
          transition: opacity 440ms ease, transform 440ms cubic-bezier(.2,.7,.2,1);
          transition-delay: calc(var(--item-index, 0) * 55ms + 100ms);
        }

        .ros-nav-shell.is-loaded .ros-nav-item {
          opacity: 1;
          transform: translateY(0);
        }

        .ros-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          min-height: 42px;
          padding: 0 9px;
          color: #565b66;
          font-family: Inter, "Segoe UI", sans-serif;
          font-size: .9rem;
          font-weight: 550;
          text-decoration: none;
          transition: color 200ms ease, transform 200ms ease;
        }

        .ros-nav-link::after {
          position: absolute;
          right: 9px;
          bottom: 5px;
          left: 9px;
          height: 2px;
          content: "";
          background: var(--ros-blue);
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 240ms cubic-bezier(.2,.7,.2,1);
        }

        .ros-nav-link:hover,
        .ros-nav-link.is-active { color: var(--ros-black); }

        .ros-nav-link:hover { transform: translateY(-2px); }

        .ros-nav-link:hover::after,
        .ros-nav-link.is-active::after { transform: scaleX(1); }

        .ros-nav-link.is-active { font-weight: 700; }

        .ros-cv-button {
          display: inline-flex;
          flex: 0 0 auto;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 46px;
          padding: 0 17px;
          color: var(--ros-white);
          background: var(--ros-black);
          border: 1px solid var(--ros-black);
          border-radius: 12px;
          font-family: Inter, "Segoe UI", sans-serif;
          font-size: .88rem;
          font-weight: 650;
          text-decoration: none;
          white-space: nowrap;
          transition: background 220ms ease, border-color 220ms ease, transform 220ms ease, box-shadow 220ms ease;
        }

        .ros-cv-button:hover {
          background: var(--ros-blue);
          border-color: var(--ros-blue);
          box-shadow: 0 7px 18px rgba(50, 104, 245, .23);
          transform: translateY(-2px);
        }

        .ros-cv-button.is-downloading {
          cursor: wait;
          pointer-events: none;
        }

        .ros-download-spinner {
          width: 17px;
          height: 17px;
          border: 2px solid rgba(255, 255, 255, .35);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: ros-spin .7s linear infinite;
        }

        @keyframes ros-spin {
          to { transform: rotate(360deg); }
        }

        .ros-download-icon {
          width: 18px;
          height: 18px;
          transition: transform 220ms ease;
        }

        .ros-cv-button:hover .ros-download-icon { transform: translateY(2px); }

        .ros-menu-toggle {
          display: none;
          width: 44px;
          height: 44px;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 5px;
          padding: 0;
          color: var(--ros-black);
          background: transparent;
          border: 0;
          border-radius: 10px;
          cursor: pointer;
        }

        .ros-menu-toggle > span:not(.visually-hidden) {
          display: block;
          width: 20px;
          height: 2px;
          background: currentColor;
          border-radius: 2px;
          transition: transform 220ms ease, opacity 180ms ease;
        }

        .ros-menu-toggle.is-open > span:nth-child(1) { transform: translateY(3.5px) rotate(45deg); }
        .ros-menu-toggle.is-open > span:nth-child(2) { transform: translateY(-3.5px) rotate(-45deg); }
        .ros-menu-toggle.is-open > span:nth-child(3) { display: none; }

        .visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          clip-path: inset(50%);
        }

        @media (max-width: 860px) {
          .ros-nav-shell { top: 14px; width: calc(100% - 32px); }
          .ros-nav-shell.is-scrolled { top: 8px; }
          .ros-nav { min-height: 64px; padding: 8px 10px 8px 15px; }
          .ros-menu-toggle { display: inline-flex; margin-left: auto; }

          .ros-nav-content {
            position: absolute;
            top: calc(100% + 10px);
            right: 0;
            left: 0;
            display: flex;
            align-items: stretch;
            flex-direction: column;
            gap: 14px;
            padding: 12px;
            background: rgba(255, 255, 255, .97);
            border: 1px solid rgba(17, 19, 24, .08);
            border-radius: 16px;
            box-shadow: 0 16px 38px rgba(17, 19, 24, .12);
            backdrop-filter: blur(18px) saturate(150%);
            -webkit-backdrop-filter: blur(18px) saturate(150%);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transform: translateY(-7px) scale(.99);
            transform-origin: top center;
            transition: opacity 180ms ease, transform 220ms ease, visibility 180ms ease;
          }

          .ros-nav-content.is-open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0) scale(1);
          }

          .ros-nav-list { align-items: stretch; flex-direction: column; gap: 2px; }
          .ros-nav-item { opacity: 1; transform: none; transition: none; }
          .ros-nav-link { display: flex; min-height: 46px; padding: 0 12px; border-radius: 9px; }
          .ros-nav-link::after { right: auto; bottom: 7px; left: 12px; width: 24px; }
          .ros-nav-link:hover { background: rgba(50, 104, 245, .06); transform: none; }
          .ros-cv-button { width: 100%; min-height: 48px; }
        }

        @media (max-width: 380px) {
          .ros-nav-shell { width: calc(100% - 20px); }
          .ros-nav { min-height: 60px; }
          .ros-brand { font-size: 1rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .ros-nav-shell,
          .ros-nav,
          .ros-brand,
          .ros-brand-mark,
          .ros-nav-item,
          .ros-nav-link,
          .ros-nav-link::after,
          .ros-cv-button,
          .ros-download-icon,
          .ros-menu-toggle > span:not(.visually-hidden),
          .ros-nav-content,
          .ros-download-spinner {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }

          .ros-nav-shell { opacity: 1; transform: translate(-50%, 0); }
          .ros-nav-item { opacity: 1; transform: none; }
        }
      `}</style>
    </>
  );
}
