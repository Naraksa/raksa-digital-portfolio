import { profile } from '../data/portfolioData.js';
import arrowInk from '../assets/orbital/arrow-ink.svg';
import '../styles/Resume.css';

const technicalProjects = [
  {
    title: 'Wanderly — FirstWave AI in Motion (Top 10 Finalist)',
    meta: 'Frontend · UX · 3+ mos · 2026',
    bullets: [
      'Led frontend UI design, usability flows, and pitch videography across an 8-week accelerator and 3+ month startup sprint, advancing to the Top 10 cohort.'
    ]
  },
  {
    title: 'Engitalize — English-Learning Web MVP',
    meta: 'React · Vercel · 2026',
    bullets: [
      'Scoped and architected a lean full-stack learning MVP (assessments, quizzes, flashcards, resources) for Cambodian students, deferring premature marketplace complexity to ship a live release on Vercel.',
      'Built modular, responsive React study flows supporting self-paced practice across mobile and desktop browsers.'
    ]
  },
  {
    title: 'eTutorio — Home Tutoring Management Platform',
    meta: 'Cloudflare Workers · 2026',
    bullets: [
      'Engineered and deployed a home-tutoring management platform on Cloudflare Workers edge runtime, delivering low-latency global routing and lightweight session organization with zero traditional server overhead.'
    ]
  },
  {
    title: 'Traffic Sign Classifier — CNN Road-Sign Detector',
    meta: 'Python · TensorFlow · 2026',
    bullets: [
      'Trained and deployed a CNN road-sign image classifier on Hugging Face Spaces, enabling real-time browser inference across road-sign classes.'
    ]
  },
  {
    title: 'Polluted Air Detector — Phnom Penh AQI Predictor',
    meta: 'Python · Flask · 2025',
    bullets: [
      'Engineered a Flask web app processing historical PM2.5/PM10 datasets to deliver 7-day forecasts, health recommendations, and threshold alerts via a graphical UI.',
      'Evaluated baseline linear regression rigorously (R² ≈ -0.03), documenting non-linear limitations transparently and identifying time-series feature-engineering next steps.'
    ]
  },
  {
    title: 'AUPP Student Information System (SIS) Redesign',
    meta: 'UX Research · Figma · 2026',
    bullets: [
      'Conducted qualitative student interviews, pain-point mapping, and persona synthesis across AUPP academic workflows to pinpoint prerequisite and navigation bottlenecks.',
      'Delivered an end-to-end Figma redesign consolidating course status, enrollment progress, and degree prerequisites into a clearer, usability-tested interface.'
    ]
  },
  {
    title: 'Khmer Living Archive — Interactive Literature Archive',
    meta: 'React · Vercel · 2026',
    bullets: [
      'Developed and shipped an interactive React character-analysis web archive on Vercel, making classic Khmer literature characters and themes explorable across desktop and mobile browsers.'
    ]
  },
  {
    title: 'English Mastermind — Interactive English Quiz App',
    meta: 'React · Vercel · 2025',
    bullets: [
      'Built and deployed an interactive React English quiz application on Vercel with dynamic scoring and real-time learner progress tracking.'
    ]
  }
];

const experienceItems = [
  {
    title: 'Bamnang Fellowship',
    meta: 'Bamnang / MPTC · Jun 2025–Jan 2026',
    bullets: [
      'Co-organized 6 technical meetups, 3 university tours (AUPP, Paragon, CADT), and 10 webinars, reaching 1,000+ Cambodian youth with digital career pathways.'
    ]
  },
  {
    title: 'Student Ambassador Lead',
    meta: 'Spring Ed. · Aug 2024–Mar 2025',
    bullets: [
      'Directed the Spring Share department, coordinated Career Village, and raised $3,000+ to deliver learning supply kits to rural primary schools.'
    ]
  },
  {
    title: 'Mentor — Project Petal (Philippines) & Campus Rep',
    meta: 'SEALNet · Bamnang / C4 · 2025–26',
    bullets: [
      'Selected as regional SEALNet mentor guiding cross-cultural youth teams on project execution; facilitated weekly Bamnang English Club tutoring and housing initiatives.'
    ]
  }
];

