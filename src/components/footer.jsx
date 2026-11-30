import { FaWhatsapp, FaEnvelope, FaGithub, FaLinkedin, FaInstagram, FaArrowUp } from "react-icons/fa";

const EMAIL = "roselyne.dev@gmail.com"; // replace with real address
const WHATSAPP_NUMBER = "254712345678"; // replace with real number, digits only
const WHATSAPP_DISPLAY = "+254 712 345 678";

const socials = [
  { icon: FaGithub, href: "https://github.com/roselynee", label: "GitHub" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/roselynee", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://instagram.com/roselynee", label: "Instagram" },
];

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <footer className="rp-footer">
        <div className="rp-footer-glow" aria-hidden="true" />

        <div className="rp-footer-inner">
          <div className="rp-footer-col rp-footer-brand">
            <h3 className="rp-footer-name">Roselyne</h3>
            <p className="rp-footer-tag">Building clean, thoughtful web experiences.</p>
            <div className="rp-footer-socials">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rp-footer-social-icon"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="rp-footer-col">
            <h4 className="rp-footer-heading">Quick Links</h4>
            <ul className="rp-footer-links">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <a href={l.to}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rp-footer-col">
            <h4 className="rp-footer-heading">Get In Touch</h4>
            <ul className="rp-footer-links">
              <li>
                <a href={`mailto:${EMAIL}`} className="rp-footer-contact-link">
                  <FaEnvelope /> {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rp-footer-contact-link"
                >
                  <FaWhatsapp /> {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="rp-footer-bottom">
          <p>
            &copy; {year} Roselyne. Developed by <span>Roselyne</span>.
          </p>
          <button
            type="button"
            className="rp-footer-top-btn"
            onClick={scrollTop}
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>
        </div>
      </footer>

      <style>{`
        .rp-footer {
          position: relative;
          margin-top: 120px;
          padding: 70px 8vw 26px;
          background: #10231a;
          color: rgba(255,255,255,0.85);
          overflow: hidden;
        }

        .rp-footer-glow {
          position: absolute;
          top: -140px;
          left: 50%;
          transform: translateX(-50%);
          width: 480px;
          height: 280px;
          background: radial-gradient(closest-side, rgba(124,181,24,0.35), transparent);
          filter: blur(10px);
          pointer-events: none;
        }

        .rp-footer-inner {
          position: relative;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1.2fr;
          gap: 40px;
          max-width: 1100px;
          margin: 0 auto;
          padding-bottom: 40px;
          border-bottom: 1px solid rgba(255,255,255,0.12);
        }

        .rp-footer-name {
          font-family: "Playfair Display", serif;
          font-size: 1.8rem;
          margin: 0 0 10px;
          color: var(--sunlight-gold, #f4c430);
        }

        .rp-footer-tag {
          margin: 0 0 18px;
          font-size: 0.92rem;
          line-height: 1.6;
          color: rgba(255,255,255,0.65);
          max-width: 30ch;
        }

        .rp-footer-socials { display: flex; gap: 14px; }

        .rp-footer-social-icon {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.25);
          color: #fff;
          text-decoration: none;
          transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
        }
        .rp-footer-social-icon:hover {
          transform: translateY(-4px);
          background: var(--sky-turquoise, #3fd9d0);
          color: #0f0f0f;
          box-shadow: 0 6px 18px rgba(63,217,208,0.4);
        }

        .rp-footer-heading {
          font-family: "Poppins", sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.06em;
          margin: 0 0 16px;
          color: #fff;
        }

        .rp-footer-links { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        .rp-footer-links a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-size: 0.92rem;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: color 0.25s ease;
        }
        .rp-footer-links a:hover { color: var(--apple-green, #7cb518); }

        .rp-footer-contact-link svg { flex-shrink: 0; }

        .rp-footer-bottom {
          position: relative;
          max-width: 1100px;
          margin: 22px auto 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.55);
        }
        .rp-footer-bottom span { color: var(--sunlight-gold, #f4c430); }

        .rp-footer-top-btn {
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: none;
          background: rgba(255,255,255,0.1);
          color: #fff;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.3s ease;
        }
        .rp-footer-top-btn:hover {
          background: var(--apple-green, #7cb518);
          transform: translateY(-3px);
        }

        @media (max-width: 760px) {
          .rp-footer-inner { grid-template-columns: 1fr; gap: 30px; }
          .rp-footer-bottom { flex-direction: column; gap: 14px; text-align: center; }
        }
      `}</style>
    </>
  );
}