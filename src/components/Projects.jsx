import { useState } from 'react';
import Lightbox from './Lightbox.jsx';

import imgWanderlyPitch from '../assets/orbital/wanderly-pitch-gouache.webp';
import imgWanderlyCert from '../assets/orbital/wanderly-aim-cert.webp';
import imgWanderlyStudio from '../assets/orbital/wanderly-studio.webp';
import imgEngitalizeLogo from '../assets/orbital/engitalize-logo.png';
import imgEngitalizeQr from '../assets/orbital/engitalize-qr.webp';
import imgSkyline from '../assets/orbital/skyline-haze.webp';
import imgUxSketch from '../assets/orbital/ux-sketch-collage.webp';
import imgAuppClassroom from '../assets/orbital/aupp-classroom.webp';

import svgEngitalizeOrbit from '../assets/orbital/engitalize-orbit-diagram.svg';
import svgEdgeTopology from '../assets/orbital/edge-topology-diagram.svg';
import svgCnnPipeline from '../assets/orbital/cnn-inference-pipeline.svg';
import svgScatterLarge from '../assets/orbital/scatter-r2-large.svg';

import '../styles/Projects.css';

const filterTabs = ['All', 'Web', 'Data & ML', 'UX Research'];

const wanderlyGallery = [
  { src: imgWanderlyPitch, alt: 'Wanderly — FirstWave AI in Motion stage pitch (editorial gouache vignette)' },
  { src: imgWanderlyCert, alt: 'WanderlyKH — Certificate of Completion, FirstWave AI in Motion 2026' },
  { src: imgWanderlyStudio, alt: 'Wanderly — Behind-the-scenes studio shoot' }
];

