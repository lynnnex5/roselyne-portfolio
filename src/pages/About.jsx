
import React from "react";

export default function AboutProfile() {
  return (
    <main className="eris-about">
      <style>{`
        .eris-about {
          --apple-green: #7cb518;
          --sunlight-gold: #f4c430;
          --sky-turquoise: #3fd9d0;
          --lavender: #CEA2FD;
          --gold: var(--sunlight-gold);
          --bg: #151b16;
          --white: #CEA2FD;
          --muted: #3fd9d0;
          min-height: 100vh;
          padding: 55px 22px;
          color: var(--white);
          background:
            radial-gradient(circle at 8% 12%, rgba(244, 233, 244, 0.42), transparent 34%),
            radial-gradient(circle at 90% 82%, rgba(177, 229, 225, 0.38), transparent 36%),
            radial-gradient(circle at 55% 55%, rgba(223, 207, 241, 0.24), transparent 42%),
            var(--bg);
          font-family: Arial, Helvetica, sans-serif;
          overflow: hidden;
        }

        .eris-about * { box-sizing: border-box; }

        .eris-about .wrapper {
          width: 100%;
          max-width: 1180px;
          margin: auto;
        }

        .eris-about .topline {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 18px;
          color: rgba(63,217,208,.82);
          font-size: 10px;
          letter-spacing: 2px;
        }

        .eris-about .topline-right { color: var(--sunlight-gold); }

        .eris-about .shell {
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 24px;
          background:
            radial-gradient(circle at 80% 30%, rgba(63,217,208,.24), transparent 38%),
            radial-gradient(circle at 15% 80%, rgba(124,181,24,.22), transparent 40%),
            linear-gradient(145deg, rgba(206,162,253,.22), rgba(21,27,22,.96) 72%);
          box-shadow: 0 35px 100px rgba(124,181,24,.18), 0 0 48px rgba(206,162,253,.14);
        }

        /* HEADER */
        .eris-about .header {
          min-height: 90px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 25px 42px;
          border-bottom: 1px solid rgba(63,217,208,.28);
        }

        .eris-about .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .eris-about .brand-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          background: var(--apple-green);
          color: #253015;
          font-family: Georgia, serif;
          font-size: 26px;
          font-weight: bold;
          font-style: italic;
          box-shadow: 0 0 24px rgba(124,181,24,.48);
        }

        .eris-about .brand-name {
          display: block;
          color: var(--sunlight-gold);
          font-size: 12px;
          font-weight: bold;
          letter-spacing: 3px;
        }

        .eris-about .brand-sub {
          display: block;
          margin-top: 5px;
          color: rgba(63,217,208,.82);
          font-size: 8px;
          letter-spacing: 2px;
        }

        .eris-about .status {
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--lavender);
          font-size: 9px;
          letter-spacing: 1.5px;
        }

        .eris-about .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--apple-green);
          box-shadow: 0 0 12px var(--apple-green);
        }

        /* MAIN */
        .eris-about .main {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 60px;
          align-items: center;
          padding: 60px 55px;
        }

        .eris-about .left { min-width: 0; }

        .eris-about .eyebrow {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 25px;
          color: var(--sunlight-gold);
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 3px;
        }

        .eris-about .eyebrow-line {
          width: 30px;
          height: 2px;
          background: var(--apple-green);
          box-shadow: 0 0 10px rgba(124,181,24,.65);
        }

        .eris-about .heading {
          margin: 0;
          font-size: clamp(70px, 9vw, 112px);
          font-weight: 900;
          letter-spacing: -8px;
          line-height: .82;
        }

        .eris-about .heading span {
          color: var(--apple-green);
          text-shadow: 0 0 35px #7cb51826;
        }

        .eris-about .role {
          margin: 25px 0 22px;
          padding-left: 14px;
          border-left: 2px solid var(--gold);
          color: var(--sky-turquoise);
          font-size: 11px;
          letter-spacing: 2px;
          line-height: 1.8;
        }

        .eris-about .role strong { color: var(--apple-green); }

        .eris-about .bio {
          max-width: 470px;
          color: var(--lavender);
          font-size: 13px;
          line-height: 2;
        }

        .eris-about .bio strong {
          color: var(--sky-turquoise);
          font-weight: 500;
        }

        /* PROFILE CARDS */
        .eris-about .details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 30px;
        }

        .eris-about .detail {
          min-height: 115px;
          padding: 17px;
          border: 1px solid rgba(63,217,208,.24);
          background: rgba(124,181,24,.08);
          transition: .3s ease;
        }

        .eris-about .detail:hover {
          border-color: rgba(124,181,24,.75);
          background: rgba(124,181,24,.16);
          transform: translateY(-4px);
        }

        .eris-about .detail-number {
          display: block;
          margin-bottom: 13px;
          color: var(--apple-green);
          font-size: 10px;
          letter-spacing: 2px;
        }

        .eris-about .detail h3 {
          margin: 0 0 8px;
          color: var(--sunlight-gold);
          font-size: 10px;
          letter-spacing: 1.5px;
        }

        .eris-about .detail p {
          margin: 0;
          color: rgba(206,162,253,.8);
          font-size: 10px;
          line-height: 1.8;
        }

        /* SKILLS */
        .eris-about .skills-title {
          margin: 28px 0 13px;
          color: rgba(63,217,208,.82);
          font-size: 9px;
          letter-spacing: 2px;
        }

        .eris-about .skills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .eris-about .skill {
          padding: 8px 11px;
          border: 1px solid rgba(206,162,253,.3);
          background: rgba(124,181,24,.08);
          color: var(--lavender);
          font-size: 9px;
          letter-spacing: .8px;
          transition: .25s;
        }

        .eris-about .skill:hover {
          border-color: var(--apple-green);
          color: var(--sunlight-gold);
          box-shadow: 0 0 12px rgba(63,217,208,.25);
        }

        /* PHOTO AREA */
        .eris-about .right {
          position: relative;
          width: 100%;
          max-width: 440px;
          justify-self: center;
          padding: 18px 25px 35px;
        }

        .eris-about .portrait {
          position: relative;
          width: 100%;
          aspect-ratio: .76;
          display: grid;
          place-items: center;
          overflow: hidden;
          border: 1px solid rgba(244,196,48,.85);
          background:
            radial-gradient(circle at 50% 30%, rgba(206,162,253,.38), transparent 48%),
            radial-gradient(circle at 15% 85%, rgba(124,181,24,.24), transparent 45%),
            linear-gradient(145deg, rgba(63,217,208,.18), rgba(21,27,22,.95));
          box-shadow: 0 0 35px rgba(63,217,208,.2), inset 0 0 45px rgba(124,181,24,.12);
        }

        .eris-about .portrait-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 25px;
          text-align: center;
        }

        .eris-about .portrait-icon {
          position: relative;
          width: 75px;
          height: 75px;
          display: grid;
          place-items: center;
          margin-bottom: 20px;
          border: 1px solid rgba(244,196,48,.7);
          border-radius: 50%;
        }

        .eris-about .portrait-icon::before {
          content: "";
          width: 30px;
          height: 23px;
          border: 1px solid var(--sunlight-gold);
          border-radius: 4px;
        }

        .eris-about .portrait-icon::after {
          content: "";
          position: absolute;
          top: 23px;
          left: 29px;
          width: 9px;
          height: 5px;
          border: 1px solid var(--sunlight-gold);
          border-bottom: 0;
        }

        .eris-about .portrait-icon span {
          position: absolute;
          width: 9px;
          height: 9px;
          border: 1px solid var(--sunlight-gold);
          border-radius: 50%;
        }

        .eris-about .portrait-inner h3 {
          margin: 0;
          color: var(--sunlight-gold);
          font-size: 11px;
          letter-spacing: 2px;
        }

        .eris-about .portrait-inner p {
          margin: 12px 0 0;
          color: rgba(63,217,208,.82);
          font-size: 10px;
          line-height: 1.8;
        }

        .eris-about .portrait-code {
          position: absolute;
          bottom: 15px;
          right: 15px;
          color: rgba(63,217,208,.82);
          font-size: 8px;
          letter-spacing: 2px;
        }

        /* FRAME CORNERS */
        .eris-about .corner {
          position: absolute;
          width: 23px;
          height: 23px;
          border-color: var(--apple-green);
          border-style: solid;
        }

        .eris-about .tl {
          top: 8px; left: 8px;
          border-width: 2px 0 0 2px;
        }

        .eris-about .tr {
          top: 8px; right: 8px;
          border-width: 2px 2px 0 0;
        }

        .eris-about .bl {
          bottom: 8px; left: 8px;
          border-width: 0 0 2px 2px;
        }

        .eris-about .br {
          bottom: 8px; right: 8px;
          border-width: 0 2px 2px 0;
        }

        /* BADGE */
        .eris-about .badge {
          position: absolute;
          top: 0;
          right: 0;
          width: 105px;
          height: 105px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border: 3px solid rgba(63,217,208,.65);
          border-radius: 50%;
          outline: 1px solid var(--sunlight-gold);
          background: var(--sunlight-gold);
          color: #253015;
          text-align: center;
          transform: rotate(9deg);
          box-shadow: 0 0 25px rgba(244,196,48,.3);
        }

        .eris-about .badge-small {
          font-size: 7px;
          font-weight: bold;
          letter-spacing: 1.5px;
        }

        .eris-about .badge-main {
          font-size: 14px;
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: 1px;
        }

        .eris-about .badge-star {
          color: var(--apple-green);
          font-size: 13px;
        }

        .eris-about .portrait-caption {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 17px;
          color: rgba(63,217,208,.82);
          font-size: 8px;
          letter-spacing: 2px;
        }

        .eris-about .caption-line {
          width: 25px;
          height: 1px;
          background: var(--apple-green);
        }

        /* LOWER SECTIONS */
        .eris-about .bottom {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          padding: 30px 55px;
          border-top: 1px solid rgba(63,217,208,.24);
          background: rgba(206,162,253,.06);
        }

        .eris-about .bottom-heading {
          margin: 0 0 15px;
          color: var(--sunlight-gold);
          font-size: 10px;
          letter-spacing: 2px;
        }

        .eris-about .bottom-text {
          margin: 0;
          color: rgba(206,162,253,.82);
          font-size: 11px;
          line-height: 1.9;
        }

        .eris-about .interests {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .eris-about .interest {
          padding: 9px 12px;
          border: 1px solid rgba(244,196,48,.28);
          color: var(--lavender);
          font-size: 9px;
          letter-spacing: 1px;
        }

        /* CONTACT */
        .eris-about .contact {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 25px 55px;
          border-top: 1px solid rgba(63,217,208,.24);
        }

        .eris-about .contact-copy {
          color: rgba(206,162,253,.82);
          font-size: 10px;
          letter-spacing: 1.5px;
        }

        .eris-about .contact-copy strong {
          display: block;
          margin-bottom: 6px;
          color: var(--lavender);
          font-size: 14px;
          letter-spacing: 1px;
        }

        .eris-about .contact-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 13px 19px;
          border: 1px solid var(--apple-green);
          background: var(--apple-green);
          color: #253015;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 1.5px;
          text-decoration: none;
          transition: .3s ease;
        }

        .eris-about .contact-button:hover {
          background: transparent;
          color: var(--sunlight-gold);
          border-color: var(--sunlight-gold);
          box-shadow: 0 0 20px rgba(206,162,253,.24);
          transform: translateY(-2px);
        }

        /* FOOTER */
        .eris-about .footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 23px 42px;
          border-top: 1px solid rgba(63,217,208,.24);
          color: rgba(244,196,48,.8);
          font-size: 8px;
          letter-spacing: 1.5px;
        }

        .eris-about .footer-right { color: var(--sunlight-gold); }

        /* TABLET */
        @media (max-width: 900px) {
          .eris-about .main {
            gap: 35px;
            padding: 45px 35px;
          }

          .eris-about .heading {
            font-size: clamp(65px, 10vw, 90px);
          }

          .eris-about .bottom,
          .eris-about .contact {
            padding-left: 35px;
            padding-right: 35px;
          }

          .eris-about .header,
          .eris-about .footer {
            padding-left: 30px;
            padding-right: 30px;
          }
        }

        /* MOBILE */
        @media (max-width: 650px) {
          .eris-about { padding: 30px 12px; }

          .eris-about .topline {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .eris-about .shell { border-radius: 16px; }

          .eris-about .header { padding: 20px; }

          .eris-about .status {
            max-width: 115px;
            font-size: 7px;
            line-height: 1.6;
          }

          .eris-about .main {
            grid-template-columns: 1fr;
            gap: 35px;
            padding: 35px 20px;
          }

          .eris-about .heading {
            font-size: clamp(70px, 17vw, 100px);
            letter-spacing: -6px;
          }

          .eris-about .bio { font-size: 12px; }

          .eris-about .right {
            width: 90%;
            max-width: 350px;
          }

          .eris-about .bottom {
            grid-template-columns: 1fr;
            gap: 25px;
            padding: 25px 20px;
          }

          .eris-about .contact {
            flex-direction: column;
            align-items: flex-start;
            padding: 25px 20px;
          }

          .eris-about .footer {
            padding: 20px;
            font-size: 7px;
            letter-spacing: .7px;
          }
        }

        @media (max-width: 380px) {
          .eris-about .details { grid-template-columns: 1fr; }

          .eris-about .footer {
            flex-direction: column;
            align-items: flex-start;
          }

          .eris-about .topline {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="wrapper">
        <div className="topline">
          <span>PERSONAL PORTFOLIO / ABOUT</span>
          <span className="topline-right">EST. IN CURIOSITY ✦</span>
        </div>

        <section className="shell">

          {/* Header */}
          <header className="header">
            <div className="brand">
              <div className="brand-icon">E</div>
              <div>
                <span className="brand-name">ERIS</span>
                <span className="brand-sub">
                  COMPUTER SCIENCE · DEVELOPER
                </span>
              </div>
            </div>

            <div className="status">
              <span className="status-dot"></span>
              OPEN TO LEARNING & OPPORTUNITIES
            </div>
          </header>

          {/* Main profile */}
          <section className="main">

            <div className="left">
              <div className="eyebrow">
                <span className="eyebrow-line"></span>
                A LITTLE ABOUT ME
              </div>

              <h1 className="heading">
                ABOUT
                <br />
                <span>ME.</span>
              </h1>

              <p className="role">
                COMPUTER SCIENCE STUDENT
                <br />
                <strong>WEB DEVELOPER · CREATIVE THINKER</strong>
              </p>

              <p className="bio">
                I'm a Computer Science student with a growing passion
                for <strong>software development, technology, and design.</strong>
                I enjoy taking ideas and turning them into real projects,
                learning how things work behind the scenes, and finding
                creative ways to solve everyday problems through technology.
              </p>

              <div className="details">
                <div className="detail">
                  <span className="detail-number">01 / PROFILE</span>
                  <h3>WHO I AM</h3>
                  <p>
                    A curious learner, problem solver, and aspiring
                    developer who enjoys building and exploring.
                  </p>
                </div>

                <div className="detail">
                  <span className="detail-number">02 / WORK</span>
                  <h3>WHAT I BUILD</h3>
                  <p>
                    Websites, interactive interfaces, and software
                    projects combining functionality and creativity.
                  </p>
                </div>

                <div className="detail">
                  <span className="detail-number">03 / DIRECTION</span>
                  <h3>WHERE I'M GOING</h3>
                  <p>
                    Growing my skills, gaining experience, and
                    becoming a confident software developer.
                  </p>
                </div>

                <div className="detail">
                  <span className="detail-number">04 / APPROACH</span>
                  <h3>HOW I LEARN</h3>
                  <p>
                    By experimenting, building projects, making mistakes,
                    and improving one step at a time.
                  </p>
                </div>
              </div>

              <p className="skills-title">CURRENT TECH INTERESTS</p>

              <div className="skills">
                <span className="skill">HTML & CSS</span>
                <span className="skill">JAVASCRIPT</span>
                <span className="skill">REACT</span>
                <span className="skill">UI DESIGN</span>
                <span className="skill">NODE.JS</span>
                <span className="skill">DATABASES</span>
              </div>
            </div>

            {/* Portrait placeholder */}
            <div className="right">
              <div className="portrait">
                <div className="portrait-inner">
                  <div className="portrait-icon">
                    <span></span>
                  </div>

                  <h3>YOUR PORTRAIT</h3>

                  <p>
                    Your photo goes here.
                    <br />
                    Add an image to personalize
                    <br />
                    your portfolio.
                  </p>
                </div>

                <span className="portrait-code">PROFILE / 001</span>

                <div className="corner tl"></div>
                <div className="corner tr"></div>
                <div className="corner bl"></div>
                <div className="corner br"></div>
              </div>

              <div className="badge">
                <span className="badge-small">FUTURE</span>
                <strong className="badge-main">
                  IN
                  <br />
                  PROGRESS
                </strong>
                <span className="badge-star">✦</span>
              </div>

              <div className="portrait-caption">
                <span className="caption-line"></span>
                LEARNING · BUILDING · EVOLVING
                <span className="caption-line"></span>
              </div>
            </div>

          </section>

          {/* Philosophy & interests */}
          <section className="bottom">
            <div>
              <h2 className="bottom-heading">MY PHILOSOPHY</h2>
              <p className="bottom-text">
                I believe the best way to learn technology is to build with it.
                Every project, challenge, and mistake is an opportunity to
                understand something new. I'm not focused on knowing everything
                today — I'm focused on becoming better with every step.
              </p>
            </div>

            <div>
              <h2 className="bottom-heading">THINGS I ENJOY</h2>
              <div className="interests">
                <span className="interest">CREATING</span>
                <span className="interest">LEARNING TECH</span>
                <span className="interest">DESIGN</span>
                <span className="interest">PROBLEM SOLVING</span>
                <span className="interest">BUILDING PROJECTS</span>
                <span className="interest">EXPLORING IDEAS</span>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="contact">
            <div className="contact-copy">
              <strong>LET'S CONNECT.</strong>
              Always open to learning, collaboration, and new ideas.
            </div>

            <a
              href="mailto:roselynemomanyi66@email.com"
              className="contact-button"
            >
              GET IN TOUCH <span>↗</span>
            </a>
          </section>

          {/* Footer */}
          <footer className="footer">
            <span>COMPUTER SCIENCE · CREATIVITY · TECHNOLOGY</span>
            <span className="footer-right">DESIGNED WITH INTENTION ✦</span>
          </footer>

        </section>
      </div>
    </main>
  );
}