const educationItems = [
  {
    title: 'B.S. in Software Development',
    detail: 'AUPP · Year 4 · AMT Full-Ride Merit Scholar'
  },
  {
    title: 'B.A. in English',
    detail: 'IFL, RUPP · Year 3 · 2nd Outstanding Student (AY 2025–26)'
  },
  {
    title: 'GEP 12 & IELTS 6.5',
    detail: 'Spring Ed. · Top 3 Exit Exam · Full IELTS Prep Scholarship'
  },
  {
    title: 'National Baccalaureate (BacII)',
    detail: 'Grade A · #1 in Cohort · Hun Sen Thnal Totoueng HS'
  }
];

const practiceItems = [
  {
    label: 'Working With',
    items: 'JavaScript (ES6+), React, HTML5/CSS3, Tailwind, Python, Git/GitHub, Figma/UX'
  },
  {
    label: 'Building Fluency',
    items: 'TypeScript, Next.js, Flask, REST APIs, SQL, Cloudflare Workers'
  },
  {
    label: 'Exploring',
    items: 'TensorFlow/ML, AWS (Foundations, Architecting, Operations), Docker, Nginx, DNS/WebDAV'
  }
];

const certificationLines = [
  '· Meta (6): Advanced React · UX/UI · Mobile Dev · JS · HTML/CSS · Version Control',
  '· Edureka (2): Frontend TS · Advanced TS (OOP)',
  '· AWS Academy (3): Cloud Foundations · Cloud Architecting · Cloud Operations',
  "· JHU: The Data Scientist's Toolbox",
  '· IBM: AI Essentials V2',
  '· Google: Crash Course on Python'
];

