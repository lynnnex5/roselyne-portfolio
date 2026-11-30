
import React from "react";

const myEmail = "roselynemomanyi66@gmail.com";
const myPhone = "+254 742725968";
const whatsappNumber = "254742725968";
const github = "https://github.com/lynnnex5";
const linkedin = "https://linkedin.com/in/YOUR_USERNAME";
const myLocation = "Kenya";

const emailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${myEmail}`;

const contacts = [
  {
    icon: "✉",
    title: "Email",
    subtitle: "Let's talk",
    value: myEmail,
    description: "For opportunities, collaborations, projects or just a conversation.",
    link: emailLink,
    button: "Send me an email",
    color: "green",
  },
  {
    icon: "☎",
    title: "Phone",
    subtitle: "Give me a call",
    value: myPhone,
    description: "Feel free to reach out directly whenever you need to.",
    link: `tel:${myPhone.replace(/\s/g, "")}`,
    button: "Call me",
    color: "gold",
  },
  {
    icon: "◉",
    title: "WhatsApp",
    subtitle: "Let's chat",
    value: "Available on WhatsApp",
    description: "For a quick conversation, questions or a simple hello.",
    link: `https://wa.me/${whatsappNumber}`,
    button: "Chat with me",
    color: "turquoise",
  },
  {
    icon: "⌘",
    title: "GitHub",
    subtitle: "Explore my work",
    value: "My coding projects",
    description: "Take a look at my repositories, projects and coding journey.",
    link: github,
    button: "Explore GitHub",
    color: "lavender",
  },
  {
    icon: "in",
    title: "LinkedIn",
    subtitle: "Connect professionally",
    value: "Let's connect",
    description: "Connect with me professionally and explore opportunities.",
    link: linkedin,
    button: "Visit LinkedIn",
    color: "green",
  },
];

