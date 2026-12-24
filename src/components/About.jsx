import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { certifications } from '../data/portfolioData.js';
import Lightbox from './Lightbox.jsx';

import imgPersonalBook from '../assets/orbital/about-personal-book.webp';
import imgAuppLab from '../assets/orbital/aupp-lab.webp';
import imgIflAward from '../assets/orbital/about-ifl-award.webp';
import imgSpringGrad from '../assets/orbital/about-spring-grad.webp';
import imgHsGouache from '../assets/orbital/about-hs-gouache.webp';

import svgLensCircle from '../assets/orbital/about-lens-circle.svg';
import svgCapsuleOrbit from '../assets/orbital/about-capsule-orbit.svg';
import svgSkillRings from '../assets/orbital/concentric-skill-rings.svg';
import svgWindingPath from '../assets/orbital/winding-education-path.svg';

import '../styles/About.css';

const skillNodes = [
  // Inner Core — Working With
  { name: 'JavaScript', tier: 'core', dotX: 53.2, dotY: 34.3, lblX: 49.5, lblY: 30.8 },
  { name: 'React', tier: 'core', dotX: 65.7, dotY: 41.4, lblX: 67.8, lblY: 40.9 },
  { name: 'Python', tier: 'core', dotX: 66.5, dotY: 56.1, lblX: 68.5, lblY: 55.6 },
  { name: 'Git / GitHub', tier: 'core', dotX: 52.6, dotY: 64.6, lblX: 48.3, lblY: 67.0 },
  { name: 'HTML / CSS', tier: 'core', dotX: 40.2, dotY: 57.1, lblX: 29.0, lblY: 56.8 },
  { name: 'UX / Figma', tier: 'core', dotX: 39.8, dotY: 42.8, lblX: 29.0, lblY: 41.9 },
  // Middle Orbit — Building Fluency
  { name: 'TypeScript', tier: 'middle', dotX: 42.7, dotY: 23.0, lblX: 38.6, lblY: 20.1 },
  { name: 'Next.js', tier: 'middle', dotX: 72.4, dotY: 28.9, lblX: 74.4, lblY: 28.3 },
  { name: 'Flask / APIs', tier: 'middle', dotX: 80.4, dotY: 55.4, lblX: 82.3, lblY: 54.9 },
  { name: 'SQL & DBs', tier: 'middle', dotX: 64.4, dotY: 75.5, lblX: 66.5, lblY: 75.3 },
  { name: 'CF Workers', tier: 'middle', dotX: 36.7, dotY: 72.5, lblX: 26.8, lblY: 74.5 },
  { name: 'Testing', tier: 'middle', dotX: 25.7, dotY: 44.5, lblX: 17.5, lblY: 43.8 },
  // Outer Horizon — Exploring
  { name: 'TensorFlow / ML', tier: 'outer', dotX: 72.3, dotY: 12.5, lblX: 74.3, lblY: 11.2 },
  { name: 'AWS Cloud', tier: 'outer', dotX: 86.2, dotY: 74.0, lblX: 88.2, lblY: 73.9 },
  { name: 'Docker & Nginx', tier: 'outer', dotX: 33.9, dotY: 86.4, lblX: 20.0, lblY: 88.5 },
  { name: 'DNS & WebDAV', tier: 'outer', dotX: 19.3, dotY: 26.0, lblX: 6.4, lblY: 24.4 }
];

const skillTiers = [
  {
    id: 'core',
    title: 'Inner Core — Working With',
    desc: 'Everyday comfort in shipped projects.',
    items: 'JavaScript, React, Python, Git / GitHub, HTML / CSS, UX / Figma'
  },
  {
    id: 'middle',
    title: 'Middle Orbit — Building Fluency',
    desc: 'Used in coursework & live apps.',
    items: 'TypeScript, Next.js, Flask / APIs, SQL & DBs, Cloudflare Workers, Testing'
  },
  {
    id: 'outer',
    title: 'Outer Horizon — Exploring',
    desc: 'Ongoing learning, not mastery.',
    items: 'TensorFlow / ML, AWS Cloud, Docker & Nginx, DNS & WebDAV'
  }
];

