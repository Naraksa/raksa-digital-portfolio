import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Lightbox from './Lightbox.jsx';

import imgPortrait from '../assets/orbital/hero-portrait.webp';
import imgCodec from '../assets/orbital/hero-codec.webp';
import imgWanderlyPitch from '../assets/orbital/wanderly-pitch-gouache.webp';
import imgWanderlyCert from '../assets/orbital/wanderly-aim-cert.webp';
import imgWanderlyStudio from '../assets/orbital/wanderly-studio.webp';
import imgEngitalizeLogo from '../assets/orbital/engitalize-logo.png';
import imgEngitalizeQr from '../assets/orbital/engitalize-qr.webp';
import imgSkyline from '../assets/orbital/skyline-haze.webp';
import imgUxSketch from '../assets/orbital/ux-sketch-collage.webp';
import imgAuppLab from '../assets/orbital/aupp-lab.webp';
import imgIflAward from '../assets/orbital/ifl-award-portrait.webp';
import imgUnitour from '../assets/orbital/unitour-gouache.webp';

import svgArrowSignal from '../assets/orbital/arrow-signal.svg';
import svgArrowInk from '../assets/orbital/arrow-ink.svg';
import svgNebulaMineral from '../assets/orbital/nebula-mineral.svg';
import svgNebulaOrange from '../assets/orbital/nebula-orange.svg';
import svgOrbitalArcsHero from '../assets/orbital/orbital-arcs-hero.svg';
import svgOrbitalArcsEng from '../assets/orbital/orbital-arcs-engitalize.svg';
import svgMvpOrbitArcs from '../assets/orbital/mvp-orbit-arcs.svg';
import svgMiniEdgeArc from '../assets/orbital/mini-edge-arc.svg';
import svgMiniCnnMotif from '../assets/orbital/mini-cnn-motif.svg';
import svgDiagonalWash from '../assets/orbital/diagonal-stone-wash.svg';
import svgScatterR2 from '../assets/orbital/scatter-r2.svg';
import svgVennLeft from '../assets/orbital/venn-left.svg';
import svgVennRight from '../assets/orbital/venn-right.svg';

import '../styles/Hero.css';

const wanderlyGallery = [
  { src: imgWanderlyPitch, alt: 'Wanderly — FirstWave AI in Motion stage pitch (editorial gouache vignette)' },
  { src: imgWanderlyCert, alt: 'WanderlyKH — Certificate of Completion, FirstWave AI in Motion 2026' },
  { src: imgWanderlyStudio, alt: 'Wanderly — Behind-the-scenes studio shoot' }
];

const dualDegreeGallery = [
  { src: imgAuppLab, alt: 'AUPP Software Development — classroom coding session' },
  { src: imgIflAward, alt: 'IFL, RUPP — 2nd Most Outstanding Student Excellence Award (AY 2025–26)' }
];

const closingGallery = [
  { src: imgUnitour, alt: 'Digital Connect University Tour auditorium (editorial gouache vignette)' }
];