export default function Contact() {
  return (
    <div className="contact-page">
      <style>{`
        .contact-page {
          --apple-green: #7cb518;
          --sunlight-gold: #f4c430;
          --sky-turquoise: #3fd9d0;
          --lavender: #CEA2FD;
          --white: #ffffff;

          position: relative;
          min-height: 100vh;
          overflow: hidden;
          padding: 70px 7% 90px;
          color: white;
          font-family: inherit;

          /* CORRECTED GRADIENT COLORS */
          background:
            radial-gradient(ellipse at 5% 5%, rgba(206,162,253,0.38), transparent 48%),
            radial-gradient(ellipse at 95% 10%, rgba(63,217,208,0.34), transparent 45%),
            radial-gradient(ellipse at 75% 85%, rgba(124,181,24,0.20), transparent 42%),
            radial-gradient(ellipse at 10% 90%, rgba(244,196,48,0.25), transparent 45%),
            linear-gradient(120deg, #34303b 0%, #30373a 50%, #263536 100%);
        }

        .contact-page * {
          box-sizing: border-box;
        }

        .contact-page a {
          text-decoration: none;
        }

        .contact-glow {
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.14;
          pointer-events: none;
        }

        .contact-glow-one {
          background: var(--lavender);
          top: 15%;
          left: -150px;
        }

        .contact-glow-two {
          background: var(--sky-turquoise);
          bottom: 5%;
          right: -150px;
        }

        .contact-main {
          max-width: 1150px;
          margin: auto;
          position: relative;
          z-index: 1;
        }

        .contact-hero {
          text-align: center;
          padding: 30px 20px 65px;
        }

        .contact-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 18px;
          border: 1px solid rgba(124,181,24,0.4);
          background: rgba(124,181,24,0.10);
          color: var(--apple-green);
          border-radius: 50px;
          font-size: 12px;
          letter-spacing: 3px;
          font-weight: 700;
          margin-bottom: 28px;
        }

        .contact-pill-dot {
          width: 8px;
          height: 8px;
          background: var(--apple-green);
          border-radius: 50%;
          box-shadow: 0 0 12px var(--apple-green);
        }

        .contact-hero h1 {
          font-size: clamp(45px, 7vw, 85px);
          line-height: 1.08;
          font-weight: 800;
          margin: 0 0 25px;
          color: white;
          letter-spacing: -3px;
        }

        .contact-gradient-text {
          background: linear-gradient(
            90deg,
            var(--apple-green),
            var(--sunlight-gold),
            var(--sky-turquoise),
            var(--lavender)
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: contactGradient 6s linear infinite;
        }

        @keyframes contactGradient {
          to {
            background-position: 200% center;
          }
        }

        .contact-hero p {
          max-width: 650px;
          margin: auto;
          color: rgba(255,255,255,0.85);
          font-size: 17px;
          line-height: 1.9;
        }

        .contact-hero .contact-highlight {
          display: block;
          margin-top: 20px;
          color: rgba(255,255,255,0.92);
          font-size: 14px;
        }

        .contact-section-heading {
          margin-bottom: 30px;
        }

        .contact-section-heading .small-label {
          color: var(--sky-turquoise);
          font-size: 12px;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .contact-section-heading h2 {
          color: white;
          font-size: clamp(28px, 4vw, 42px);
          margin: 12px 0;
          font-weight: 750;
        }

        .contact-section-heading p {
          color: rgba(255,255,255,0.85);
          line-height: 1.8;
          margin: 0;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .contact-card {
          position: relative;
          min-height: 270px;
          padding: 28px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(255,255,255,0.25);
          background: rgba(255,255,255,0.10);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 22px;
          transition: transform 0.35s ease, border-color 0.35s ease,
                      background 0.35s ease, box-shadow 0.35s ease;
        }

        .contact-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          opacity: 0.8;
        }

        .contact-card.green::before {
          background: linear-gradient(90deg, var(--apple-green), transparent);
        }

        .contact-card.gold::before {
          background: linear-gradient(90deg, var(--sunlight-gold), transparent);
        }

        .contact-card.turquoise::before {
          background: linear-gradient(90deg, var(--sky-turquoise), transparent);
        }

        .contact-card.lavender::before {
          background: linear-gradient(90deg, var(--lavender), transparent);
        }

        .contact-card:hover {
          transform: translateY(-8px);
          border-color: rgba(255,255,255,0.45);
          background: rgba(255,255,255,0.17);
        }

        .contact-card.green:hover {
          box-shadow: 0 15px 40px rgba(124,181,24,0.15);
        }

        .contact-card.gold:hover {
          box-shadow: 0 15px 40px rgba(244,196,48,0.15);
        }

        .contact-card.turquoise:hover {
          box-shadow: 0 15px 40px rgba(63,217,208,0.15);
        }

        .contact-card.lavender:hover {
          box-shadow: 0 15px 40px rgba(206,162,253,0.15);
        }

        .contact-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 23px;
        }

        .contact-icon {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          font-size: 23px;
          font-weight: 700;
        }

        .green .contact-icon {
          color: var(--apple-green);
          background: rgba(124,181,24,0.15);
          border: 1px solid rgba(124,181,24,0.3);
        }

        .gold .contact-icon {
          color: var(--sunlight-gold);
          background: rgba(244,196,48,0.15);
          border: 1px solid rgba(244,196,48,0.3);
        }

        .turquoise .contact-icon {
          color: var(--sky-turquoise);
          background: rgba(63,217,208,0.15);
          border: 1px solid rgba(63,217,208,0.3);
        }

        .lavender .contact-icon {
          color: var(--lavender);
          background: rgba(206,162,253,0.15);
          border: 1px solid rgba(206,162,253,0.3);
        }

        .contact-card-arrow {
          color: rgba(255,255,255,0.6);
          font-size: 20px;
          transition: transform 0.3s ease;
        }

        .contact-card:hover .contact-card-arrow {
          transform: translate(4px, -4px);
          color: white;
        }

        .contact-card h3 {
          margin: 0 0 8px;
          font-size: 21px;
          color: white;
        }

        .contact-card .contact-subtitle {
          margin: 0 0 12px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .green .contact-subtitle {
          color: var(--apple-green);
        }

        .gold .contact-subtitle {
          color: var(--sunlight-gold);
        }

        .turquoise .contact-subtitle {
          color: var(--sky-turquoise);
        }

        .lavender .contact-subtitle {
          color: var(--lavender);
        }

        .contact-card .contact-value {
          color: rgba(255,255,255,0.95);
          font-size: 14px;
          font-weight: 600;
          word-break: break-word;
          margin-bottom: 12px;
        }

        .contact-card .contact-description {
          color: rgba(255,255,255,0.78);
          font-size: 13px;
          line-height: 1.75;
          margin: 0 0 22px;
        }

        .contact-card-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: auto;
          width: fit-content;
          font-size: 13px;
          font-weight: 700;
          color: white;
          transition: gap 0.3s ease;
        }

        .contact-card:hover .contact-card-button {
          gap: 13px;
        }

        .green .contact-card-button {
          color: var(--apple-green);
        }

        .gold .contact-card-button {
          color: var(--sunlight-gold);
        }

        .turquoise .contact-card-button {
          color: var(--sky-turquoise);
        }

        .lavender .contact-card-button {
          color: var(--lavender);
        }

        .contact-card-button span {
          font-size: 17px;
        }

        .contact-bottom {
          margin-top: 75px;
          position: relative;
        }

        .contact-bottom-card {
          position: relative;
          overflow: hidden;
          text-align: center;
          padding: 55px 30px;
          border-radius: 28px;
          border: 1px solid rgba(255,255,255,0.3);
          background:
            radial-gradient(ellipse at 10% 100%, rgba(124,181,24,0.20), transparent 45%),
            radial-gradient(ellipse at 90% 0%, rgba(63,217,208,0.20), transparent 45%),
            radial-gradient(ellipse at 50% 50%, rgba(206,162,253,0.14), transparent 70%),
            rgba(255,255,255,0.10);
          backdrop-filter: blur(15px);
        }

        .contact-bottom-card h2 {
          font-size: clamp(30px, 4.5vw, 50px);
          color: white;
          margin: 20px 0;
          letter-spacing: -1px;
        }

        .contact-bottom-card p {
          max-width: 600px;
          margin: 0 auto 28px;
          color: rgba(255,255,255,0.85);
          line-height: 1.9;
          font-size: 15px;
        }

        .contact-email-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 15px 28px;
          border-radius: 50px;
          color: #202522;
          font-weight: 800;
          font-size: 14px;
          background: linear-gradient(
            110deg,
            var(--apple-green),
            var(--sunlight-gold),
            var(--sky-turquoise),
            var(--lavender)
          );
          box-shadow: 0 0 25px rgba(206,162,253,0.18);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .contact-email-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 35px rgba(63,217,208,0.30);
        }

        .contact-bottom-location {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 25px;
          font-size: 13px;
          color: rgba(255,255,255,0.8);
        }

        .contact-bottom-location span {
          color: var(--sunlight-gold);
        }

        .contact-footer-note {
          text-align: center;
          margin-top: 40px;
          color: rgba(255,255,255,0.65);
          font-size: 12px;
          letter-spacing: 1px;
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .contact-page {
            padding: 45px 5% 65px;
          }

          .contact-hero {
            padding: 20px 5px 45px;
          }

          .contact-hero h1 {
            letter-spacing: -1.5px;
          }

          .contact-hero p {
            font-size: 15px;
          }

          .contact-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .contact-card {
            min-height: 250px;
            padding: 24px;
          }

          .contact-bottom {
            margin-top: 50px;
          }

          .contact-bottom-card {
            padding: 40px 22px;
          }
        }
      `}</style>

      <div className="contact-glow contact-glow-one"></div>
      <div className="contact-glow contact-glow-two"></div>

      <div className="contact-main">

        <section className="contact-hero">
          <div className="contact-pill">
            <span className="contact-pill-dot"></span>
            LET'S CONNECT
          </div>

          <h1>
            Get in <span className="contact-gradient-text">Touch.</span>
          </h1>

          <p>
            Every great connection starts with a conversation.
            Whether you have an opportunity, an idea, a project,
            or simply want to say hello, my inbox is open.
          </p>

          <span className="contact-highlight">
            No forms. No unnecessary steps. Just a direct connection.
          </span>
        </section>

        <section className="contact-section">

          <div className="contact-section-heading">
            <span className="small-label">MY CONTACT DETAILS</span>
            <h2>Find me & connect</h2>
            <p>
              Choose your preferred way to reach me or explore my work.
            </p>
          </div>

          <div className="contact-grid">
            {contacts.map((contact, index) => (
              <a
                key={index}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`contact-card ${contact.color}`}
              >
                <div className="contact-card-top">
                  <div className="contact-icon">
                    {contact.icon}
                  </div>

                  <span className="contact-card-arrow">↗</span>
                </div>

                <h3>{contact.title}</h3>

                <div className="contact-subtitle">
                  {contact.subtitle}
                </div>

                <div className="contact-value">
                  {contact.value}
                </div>

                <p className="contact-description">
                  {contact.description}
                </p>

                <div className="contact-card-button">
                  {contact.button} <span>→</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="contact-bottom">
          <div className="contact-bottom-card">

            <div className="contact-pill">
              <span className="contact-pill-dot"></span>
              OPEN TO OPPORTUNITIES
            </div>

            <h2>
              Have something <span className="contact-gradient-text">in mind?</span>
            </h2>

            <p>
              I'm open to internships, collaborations, exciting projects,
              new opportunities and meeting people who share a passion
              for technology and creativity.
            </p>

            <a
              href={emailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-email-button"
            >
              ✉ Email me directly <span>↗</span>
            </a>

            <div className="contact-bottom-location">
              <span>⌖</span> {myLocation}
            </div>

          </div>
        </section>

        <div className="contact-footer-note">
          THANK YOU FOR STOPPING BY ✦
        </div>

      </div>
    </div>
  );
}