const certRotations = [-4, 3, -2, 4, -3, 2, -3, 3, 3, -3, 2, -4, 3, -2, 4];

const educationGallery = [
  { src: imgAuppLab, alt: 'AUPP Software Development — classroom coding session' },
  { src: imgIflAward, alt: 'IFL, RUPP — Excellence Award (2nd Most Outstanding Student, AY 2025–26)' },
  { src: imgSpringGrad, alt: 'Spring Education Center — GEP 12 graduation' },
  { src: imgHsGouache, alt: 'Hun Sen Thnal Totoueng High School graduating cohort (editorial gouache vignette)' }
];

export default function About() {
  const [activeTier, setActiveTier] = useState(null);
  const [showVerifyLinks, setShowVerifyLinks] = useState(false);
  const [lightboxState, setLightboxState] = useState(null);

  const openLightbox = (images, initialIndex, title) => {
    setLightboxState({ images, initialIndex, title });
  };

  const certGallery = certifications.map((c) => ({
    src: c.image,
    alt: `${c.title} — ${c.issuer} (${c.date})`
  }));

  const topCerts = certifications.slice(0, 8);
  const bottomCerts = certifications.slice(8, 15);
  const verifiableCerts = certifications.filter((c) => Boolean(c.verifyUrl));

  return (
    <div className="about-page">
      {/* ─── Stage 1: Venn Opening (Mineral Green) ─────────────────────── */}
      <section className="stage stage--mineral about-opening" aria-labelledby="about-heading">
        <div className="stage-inner about-opening__inner">
          <img src={svgLensCircle} alt="" className="about-lens-circle" aria-hidden="true" decoding="async" />
          <img src={svgCapsuleOrbit} alt="" className="about-capsule-orbit" aria-hidden="true" decoding="async" />

          <div className="about-opening__copy">
            <h1 id="about-heading" className="about-title">
              <span className="about-title__regular">Between how systems work</span>
              <span className="about-title__italic">and how people understand them.</span>
            </h1>

            <p className="about-bio">
              I am Raksa (Veasna Naraksa) — a fourth-year B.S. Software Development student at AUPP
              (AMT full-ride scholarship) and third-year B.A. in English student at IFL, RUPP.
              Studying both disciplines keeps me curious about both implementation and human
              context.
            </p>
            <p className="about-bio about-bio--second">
              I value conceptual clarity over buzzwords — asking why something works, where a model
              fails, and whether what I build actually helps someone.
            </p>
          </div>

          <div className="about-portrait-wrap">
            <button
              type="button"
              className="about-portrait-capsule"
              onClick={() =>
                openLightbox(
                  [{ src: imgPersonalBook, alt: 'Raksa reading — warm portrait in front of vinyl and wood shelving' }],
                  0,
                  'Raksa'
                )
              }
              aria-label="Enlarge portrait of Raksa reading"
            >
              <img src={imgPersonalBook} alt="Raksa holding an open yellow book in front of wood shelving" width="1200" height="900" fetchPriority="high" decoding="async" />
            </button>
            <p className="about-coords">11.55° N · Phnom Penh</p>
          </div>
        </div>
      </section>

      {/* ─── Stage 2: Concentric Skill Rings (Archive Paper) ───────────── */}
      <section className="stage stage--paper about-skills" aria-labelledby="skills-heading">
        <div className="stage-inner about-skills__inner">
          <div className="skill-rings-stage" aria-hidden="true">
            <img src={svgSkillRings} alt="" className="skill-rings-svg" loading="lazy" decoding="async" />
            <span className="skill-rings-core-label">core</span>

            {skillNodes.map((node) => {
              const isDimmed = activeTier !== null && activeTier !== node.tier;
              const isHighlighted = activeTier === node.tier;
              return (
                <div
                  key={node.name}
                  className={`skill-node skill-node--${node.tier} ${isDimmed ? 'is-dimmed' : ''} ${isHighlighted ? 'is-active' : ''}`}
                >
                  <span
                    className="skill-node__dot"
                    style={{ left: `${node.dotX}%`, top: `${node.dotY}%` }}
                  />
                  <span
                    className="skill-node__label"
                    style={{ left: `${node.lblX}%`, top: `${node.lblY}%` }}
                  >
                    {node.name}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="about-skills__legend">
            <h2 id="skills-heading" className="about-skills__title">
              Exposure is not
              <br />
              mastery.
            </h2>
            <p className="about-skills__desc">
              Skills don’t sit in flat columns — they sit at different distances of confidence. I
              keep exploring honestly without inflating what I’ve only touched.
            </p>

            <div className="skill-tier-list" role="group" aria-label="Highlight skill orbit tier">
              {skillTiers.map((tier) => {
                const selected = activeTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    className={`skill-tier-btn ${selected ? 'is-selected' : ''}`}
                    onMouseEnter={() => setActiveTier(tier.id)}
                    onMouseLeave={() => setActiveTier(null)}
                    onClick={() => setActiveTier((prev) => (prev === tier.id ? null : tier.id))}
                    aria-pressed={selected}
                  >
                    <span className={`tier-dot tier-dot--${tier.id}`} aria-hidden="true" />
                    <span className="tier-copy">
                      <span className="tier-title">{tier.title}</span>
                      <span className="tier-desc">{tier.desc}</span>
                      <span className="tier-mobile-items">{tier.items}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stage 3: Diagonal Education Path (Warm Stone) ─────────────── */}
      <section className="stage stage--stone about-edu" aria-labelledby="education-heading">
        <div className="stage-inner about-edu__inner">
          <h2 id="education-heading" className="sr-only">Education Path</h2>
          <img src={svgWindingPath} alt="" className="edu-winding-path" aria-hidden="true" loading="lazy" decoding="async" />

          {/* Stop 1 — AUPP */}
          <article className="edu-stop edu-stop--aupp">
            <h3 className="edu-title edu-title--serif">B.S. Software Development</h3>
            <p className="edu-sub">AUPP · Year 4 · AMT full-ride scholarship</p>
            <button
              type="button"
              className="edu-photo edu-photo--aupp"
              onClick={() => openLightbox(educationGallery, 0, 'Education Journey')}
              aria-label="Enlarge AUPP coding lab photo"
            >
              <img src={imgAuppLab} alt="AUPP students working on laptops in class" width="1200" height="900" loading="lazy" decoding="async" />
            </button>
          </article>

          {/* Stop 2 — IFL */}
          <article className="edu-stop edu-stop--ifl">
            <h3 className="edu-title edu-title--serif-italic">B.A. in English</h3>
            <p className="edu-sub">
              IFL, Royal University of Phnom Penh · Year 3 · 2nd Most Outstanding Student (AY
              2025–26)
            </p>
            <button
              type="button"
              className="edu-photo edu-photo--ifl"
              onClick={() => openLightbox(educationGallery, 1, 'Education Journey')}
              aria-label="Enlarge IFL Excellence Award certificate photo"
            >
              <img src={imgIflAward} alt="IFL Excellence Award certificate beside a Canon digital camera" width="676" height="1200" loading="lazy" decoding="async" />
            </button>
          </article>

          {/* Stop 3 — Spring GEP 12 */}
          <article className="edu-stop edu-stop--spring">
            <h3 className="edu-title edu-title--bold">GEP 12 (Top 3) &amp; IELTS 6.5</h3>
            <p className="edu-sub edu-sub--graphite">
              Spring Education Center · full IELTS prep scholarship
            </p>
            <button
              type="button"
              className="edu-photo edu-photo--spring"
              onClick={() => openLightbox(educationGallery, 2, 'Education Journey')}
              aria-label="Enlarge Spring Education Center graduation portrait"
            >
              <img src={imgSpringGrad} alt="Raksa holding his Spring Education Center graduation folio" width="900" height="1200" loading="lazy" decoding="async" />
            </button>
          </article>

          {/* Stop 4 — BacII */}
          <article className="edu-stop edu-stop--bacii">
            <h3 className="edu-title edu-title--bold">BacII National Exam — Grade A</h3>
            <p className="edu-sub edu-sub--italic">
              Other scholarship opportunities: RUPP, AUB, UC, CADT &amp; Spring Ed.
            </p>
            <button
              type="button"
              className="edu-photo edu-photo--hs"
              onClick={() => openLightbox(educationGallery, 3, 'Education Journey')}
              aria-label="Enlarge high school graduating cohort illustration"
            >
              <img src={imgHsGouache} alt="Editorial gouache vignette of Cambodian high school cohort" width="1200" height="800" loading="lazy" decoding="async" />
            </button>
          </article>
        </div>
      </section>

      {/* ─── Stage 4: Fanned Certificate Ribbon (Archive Paper) ────────── */}
      <section className="stage stage--paper about-certs" aria-labelledby="certs-heading">
        <div className="stage-inner about-certs__inner">
          <header className="certs-header">
            <h2 id="certs-heading" className="certs-title">
              Fifteen artifacts of learning
            </h2>
            <p className="certs-sub">
              Meta, Edureka, Johns Hopkins, IBM, Google · plus AWS Academy (Cloud Foundations,
              Architecting &amp; Operations)
            </p>
          </header>

          <div className="certs-ribbon" aria-label="15 verified certificates and badges">
            <div className="certs-row certs-row--top">
              {topCerts.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  className="cert-card cert-card--top"
                  style={{ '--rot': `${certRotations[idx]}deg`, '--offset-y': `${idx % 2 === 0 ? 0 : 22}px` }}
                  onClick={() => openLightbox(certGallery, idx, 'Verified Certificates')}
                  title={`${cert.title} — ${cert.issuer} (${cert.date})`}
                  aria-label={`Inspect ${cert.title} certificate from ${cert.issuer}`}
                >
                  <img src={cert.image} alt={`${cert.title} — ${cert.issuer}`} loading="lazy" decoding="async" />
                  <span className="cert-card__tooltip">{cert.title}</span>
                </button>
              ))}
            </div>

            <div className="certs-row certs-row--bottom">
              {bottomCerts.map((cert, idx) => {
                const globalIdx = idx + 8;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    className="cert-card cert-card--bottom"
                    style={{ '--rot': `${certRotations[globalIdx]}deg`, '--offset-y': `${idx % 2 === 0 ? 18 : -4}px` }}
                    onClick={() => openLightbox(certGallery, globalIdx, 'Verified Certificates')}
                    title={`${cert.title} — ${cert.issuer} (${cert.date})`}
                    aria-label={`Inspect ${cert.title} certificate from ${cert.issuer}`}
                  >
                    <img src={cert.image} alt={`${cert.title} — ${cert.issuer}`} loading="lazy" decoding="async" />
                    <span className="cert-card__tooltip">{cert.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="certs-verify-wrap">
            <button
              type="button"
              className="certs-verify-toggle"
              onClick={() => setShowVerifyLinks((prev) => !prev)}
              aria-expanded={showVerifyLinks}
            >
              {showVerifyLinks ? 'Hide Coursera verification links −' : `Verify ${verifiableCerts.length} Coursera credentials →`}
            </button>

            {showVerifyLinks && (
              <ul className="certs-verify-list">
                {verifiableCerts.map((cert) => (
                  <li key={cert.id}>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certs-verify-link"
                    >
                      <span>{cert.title}</span>
                      <span className="certs-verify-meta">
                        {cert.issuer} · {cert.date}
                        <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {lightboxState && (
        <Lightbox
          images={lightboxState.images}
          initialIndex={lightboxState.initialIndex}
          title={lightboxState.title}
          onClose={() => setLightboxState(null)}
        />
      )}
    </div>
  );
}