export default function Resume() {
  return (
    <section className="resume-dossier" id="resume" aria-labelledby="resume-heading">
      <div className="resume-dossier-stage">
        {/* Left Sticky Sidebar */}
        <aside className="resume-dossier-sidebar" aria-label="Resume actions and contact summary">
          <h1 id="resume-heading" className="resume-sidebar-title">
            Resume
          </h1>
          <p className="resume-sidebar-name">Veasna Naraksa</p>
          <p className="resume-sidebar-note">
            Curriculum vitae set cleanly for quick reading &amp; PDF download.
          </p>

          <a
            href="/Veasna-Naraksa-CV.pdf"
            download="Veasna-Naraksa-CV.pdf"
            className="resume-print-btn"
          >
            <span>Download CV (PDF)</span>
            <img src={arrowInk} alt="" aria-hidden="true" className="resume-print-arrow" />
          </a>

          <div className="resume-sidebar-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href="https://github.com/Naraksa" target="_blank" rel="noopener noreferrer">
              github.com/Naraksa
            </a>
            <a
              href="https://www.linkedin.com/in/naraksa-veasna"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/naraksa-veasna
            </a>
            <a href={profile.telegramUrl} target="_blank" rel="noopener noreferrer">
              t.me/VNR_RAKSA
            </a>
            <span>Phnom Penh, Cambodia</span>
          </div>
        </aside>

        {/* Right Archival CV Sheet */}
        <article className="cv-sheet" aria-label="Curriculum Vitae of Veasna Naraksa">
          <header className="cv-header">
            <div className="cv-header-identity">
              <h2 className="cv-name">Veasna Naraksa</h2>
              <p className="cv-subtitle">
                Multidisciplinary Software Developer · AUPP (Y4) &amp; IFL, RUPP (Y3)
              </p>
            </div>
            <div className="cv-header-contact">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href="https://github.com/Naraksa" target="_blank" rel="noopener noreferrer">
                github.com/Naraksa
              </a>
              <a
                href="https://www.linkedin.com/in/naraksa-veasna"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/naraksa-veasna
              </a>
              <a href={profile.telegramUrl} target="_blank" rel="noopener noreferrer">
                Telegram: {profile.telegramHandle}
              </a>
            </div>
          </header>

          <p className="cv-summary">
            Fourth-year B.S. Software Development student at AUPP (AMT Full-Ride) and Third-year
            B.A. in English student at IFL, RUPP (2nd Outstanding Student, AY 2025–26). Shipped 6+
            live web and ML applications across React, Cloudflare Workers, and Python/Flask;
            FirstWave Top 10 startup finalist (Wanderly) and Digital Connect Fellow reaching 1,000+
            youth across Cambodia.
          </p>

          <div className="cv-columns">
            {/* Left Main Column */}
            <div className="cv-col-left">
              <section className="cv-section" aria-labelledby="cv-projects-heading">
                <div className="cv-section-head">
                  <h3 id="cv-projects-heading" className="cv-section-title">
                    Technical Projects
                  </h3>
                  <div className="cv-rule" aria-hidden="true" />
                </div>

                <div className="cv-entries">
                  {technicalProjects.map((project) => (
                    <div key={project.title} className="cv-entry">
                      <div className="cv-entry-top">
                        <h4 className="cv-entry-title">{project.title}</h4>
                        <span className="cv-entry-meta">{project.meta}</span>
                      </div>
                      {project.bullets.map((bullet, idx) => (
                        <p key={idx} className="cv-bullet">
                          <span aria-hidden="true">•&nbsp;&nbsp;</span>
                          {bullet}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </section>

              <section className="cv-section" aria-labelledby="cv-experience-heading">
                <div className="cv-section-head">
                  <h3 id="cv-experience-heading" className="cv-section-title">
                    Experience &amp; Community Leadership
                  </h3>
                  <div className="cv-rule" aria-hidden="true" />
                </div>

                <div className="cv-entries">
                  {experienceItems.map((item) => (
                    <div key={item.title} className="cv-entry">
                      <div className="cv-entry-top">
                        <h4 className="cv-entry-title">{item.title}</h4>
                        <span className="cv-entry-meta">{item.meta}</span>
                      </div>
                      {item.bullets.map((bullet, idx) => (
                        <p key={idx} className="cv-bullet">
                          <span aria-hidden="true">•&nbsp;&nbsp;</span>
                          {bullet}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Sidebar Column */}
            <aside className="cv-col-right" aria-label="Education, skills, scholarships, and certifications">
              <section className="cv-side-section" aria-labelledby="cv-edu-heading">
                <h3 id="cv-edu-heading" className="cv-side-title">
                  Education &amp; Honors
                </h3>
                {educationItems.map((item) => (
                  <div key={item.title} className="cv-side-item">
                    <p className="cv-side-item-title">{item.title}</p>
                    <p className="cv-side-item-desc">{item.detail}</p>
                  </div>
                ))}
              </section>

              <section className="cv-side-section" aria-labelledby="cv-practice-heading">
                <h3 id="cv-practice-heading" className="cv-side-title">
                  Technical Practice
                </h3>
                {practiceItems.map((item) => (
                  <div key={item.label} className="cv-side-item">
                    <p className="cv-side-item-title">{item.label}</p>
                    <p className="cv-side-item-desc">{item.items}</p>
                  </div>
                ))}
              </section>

              <section className="cv-side-section" aria-labelledby="cv-scholarships-heading">
                <h3 id="cv-scholarships-heading" className="cv-side-title">
                  Scholarships &amp; Offers
                </h3>
                <div className="cv-side-item">
                  <p className="cv-side-item-title">Awarded &amp; Qualified</p>
                  <p className="cv-side-item-desc">
                    AMT Full-Ride (AUPP) · MoEYS Scholar (IFL) · 100% Merit (AUB, UC, Spring Ed.) ·
                    50% Digital Talent (CADT)
                  </p>
                </div>
              </section>

              <section className="cv-side-section cv-side-section--certs" aria-labelledby="cv-certs-heading">
                <h3 id="cv-certs-heading" className="cv-side-title">
                  Certifications (15)
                </h3>
                {certificationLines.map((line) => (
                  <p key={line} className="cv-cert-line">
                    {line}
                  </p>
                ))}
              </section>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}