const sisGallery = [
  { src: imgUxSketch, alt: 'Hand-drawn wireframe sketches for the AUPP SIS redesign' },
  { src: imgAuppClassroom, alt: 'AUPP students working on laptops in natural window light' }
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All');
  const [lightboxState, setLightboxState] = useState(null);

  const showCategory = (category) => activeTab === 'All' || activeTab === category;

  const openLightbox = (images, initialIndex, title) => {
    setLightboxState({ images, initialIndex, title });
  };

  return (
    <div className="works-page">
      {/* ─── Stage 1: Open Title & Filter Tabs ─────────────────────────── */}
      <section className="stage stage--paper works-header" aria-labelledby="works-heading">
        <div className="stage-inner works-header__inner">
          <h1 id="works-heading" className="works-title">
            <span className="works-title__italic">Selected</span>{' '}
            <span className="works-title__bold">Works</span>
          </h1>

          <div className="works-tabs" role="tablist" aria-label="Filter works by category">
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`works-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Stage 2: Wanderly Spotlight (Web) ─────────────────────────── */}
      {showCategory('Web') && (
        <section className="stage stage--stone works-wanderly" aria-labelledby="proj-wanderly-heading">
          <div className="stage-inner works-wanderly__inner">
            <div className="works-wanderly__copy">
              <p className="stage-eyebrow stage-eyebrow--orange">
              </p>
              <h2 id="proj-wanderly-heading" className="works-wanderly__title">
                Wanderly
              </h2>
              <p className="works-wanderly__desc">
                Travel &amp; discovery startup built across an 8-week FirstWave AI in Motion
                accelerator and 3+ month sprint — owning frontend interface design, usability
                flows, ideation, and pitch videography.
              </p>
            </div>

            <div className="works-wanderly__collage">
              <button
                type="button"
                className="wplate wplate--pitch"
                onClick={() => openLightbox(wanderlyGallery, 0, 'Wanderly × FirstWave AIM')}
                aria-label="Enlarge Wanderly FirstWave pitch vignette"
              >
                <img src={imgWanderlyPitch} alt="Wanderly founders pitching on stage at FirstWave AI in Motion" width="1200" height="800" decoding="async" />
              </button>
              <button
                type="button"
                className="wplate wplate--cert"
                onClick={() => openLightbox(wanderlyGallery, 1, 'Wanderly × FirstWave AIM')}
                aria-label="Enlarge WanderlyKH Certificate of Completion"
              >
                <img src={imgWanderlyCert} alt="Framed WanderlyKH certificate from FirstWave AI in Motion" width="676" height="1200" decoding="async" />
              </button>
              <button
                type="button"
                className="wplate wplate--studio"
                onClick={() => openLightbox(wanderlyGallery, 2, 'Wanderly × FirstWave AIM')}
                aria-label="Enlarge Wanderly studio shoot portrait"
              >
                <img src={imgWanderlyStudio} alt="Behind-the-scenes Wanderly studio portrait" width="1200" height="900" decoding="async" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ─── Stage 3: Engitalize Orbital (Web) ─────────────────────────── */}
      {showCategory('Web') && (
        <section className="stage stage--ink works-engitalize" aria-labelledby="proj-eng-heading">
          <div className="stage-inner works-engitalize__inner">
            {/* Arched Brand & QR Plaque */}
            <a
              href="https://engitalize.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="works-eng-plaque"
              aria-label="Open Engitalize live web app"
            >
              <div className="works-eng-plaque__logo">
                <img src={imgEngitalizeLogo} alt="Engitalize" width="747" height="199" loading="lazy" decoding="async" />
              </div>
              <div className="works-eng-plaque__rule" aria-hidden="true" />
              <div className="works-eng-plaque__qr">
                <img src={imgEngitalizeQr} alt="QR code for engitalize.vercel.app" width="512" height="512" loading="lazy" decoding="async" />
              </div>
              <span className="works-eng-plaque__caption">SCAN · ENGITALIZE.VERCEL.APP</span>
            </a>

            <div className="works-eng-content">
              <div className="works-eng-top">
                <h2 id="proj-eng-heading" className="works-eng-title">
                  Engitalize
                </h2>
                <a
                  href="https://engitalize.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="works-eng-link"
                >
                  engitalize.vercel.app ↗
                </a>
              </div>
              <p className="works-eng-desc">
                An English-learning ecosystem concept for Cambodia — focused on shipping a small,
                working MVP before attempting the full marketplace.
              </p>

              <div className="works-eng-orbit" role="img" aria-label="Engitalize MVP Core orbiting Assessments, Quizzes, Flashcards, Resources, and future Tutor Marketplace">
                <img src={svgEngitalizeOrbit} alt="" className="works-eng-orbit__svg" loading="lazy" decoding="async" />
                <span className="works-eng-core">
                  MVP
                  <br />
                  Core
                </span>
                <span className="works-eng-pill works-eng-pill--assessments">Assessments</span>
                <span className="works-eng-pill works-eng-pill--quizzes">Quizzes</span>
                <span className="works-eng-pill works-eng-pill--flashcards">Flashcards</span>
                <span className="works-eng-pill works-eng-pill--resources">Resources</span>
                <span className="works-eng-pill works-eng-pill--later">Tutor Marketplace · later</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── Stage 4: eTutorio Edge Architecture (Web) ─────────────────── */}
      {showCategory('Web') && (
        <section className="stage stage--paper works-etutorio" aria-labelledby="proj-etutorio-heading">
          <div className="stage-inner works-etutorio__inner">
            <div
              className="works-edge-diagram"
              role="img"
              aria-label="Cloudflare Workers edge topology connecting Browser Client to Cloudflare Edge Worker to Tutor and Session Store"
            >
              <img src={svgEdgeTopology} alt="" className="works-edge-diagram__svg" loading="lazy" decoding="async" />
              <span className="et-label et-label--top">ZERO SERVER OVERHEAD · GLOBAL EDGE RUNTIME</span>
              <span className="et-label et-label--browser">
                Browser
                <br />
                Client
              </span>
              <span className="et-label et-label--worker">
                Cloudflare
                <br />
                Edge Worker
              </span>
              <span className="et-label et-label--store">
                Tutor &amp;
                <br />
                Session Store
              </span>
              <span className="et-label et-label--req">EDGE REQUEST</span>
              <span className="et-label et-label--lat">LOW LATENCY</span>
              <span className="et-label et-label--bottom">
                Cloudflare Workers · Scheduling · Session Tracking
              </span>
            </div>

            <div
              className="works-mobile-edge"
              role="img"
              aria-label="Browser connects via Request to Cloudflare Edge Worker and via Low Latency to Sessions. Zero server overhead on Cloudflare Workers."
            >
              <svg viewBox="0 0 350 96" className="works-mobile-edge__svg" aria-hidden="true">
                <path
                  d="M 68 38 Q 110 24 146 38"
                  stroke="#728477"
                  strokeWidth="1.25"
                  strokeDasharray="3 3"
                  fill="none"
                />
                <text
                  x="107"
                  y="21"
                  textAnchor="middle"
                  fill="#728477"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="7.5"
                >
                  REQUEST
                </text>
                <path
                  d="M 204 38 Q 240 24 282 38"
                  stroke="#E66A42"
                  strokeWidth="1.5"
                  fill="none"
                />
                <text
                  x="243"
                  y="21"
                  textAnchor="middle"
                  fill="#E66A42"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="7.5"
                >
                  LOW LATENCY
                </text>
                <circle cx="46" cy="46" r="24" fill="#FAF8F3" stroke="#D8D3C6" strokeWidth="1" />
                <text
                  x="46"
                  y="49"
                  textAnchor="middle"
                  fill="#202521"
                  fontFamily="Manrope, sans-serif"
                  fontSize="9"
                  fontWeight="500"
                >
                  Browser
                </text>
                <circle cx="175" cy="46" r="30" fill="#FAF8F3" stroke="#E66A42" strokeWidth="1.75" />
                <text
                  x="175"
                  y="43"
                  textAnchor="middle"
                  fill="#202521"
                  fontFamily="Manrope, sans-serif"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  Edge
                </text>
                <text
                  x="175"
                  y="55"
                  textAnchor="middle"
                  fill="#202521"
                  fontFamily="Manrope, sans-serif"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  Worker
                </text>
                <circle cx="304" cy="46" r="24" fill="#FAF8F3" stroke="#D8D3C6" strokeWidth="1" />
                <text
                  x="304"
                  y="49"
                  textAnchor="middle"
                  fill="#202521"
                  fontFamily="Manrope, sans-serif"
                  fontSize="9"
                  fontWeight="500"
                >
                  Sessions
                </text>
                <text
                  x="175"
                  y="90"
                  textAnchor="middle"
                  fill="#858780"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8"
                >
                  Zero server overhead · Cloudflare Workers
                </text>
              </svg>
            </div>

            <div className="works-etutorio__copy">
              <h2 id="proj-etutorio-heading" className="works-etutorio__title">
                eTutorio
              </h2>
              <p className="works-etutorio__desc">
                A lightweight home tutoring management platform deployed directly on Cloudflare
                Workers edge infrastructure — keeping scheduling, tutor-student tracking, and
                routing fast without managing traditional servers.
              </p>
              <a
                href="https://etutorio.tutor-kh.workers.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="works-orange-link"
              >
                etutorio.tutor-kh.workers.dev →
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ─── Stage 5: Traffic Sign Classifier (Data & ML) ──────────────── */}
      {showCategory('Data & ML') && (
        <section className="stage stage--ink works-traffic" aria-labelledby="proj-traffic-heading">
          <div className="stage-inner works-traffic__inner">
            <div
              className="works-cnn-diagram"
              role="img"
              aria-label="CNN road sign inference pipeline with input sign shapes, Conv2D, ReLU and Pool, Feature Map, Dense and Softmax layers, and illustrative STOP, YIELD, LIMIT confidence scores"
            >
              <img src={svgCnnPipeline} alt="" className="works-cnn-diagram__svg" loading="lazy" decoding="async" />
              <span className="cn-label cn-label--input">INPUT SIGNS</span>
              <span className="cn-label cn-label--l1">Conv2D</span>
              <span className="cn-label cn-label--l2">ReLU + Pool</span>
              <span className="cn-label cn-label--l3">Feature Map</span>
              <span className="cn-label cn-label--l4">Dense + Softmax</span>
              <span className="cn-label cn-label--pipe">CNN PIPELINE</span>
              <span className="cn-label cn-label--conf">SOFTMAX CONFIDENCE</span>
              <span className="cn-label cn-label--stop">STOP 0.96</span>
              <span className="cn-label cn-label--yield">YIELD 0.03</span>
              <span className="cn-label cn-label--limit">LIMIT 0.01</span>
              <span className="cn-label cn-label--foot">
                ILLUSTRATIVE INFERENCE · HUGGING FACE SPACES
              </span>
            </div>

            <div
              className="works-mobile-cnn"
              role="img"
              aria-label="CNN road sign classifier shapes connected to illustrative softmax confidence bars: STOP 0.96, YIELD 0.03, LIMIT 0.01."
            >
              <svg viewBox="0 0 350 94" className="works-mobile-cnn__svg" aria-hidden="true">
                <polygon points="18,18 34,18 46,30 46,46 34,58 18,58 6,46 6,30" fill="#E66A42" />
                <circle cx="76" cy="38" r="18" fill="none" stroke="#728477" strokeWidth="2" />
                <polygon
                  points="124,20 142,56 106,56"
                  fill="none"
                  stroke="#858780"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <text
                  x="74"
                  y="79"
                  textAnchor="middle"
                  fill="#858780"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8"
                >
                  CNN · Softmax (illustrative)
                </text>
                <line
                  x1="150"
                  y1="38"
                  x2="168"
                  y2="38"
                  stroke="#4D544E"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <text
                  x="176"
                  y="14"
                  fill="#F3F0E8"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8.5"
                  fontWeight="600"
                >
                  STOP 0.96
                </text>
                <rect x="176" y="19" width="168" height="8" rx="4" fill="#2D342F" />
                <rect x="176" y="19" width="161" height="8" rx="4" fill="#E66A42" />
                <text
                  x="176"
                  y="42"
                  fill="#9CA39B"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8.5"
                >
                  YIELD 0.03
                </text>
                <rect x="176" y="47" width="168" height="8" rx="4" fill="#2D342F" />
                <rect x="176" y="47" width="18" height="8" rx="4" fill="#728477" />
                <text
                  x="176"
                  y="70"
                  fill="#9CA39B"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8.5"
                >
                  LIMIT 0.01
                </text>
                <rect x="176" y="75" width="168" height="8" rx="4" fill="#2D342F" />
                <rect x="176" y="75" width="10" height="8" rx="4" fill="#858780" />
              </svg>
            </div>

            <div className="works-traffic__copy">
              <h2 id="proj-traffic-heading" className="works-traffic__title">
                Traffic Sign{' '}
                <br />
                Classifier
              </h2>
              <p className="works-traffic__desc">
                Convolutional neural network trained to classify road signs from real images and
                deployed as an interactive inference web app on Hugging Face Spaces.
              </p>
              <div className="works-traffic__links">
                <a
                  href="https://huggingface.co/spaces/sasasainsacnenow/traffic-sign-detector"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="works-orange-link"
                >
                  Hugging Face Live →
                </a>
                <span className="works-link-dot" aria-hidden="true">·</span>
                <a
                  href="https://github.com/Naraksa/traffic-sign-detector"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="works-orange-link"
                >
                  <span className="works-gh-full">github.com/Naraksa/traffic-sign-detector →</span>
                  <span className="works-gh-short">GitHub →</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── Stage 6: Polluted Air Detector (Data & ML) ────────────────── */}
      {showCategory('Data & ML') && (
        <section className="stage stage--paper works-air" aria-labelledby="proj-air-heading">
          <div className="stage-inner works-air__inner">
            <div className="works-air__copy">
              <h2 id="proj-air-heading" className="works-air__title">
                Polluted Air Detector
              </h2>
              <div className="works-air__scatter">
                <img
                  src={svgScatterLarge}
                  alt="Linear regression scatter plot showing R-squared approximately minus 0.03"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="works-air__desc">
                Python &amp; Flask 7-day PM2.5/PM10 predictor with health guidance and alerts for
                Phnom Penh. Retaining R² ≈ -0.03 publicly demonstrates honest evaluation and
                awareness of model limitations.
              </p>
              <a
                href="https://github.com/Naraksa/Pollutedairpoject"
                target="_blank"
                rel="noopener noreferrer"
                className="works-sage-link"
              >
                github.com/Naraksa/Pollutedairpoject ↗
              </a>
            </div>

            <div className="works-air__photo">
              <img src={imgSkyline} alt="Phnom Penh skyline at dusk over the Mekong river" width="1200" height="514" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>
      )}

      {/* ─── Stage 7: AUPP Student Information System (UX Research) ────── */}
      {showCategory('UX Research') && (
        <section className="stage stage--stone works-sis" aria-labelledby="proj-sis-heading">
          <div className="stage-inner works-sis__inner">
            <div className="works-sis__copy">
              <h2 id="proj-sis-heading" className="works-sis__title">
                AUPP Student
                <br />
                Information System
              </h2>
              <p className="works-sis__desc">
                An academic UX/UI redesign anchored in student interviews, real frustration
                points, personas, and clearer information architecture — proving design begins
                with listening.
              </p>
            </div>

            <div className="works-sis__collage">
              <button
                type="button"
                className="works-sis__wireframe"
                onClick={() => openLightbox(sisGallery, 0, 'AUPP SIS Redesign')}
                aria-label="Enlarge AUPP SIS wireframe sketches"
              >
                <img src={imgUxSketch} alt="Hand-drawn wireframe sketches for the AUPP SIS redesign" width="1200" height="514" loading="lazy" decoding="async" />
              </button>

              <button
                type="button"
                className="works-sis__classroom"
                onClick={() => openLightbox(sisGallery, 1, 'AUPP SIS Redesign')}
                aria-label="Enlarge AUPP classroom context photo"
              >
                <img src={imgAuppClassroom} alt="AUPP students working on laptops in natural window light" width="1200" height="900" loading="lazy" decoding="async" />
              </button>

              <blockquote className="works-sis-slip works-sis-slip--light">
                <p className="works-sis-slip__quote">
                  “I never know which prerequisite actually unlocks next term.”
                </p>
                <cite className="works-sis-slip__cite">interview synthesis</cite>
              </blockquote>

              <div className="works-sis-slip works-sis-slip--dark">
                <h3>Redesign Direction</h3>
                <p>
                  Clear status hierarchy, single-glance enrollment progress, and calmer student
                  navigation.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── Stage 8: Additional Archive Works (Web) ───────────────────── */}
      {showCategory('Web') && (
        <section className="stage stage--paper works-archive" aria-label="Additional archive works">
          <div className="stage-inner works-archive__inner">
            <p className="works-archive__eyebrow">ADDITIONAL ARCHIVE WORKS</p>

            <a
              href="https://khmer-literature-character-analysis.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="works-archive-row works-archive-row--khmer"
            >
              <span className="works-archive-title works-archive-title--italic">
                Khmer Living Archive
              </span>
              <span className="works-archive-meta">React · Vercel · Live →</span>
            </a>

            <div className="works-archive-row works-archive-row--mastermind">
              <a
                href="https://english-mastermind.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="works-archive-title"
              >
                English Mastermind
              </a>
              <span className="works-archive-meta">
                React · Quiz App ·{' '}
                <a
                  href="https://english-mastermind.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="works-archive-sublink"
                >
                  Live
                </a>{' '}
                /{' '}
                <a
                  href="https://github.com/Naraksa/quiz-app-final-project-group-07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="works-archive-sublink"
                >
                  Code →
                </a>
              </span>
            </div>
          </div>
        </section>
      )}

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