export default function Hero() {
  const [lightboxState, setLightboxState] = useState(null);
  const heroRef = useRef(null);
  const parallaxRef = useRef({ x: 0, y: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = null;
    const handleMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      if (e.clientY > rect.bottom + 120) return;
      const nx = (e.clientX / rect.width - 0.5) * 2;
      const ny = (e.clientY / Math.max(rect.height, 1) - 0.5) * 2;
      parallaxRef.current = { x: nx, y: ny };
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          setOffset({ x: parallaxRef.current.x, y: parallaxRef.current.y });
          rafId = null;
        });
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const openLightbox = (images, initialIndex, title) => {
    setLightboxState({ images, initialIndex, title });
  };

  return (
    <div className="orbital-home">
      {/* ─── Stage 1: Orbital Hero (Deep Ink) ──────────────────────────── */}
      <section ref={heroRef} className="stage stage--ink stage-hero" aria-labelledby="hero-heading">
        <div className="stage-inner stage-hero__inner">
          {/* Ambient Nebulae & Orbital Arcs */}
          <div
            className="hero-nebula hero-nebula--mineral"
            aria-hidden="true"
            style={{ transform: `translate3d(${offset.x * -10}px, ${offset.y * -8}px, 0)` }}
          >
            <img src={svgNebulaMineral} alt="" className="hero-svg-fill" width="960" height="960" decoding="async" />
          </div>
          <div
            className="hero-nebula hero-nebula--orange"
            aria-hidden="true"
            style={{ transform: `translate3d(${offset.x * 12}px, ${offset.y * 10}px, 0)` }}
          >
            <img src={svgNebulaOrange} alt="" className="hero-svg-fill" width="720" height="720" decoding="async" />
          </div>
          <div
            className="hero-orbital-arcs"
            aria-hidden="true"
            style={{ transform: `translate3d(${offset.x * 5}px, ${offset.y * 4}px, 0)` }}
          >
            <img
              src={svgOrbitalArcsHero}
              alt=""
              className="hero-svg-fill"
              width="1335"
              height="860"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          {/* Left Editorial Statement */}
          <div className="hero-copy">
            <h1 id="hero-heading" className="hero-title">
              <span className="hero-title__line hero-title__line--curious">Curious</span>
              <span className="hero-title__line hero-title__line--nature">by nature.</span>
              <span className="hero-title__line hero-title__line--building">Building by intention.</span>
            </h1>

            <p className="hero-bio">
              Raksa — Fourth-year Software Development major at AUPP (AMT scholar), third-year
              English major at IFL (RUPP). Building practical web tools, exploring UX &amp; ML,
              and working with youth tech communities in Cambodia.
            </p>

            <div className="hero-actions">
              <a href="#dual-degree-stage" className="btn-ci btn-ci--signal">
                <span>Explore the orbit</span>
                <img src={svgArrowSignal} alt="" width="15" height="15" aria-hidden="true" />
              </a>
              <Link to="/about" className="hero-notes-link">
                or read the notes →
              </Link>
            </div>
          </div>

          {/* Right Orbital Cluster */}
          <div className="hero-orbit-cluster">
            <div className="hero-portrait-capsule">
              <img
                src={imgPortrait}
                alt="Veasna Naraksa portrait"
                className="hero-portrait-img"
                width="760"
                height="732"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="hero-orb-build" aria-hidden="true">
              <span>build</span>
            </div>

            <button
              type="button"
              className="hero-fragment-codec"
              onClick={() => openLightbox([{ src: imgCodec, alt: 'CODE-C 2025 — Bamnang booth in Phnom Penh' }], 0, 'CODE-C 2025')}
              aria-label="Inspect CODE-C 2025 photo"
            >
              <img src={imgCodec} alt="Candid booth moment at CODE-C 2025" width="800" height="450" decoding="async" />
            </button>

            <div className="hero-field-note">
              <p className="hero-field-note__quote">- "My ideas are out of this world. My code, occasionally, isn't."</p>
              <p className="hero-field-note__meta">AUPP Software Dev · IFL English</p>
            </div>

            <div className="hero-r2-note" aria-hidden="true">
              <span className="hero-r2-note__val">R² ≈ -0.03</span>
              <span className="hero-r2-note__sub">honest models</span>
            </div>
          </div>

          {/* Bottom 5 Pillars */}
          <nav className="hero-pillars" aria-label="Five content pillars">
            <Link to="/projects" className="hero-pillar">build</Link>
            <Link to="/about" className="hero-pillar">think</Link>
            <Link to="/community" className="hero-pillar">connect</Link>
            <Link to="/projects" className="hero-pillar">create</Link>
            <Link to="/resume" className="hero-pillar">become</Link>
          </nav>
        </div>
      </section>

      {/* ─── Stage 1A: Dual-Degree Venn (Archive Paper) ────────────────── */}
      <section id="dual-degree-stage" className="stage stage--paper stage-venn" aria-label="Dual degree background">
        <div className="stage-inner stage-venn__inner">
          <img src={svgVennLeft} alt="" className="venn-circle venn-circle--left" aria-hidden="true" loading="lazy" decoding="async" />
          <img src={svgVennRight} alt="" className="venn-circle venn-circle--right" aria-hidden="true" loading="lazy" decoding="async" />

          <div className="venn-label venn-label--left">
            <h2 className="venn-label__title">
              B.S. Software
              <br />
              Development
            </h2>
            <p className="venn-label__sub">
              AUPP · Year 4
              <br />
              AMT Full-Ride
            </p>
          </div>

          <blockquote className="venn-quote">
            “Software explains how systems behave. Language explains how people make sense of them.”
          </blockquote>

          <div className="venn-label venn-label--right">
            <h2 className="venn-label__title">
              B.A. in
              <br />
              English
            </h2>
            <p className="venn-label__sub">
              IFL, RUPP
              <br />
              Year 3
            </p>
          </div>

          <button
            type="button"
            className="venn-photo venn-photo--aupp"
            onClick={() => openLightbox(dualDegreeGallery, 0, 'Dual Degree Life')}
            aria-label="Enlarge AUPP coding lab photo"
          >
            <img src={imgAuppLab} alt="AUPP students working on laptops in lab" width="1200" height="900" loading="lazy" decoding="async" />
          </button>

          <button
            type="button"
            className="venn-photo venn-photo--ifl"
            onClick={() => openLightbox(dualDegreeGallery, 1, 'Dual Degree Life')}
            aria-label="Enlarge IFL Excellence Award portrait"
          >
            <img src={imgIflAward} alt="Raksa holding the IFL Excellence Award certificate" width="1200" height="970" loading="lazy" decoding="async" />
          </button>
        </div>
      </section>

      {/* ─── Stage 1B: Wanderly Spotlight (Warm Stone) ─────────────────── */}
      <section id="wanderly-stage" className="stage stage--stone stage-wanderly" aria-labelledby="wanderly-heading">
        <div className="stage-inner stage-wanderly__inner">
          <div className="wanderly-copy">
            <h2 id="wanderly-heading" className="wanderly-title">Wanderly</h2>
            <p className="wanderly-desc">
              Travel &amp; discovery startup built across an 8-week accelerator and 3+ month sprint
              — owning frontend design, usability flows, ideation, and pitch videography.
            </p>
          </div>

          <div className="wanderly-collage">
            <button
              type="button"
              className="plate plate--pitch"
              onClick={() => openLightbox(wanderlyGallery, 0, 'Wanderly × FirstWave AIM')}
              aria-label="Enlarge Wanderly FirstWave pitch illustration"
            >
              <img src={imgWanderlyPitch} alt="Wanderly founders pitching on stage at FirstWave AI in Motion" width="1200" height="800" loading="lazy" decoding="async" />
            </button>
            <button
              type="button"
              className="plate plate--cert"
              onClick={() => openLightbox(wanderlyGallery, 1, 'Wanderly × FirstWave AIM')}
              aria-label="Enlarge WanderlyKH Certificate of Completion"
            >
              <img src={imgWanderlyCert} alt="Framed WanderlyKH certificate from FirstWave AI in Motion" width="676" height="1200" loading="lazy" decoding="async" />
            </button>
            <button
              type="button"
              className="plate plate--studio"
              onClick={() => openLightbox(wanderlyGallery, 2, 'Wanderly × FirstWave AIM')}
              aria-label="Enlarge Wanderly studio shoot photo"
            >
              <img src={imgWanderlyStudio} alt="Behind-the-scenes Wanderly studio portrait" width="1200" height="900" loading="lazy" decoding="async" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── Stage 2: Engitalize Horizon (Archive Paper) ───────────────── */}
      <section className="stage stage--paper stage-engitalize" aria-labelledby="engitalize-heading">
        <div className="stage-inner stage-engitalize__inner">
          {/* Left Product Specimen Plate */}
          <div className="eng-plate">
            <img src={svgOrbitalArcsEng} alt="" className="eng-plate__arcs" aria-hidden="true" loading="lazy" decoding="async" />
            <div className="eng-plate__logo-wrap">
              <img src={imgEngitalizeLogo} alt="Engitalize" className="eng-plate__logo" width="747" height="199" loading="lazy" decoding="async" />
            </div>
            <p className="eng-plate__sub">Assessments · Quizzes · Flashcards · Resources</p>
            <div className="eng-plate__rule" aria-hidden="true" />
            <p className="eng-plate__note">
              Built lean first — shipping core study tools before marketplace scope.
            </p>

            <a
              href="https://engitalize.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="eng-qr-card"
              aria-label="Scan live MVP — open Engitalize"
            >
              <div className="eng-qr-card__img-wrap">
                <img src={imgEngitalizeQr} alt="QR code for engitalize.vercel.app" width="512" height="512" loading="lazy" decoding="async" />
              </div>
              <span className="eng-qr-card__caption">SCAN · LIVE MVP</span>
            </a>
          </div>

          {/* Straddling Display Heading + Orbit */}
          <h2 id="engitalize-heading" className="eng-title">Engitalize</h2>

          <div className="eng-copy">
            <p className="eng-desc">
              An English-learning ecosystem concept for Cambodia — deliberately starting as a lean,
              functional MVP rather than prematurely building everything at once.
            </p>
            <a
              href="https://engitalize.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="eng-live-link"
            >
              engitalize.vercel.app ↗
            </a>
          </div>

          <div className="eng-orbit">
            <img src={svgMvpOrbitArcs} alt="" className="eng-orbit__svg" aria-hidden="true" loading="lazy" decoding="async" />
            <span className="eng-pill eng-pill--assessments">Assessments</span>
            <span className="eng-pill eng-pill--quizzes">Quizzes</span>
            <span className="eng-pill eng-pill--flashcards">Flashcards</span>
            <span className="eng-pill eng-pill--resources">Resources</span>
            <span className="eng-pill eng-pill--later">Tutor Marketplace · later</span>
          </div>
        </div>
      </section>

      {/* ─── Stage 2B: eTutorio & Traffic Sign Classifier (Deep Ink) ───── */}
      <section className="stage stage--ink stage-dual-builds" aria-label="eTutorio and Traffic Sign Classifier">
        <div className="stage-inner stage-dual-builds__inner">
          <div className="dual-divider" aria-hidden="true" />

          {/* Left: eTutorio */}
          <article className="dual-col dual-col--etutorio">
            <h2 className="dual-title dual-title--etutorio">eTutorio</h2>
            <p className="dual-desc">
              Home tutoring management platform deployed directly on Cloudflare Workers edge
              runtime — lightweight scheduling and routing with zero traditional server overhead.
            </p>

            <div className="mini-edge-diagram" role="img" aria-label="Edge architecture flow from Browser to Edge Worker to Sessions">
              <img src={svgMiniEdgeArc} alt="" className="mini-edge-diagram__svg" loading="lazy" decoding="async" />
              <span className="edge-label edge-label--browser">Browser</span>
              <span className="edge-label edge-label--worker">Edge Worker</span>
              <span className="edge-label edge-label--sessions">Sessions</span>
            </div>

            <a
              href="https://etutorio.tutor-kh.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="dual-link"
            >
              etutorio.tutor-kh.workers.dev →
            </a>
          </article>

          {/* Right: Traffic Sign Classifier */}
          <article className="dual-col dual-col--traffic">
            <h2 className="dual-title dual-title--traffic">Traffic Sign Classifier</h2>
            <p className="dual-desc">
              Convolutional neural network trained to classify road signs from images and deployed
              as an interactive inference web app on Hugging Face Spaces.
            </p>

            <div className="mini-cnn-diagram" role="img" aria-label="CNN road-sign inference motif with illustrative STOP, YIELD, and LIMIT confidence bars">
              <img src={svgMiniCnnMotif} alt="" className="mini-cnn-diagram__svg" loading="lazy" decoding="async" />
              <span className="cnn-label cnn-label--stop">STOP 0.96</span>
              <span className="cnn-label cnn-label--yield">YIELD 0.03</span>
              <span className="cnn-label cnn-label--limit">LIMIT 0.01</span>
            </div>

            <a
              href="https://huggingface.co/spaces/sasasainsacnenow/traffic-sign-detector"
              target="_blank"
              rel="noopener noreferrer"
              className="dual-link"
            >
              Hugging Face Live →
            </a>
          </article>
        </div>
      </section>

      {/* ─── Stage 3: Diagonal Tension (Polluted Air & AUPP SIS) ──────── */}
      <section className="stage stage--paper stage-diagonal" aria-label="Polluted Air Detector and AUPP SIS Redesign">
        <div className="stage-inner stage-diagonal__inner">
          <img src={svgDiagonalWash} alt="" className="diagonal-wash" aria-hidden="true" loading="lazy" decoding="async" />

          {/* Left: Polluted Air Detector */}
          <article className="diag-air">
            <div className="diag-air__photo">
              <img src={imgSkyline} alt="Phnom Penh skyline at dusk over the Mekong river" width="1200" height="514" loading="lazy" decoding="async" />
            </div>
            <h2 className="diag-air__title">Polluted Air Detector</h2>
            <div className="diag-air__scatter">
              <img src={svgScatterR2} alt="Linear regression scatter plot showing R-squared approximately minus 0.03" width="560" height="184" loading="lazy" decoding="async" />
              <span className="diag-air__scatter-label">linear regression · R² ≈ -0.03</span>
            </div>
            <p className="diag-air__desc">
              Phnom Penh PM2.5/PM10 7-day forecast in Python &amp; Flask. The first linear model
              returned R² ≈ -0.03 — kept visible as an honest lesson in seasonal noise and
              evaluation.
            </p>
            <a
              href="https://github.com/Naraksa/Pollutedairpoject"
              target="_blank"
              rel="noopener noreferrer"
              className="diag-air__link"
            >
              View repository ↗
            </a>
          </article>

          {/* Right: AUPP SIS Redesign */}
          <article className="diag-sis">
            <div className="diag-sis__collage">
              <div className="diag-sis__photo">
                <img src={imgUxSketch} alt="Hand-drawn wireframe sketches for the AUPP SIS redesign" width="1200" height="514" loading="lazy" decoding="async" />
              </div>
              <div className="sis-slip sis-slip--light">
                <h3>Student Interviews</h3>
                <p>Where enrollment &amp; grade tracking frustrate real students.</p>
              </div>
              <div className="sis-slip sis-slip--dark">
                <h3>Redesigned SIS</h3>
                <p>Clearer hierarchy, fewer dead ends, humane usability.</p>
              </div>
            </div>
            <h2 className="diag-sis__title">AUPP Student Information System</h2>
            <p className="diag-sis__desc">
              UX research, personas, and interface redesign — starting from human frustration
              before writing code.
            </p>
          </article>
        </div>
      </section>

      {/* ─── Stage 4: Typographic River (Archive Works) ────────────────── */}
      <section className="stage stage--ink stage-river" aria-label="More projects from the archive">
        <div className="stage-inner stage-river__inner">
          <p className="river-eyebrow">MORE FROM THE ARCHIVE · CLICK TO EXPLORE</p>

          <a
            href="https://khmer-literature-character-analysis.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="river-row river-row--khmer"
          >
            <span className="river-title river-title--italic">Khmer Living Archive</span>
            <span className="river-meta">React · Vercel · Live →</span>
          </a>

          <a
            href="https://english-mastermind.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="river-row river-row--mastermind"
          >
            <span className="river-title">English Mastermind</span>
            <span className="river-meta">React · Quiz App · Live / Code →</span>
          </a>
        </div>
      </section>

      {/* ─── Stage 6: Quiet Closing (Archive Paper) ────────────────────── */}
      <section className="stage stage--paper stage-closing" aria-labelledby="closing-heading">
        <div className="stage-inner stage-closing__inner">
          <div className="closing-copy">
            <h2 id="closing-heading" className="closing-title">
              <span className="closing-title__primary">Still figuring things out.</span>
              <span className="closing-title__secondary">That’s kind of the point.</span>
            </h2>

            <Link to="/contact" className="btn-ci btn-ci--ink">
              <span>Start a Conversation</span>
              <img src={svgArrowInk} alt="" width="15" height="15" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className="closing-vignette"
            onClick={() => openLightbox(closingGallery, 0, 'University Tour')}
            aria-label="Enlarge university tour gouache illustration"
          >
            <img src={imgUnitour} alt="Gouache illustration of a crowded university auditorium during a Digital Connect tour" width="1200" height="800" loading="lazy" decoding="async" />
          </button>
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
