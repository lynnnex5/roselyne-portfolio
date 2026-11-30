import React from "react";

export default function Services() {
  const services = [
    {
      number: "01",
      icon: "✳",
      title: "Web Development",
      accent: "#7cb518",
      description:
        "Creating responsive, modern websites that bring ideas to life and work beautifully across different devices.",
      tags: ["React", "JavaScript", "Responsive Design"],
    },
    {
      number: "02",
      icon: "◈",
      title: "UI & Visual Design",
      accent: "#CEA2FD",
      description:
        "Designing clean and attractive interfaces with thoughtful layouts, beautiful details and user-friendly experiences.",
      tags: ["UI Design", "CSS", "Visual Styling"],
    },
    {
      number: "03",
      icon: "↗",
      title: "Interactive Experiences",
      accent: "#3fd9d0",
      description:
        "Bringing websites to life with animations, engaging interactions, dynamic components and functional features.",
      tags: ["Animations", "Interactions", "Components"],
    },
    {
      number: "04",
      icon: "▣",
      title: "Web Applications",
      accent: "#f4c430",
      description:
        "Building practical digital solutions and application interfaces that focus on solving real-world problems.",
      tags: ["Web Apps", "Problem Solving", "Projects"],
    },
  ];

  return (
    <main className="eris-services">
      <style>{`
        .eris-services {
          --apple-green: #7cb518;
          --sunlight-gold: #f4c430;
          --sky-turquoise: #3fd9d0;
          --lavender: #CEA2FD;

          min-height: 100vh;
          position: relative;
          overflow: hidden;
          padding: 65px 6% 85px;
          color: #ffffff;
          background:
            radial-gradient(
              ellipse at 12% 12%,
              rgba(206,162,253,.65),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 85% 10%,
              rgba(63,217,208,.48),
              transparent 42%
            ),
            radial-gradient(
              ellipse at 85% 85%,
              rgba(124,181,24,.38),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 35% 80%,
              rgba(244,196,48,.18),
              transparent 38%
            ),
            linear-gradient(
              135deg,
              #25232e,
              #253b3b,
              #26372a
            );
          font-family: inherit;
        }

        .eris-services * {
          box-sizing: border-box;
        }

        .services-wrap {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .services-topline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 80px;
        }

        .services-brand {
          color: #ffffff;
          font-size: 14px;
          font-weight: 900;
          letter-spacing: 3px;
        }

        .services-status {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 11px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #ffffff;
        }

        .services-status-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--apple-green);
          box-shadow: 0 0 12px var(--apple-green);
        }

        .services-hero {
          max-width: 950px;
          margin-bottom: 65px;
        }

        .services-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--sunlight-gold);
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 25px;
        }

        .services-eyebrow:before {
          content: "";
          height: 2px;
          width: 35px;
          background: var(--apple-green);
        }

        .services-hero h1 {
          margin: 0;
          color: var(--lavender);
          font-size: clamp(48px, 8vw, 100px);
          line-height: .99;
          letter-spacing: -5px;
          font-weight: 900;
        }

        .services-hero h1 span {
          color: var(--apple-green);
        }

        .services-intro {
          max-width: 650px;
          margin-top: 28px;
          color: rgba(255,255,255,.85);
          font-size: 16px;
          line-height: 1.9;
        }

        .services-intro strong {
          color: var(--sky-turquoise);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .service-card {
          --card-accent: var(--apple-green);

          position: relative;
          padding: 32px;
          min-height: 305px;
          border-radius: 22px;
          background: rgba(20,35,34,.26);
          border: 1px solid rgba(255,255,255,.20);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 8px 30px rgba(15,25,20,.08);
          transition:
            transform .3s ease,
            background .3s ease,
            border-color .3s ease;
        }

        .service-card:hover {
          transform: translateY(-7px);
          background: rgba(20,35,34,.38);
          border-color: var(--card-accent);
        }

        .service-card.green {
          --card-accent: var(--apple-green);
        }

        .service-card.lavender {
          --card-accent: var(--lavender);
        }

        .service-card.turquoise {
          --card-accent: var(--sky-turquoise);
        }

        .service-card.gold {
          --card-accent: var(--sunlight-gold);
        }

        .service-card:before {
          content: "";
          position: absolute;
          top: 0;
          left: 28px;
          width: 55px;
          height: 3px;
          border-radius: 10px;
          background: var(--card-accent);
        }

        .service-card-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .service-icon {
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          border-radius: 16px;
          color: var(--card-accent);
          background: rgba(255,255,255,.10);
          border: 1px solid rgba(255,255,255,.2);
          font-size: 24px;
          font-weight: 800;
        }

        .service-number {
          color: rgba(255,255,255,.65);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .service-card h2 {
          margin: 0 0 14px;
          color: #ffffff;
          font-size: clamp(22px, 3vw, 29px);
          font-weight: 900;
          letter-spacing: -.8px;
        }

        .service-card p {
          max-width: 460px;
          margin: 0;
          color: rgba(255,255,255,.82);
          font-size: 14px;
          line-height: 1.85;
        }

        .service-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 24px;
        }

        .service-tag {
          padding: 7px 11px;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 50px;
          background: rgba(255,255,255,.07);
          color: var(--card-accent);
          font-size: 10px;
          font-weight: 800;
        }

        .services-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          margin-top: 60px;
          padding: 38px 40px;
          border-radius: 24px;
          background: rgba(20,35,34,.28);
          border: 1px solid rgba(206,162,253,.38);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .services-bottom h2 {
          margin: 0 0 12px;
          color: var(--lavender);
          font-size: clamp(25px, 3.5vw, 38px);
          font-weight: 900;
          letter-spacing: -1px;
        }

        .services-bottom p {
          max-width: 580px;
          margin: 0;
          color: rgba(255,255,255,.82);
          font-size: 14px;
          line-height: 1.8;
        }

        .services-contact {
          display: inline-flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 15px 23px;
          border-radius: 50px;
          background: var(--apple-green);
          color: #ffffff;
          font-size: 13px;
          font-weight: 900;
          text-decoration: none;
          transition: transform .25s, box-shadow .25s;
        }

        .services-contact:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 18px rgba(124,181,24,.3);
        }

        .services-contact span {
          color: var(--sunlight-gold);
          font-size: 18px;
        }

        .services-footer-note {
          margin-top: 40px;
          text-align: center;
          color: rgba(255,255,255,.55);
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        @media (max-width: 750px) {
          .eris-services {
            padding: 40px 5% 60px;
          }

          .services-topline {
            margin-bottom: 55px;
          }

          .services-grid {
            grid-template-columns: 1fr;
          }

          .services-hero h1 {
            letter-spacing: -3px;
          }

          .service-card {
            min-height: auto;
            padding: 27px;
          }

          .services-bottom {
            flex-direction: column;
            align-items: flex-start;
            padding: 28px;
          }

          .services-contact {
            width: 100%;
          }
        }

        @media (max-width: 420px) {
          .services-status {
            font-size: 9px;
            letter-spacing: 1px;
          }

          .services-brand {
            font-size: 11px;
            letter-spacing: 2px;
          }

          .services-hero h1 {
            font-size: 46px;
          }
        }
      `}</style>

      <div className="services-wrap">

        <div className="services-topline">
          <div className="services-brand">ERIS / SERVICES</div>

          <div className="services-status">
            <span className="services-status-dot"></span>
            Open to opportunities
          </div>
        </div>

        <section className="services-hero">
          <div className="services-eyebrow">
            What I can do
          </div>

          <h1>
            Ideas into <span>digital</span> experiences.
          </h1>

          <p className="services-intro">
            I enjoy creating things for the web — from{" "}
            <strong>beautiful interfaces</strong> to interactive
            projects that solve real problems. Explore the areas
            I work on, the skills I am developing, and the ideas
            I bring to life.
          </p>
        </section>

        <section className="services-grid">
          {services.map((service) => (
            <article
              className={`service-card ${service.color}`}
              key={service.number}
            >
              <div className="service-card-head">
                <div className="service-icon">
                  {service.icon}
                </div>

                <span className="service-number">
                  SERVICE / {service.number}
                </span>
              </div>

              <h2>{service.title}</h2>

              <p>{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span className="service-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="services-bottom">
          <div>
            <h2>Have an idea in mind?</h2>

            <p>
              Let's turn your idea into something meaningful.
              I am always open to collaboration, creative
              projects and opportunities to learn.
            </p>
          </div>

          <a
            className="services-contact"
            href="mailto:your@email.com"
          >
            Let's talk <span>↗</span>
          </a>
        </section>

        <div className="services-footer-note">
          Creativity · Curiosity · Continuous learning
        </div>

      </div>
    </main>
  );
}