import { useState } from 'react';
import Lightbox from './Lightbox.jsx';
import heroCodecImg from '../assets/orbital/hero-codec.webp';
import commCharityGouache from '../assets/orbital/comm-charity-gouache.webp';
import commExpandingRipples from '../assets/orbital/comm-expanding-ripples.svg';
import commMouGouache from '../assets/orbital/comm-mou-gouache.webp';
import commEnglishClubGouache from '../assets/orbital/comm-english-club-gouache.webp';
import commDmeetupGouache from '../assets/orbital/comm-dmeetup-gouache.webp';
import unitourGouache from '../assets/orbital/unitour-gouache.webp';
import '../styles/Community.css';

const galleryImages = [
  {
    src: heroCodecImg,
    alt: 'CODE-C 2025 — candid documentary frame from the developer and technology community gathering.'
  },
  {
    src: commCharityGouache,
    alt: 'Spring Hope 2.0 — editorial gouache vignette honoring rural school outreach and fundraising.'
  },
  {
    src: commMouGouache,
    alt: 'AUPP x Bamnang MOU — editorial gouache vignette depicting campus partnership and student leadership.'
  },
  {
    src: commEnglishClubGouache,
    alt: 'Bamnang English Club — editorial gouache vignette of weekly lesson planning and peer tutoring.'
  },
  {
    src: commDmeetupGouache,
    alt: 'Digital Connect Meetup — editorial gouache vignette of youth workshops and community dialogue.'
  },
  {
    src: unitourGouache,
    alt: 'CADT University Tour — editorial gouache vignette from campus tours introducing students to digital pathways.'
  }
];

export default function Community() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  return (
    <div className="comm-page" id="community">
      {/* Stage 1 — Collage Opening */}
      <section className="comm-opening" aria-labelledby="comm-heading">
        <div className="comm-opening-stage">
          <button
            type="button"
            className="comm-hero-doc"
            onClick={() => openLightbox(0)}
            aria-label="Enlarge CODE-C 2025 documentary photo"
          >
            <img
              src={heroCodecImg}
              alt="CODE-C 2025 documentary frame"
              className="comm-cover-img"
              width="800"
              height="450"
              decoding="async"
            />
          </button>

          <h1 id="comm-heading" className="comm-display-title">
            Connect
          </h1>

          <button
            type="button"
            className="comm-charity-card"
            onClick={() => openLightbox(1)}
            aria-label="Enlarge Spring Hope 2.0 gouache vignette"
          >
            <img
              src={commCharityGouache}
              alt="Spring Hope 2.0 — editorial gouache vignette"
              className="comm-cover-img"
              width="1200"
              height="800"
              decoding="async"
            />
          </button>

          <p className="comm-opening-caption">
            Making learning and emerging technology more accessible to young people — combining
            candid documentary frames with editorial gouache vignettes to honor these moments
            while protecting participant privacy.
          </p>
        </div>
      </section>

      {/* Stage 2 — Expanding Gravity Ripples */}
      <section className="comm-ripples" aria-label="Community leadership across campus, national, and regional spheres">
        <div className="comm-ripples-stage">
          <img
            src={commExpandingRipples}
            alt=""
            aria-hidden="true"
            className="comm-ripples-bg"
            loading="lazy"
            decoding="async"
          />

          {/* Column 1 — Campus */}
          <div className="comm-col comm-col--campus">
            <span className="comm-scale-label comm-scale-label--campus">campus</span>

            <article className="comm-entry comm-entry--housing">
              <h2 className="comm-entry-title comm-entry-title--sans">
                Bamnang &amp; C4
                <br />
                Housing Rep
              </h2>
              <p className="comm-entry-body comm-entry-body--campus">
                Building inclusive student life, organizing activities, and proposing collaborative
                initiatives.
              </p>
            </article>

            <button
              type="button"
              className="comm-vignette comm-vignette--mou"
              onClick={() => openLightbox(2)}
              aria-label="Enlarge AUPP x Bamnang MOU gouache vignette"
            >
              <img
                src={commMouGouache}
                alt="AUPP x Bamnang MOU vignette"
                className="comm-cover-img comm-img-mou-filter"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </button>

            <article className="comm-entry comm-entry--club">
              <h2 className="comm-entry-title comm-entry-title--sans">
                Bamnang
                <br />
                English Club
              </h2>
              <p className="comm-entry-body comm-entry-body--campus">
                Weekly lesson planning and weekend tutoring focused on practical confidence.
              </p>
            </article>

            <button
              type="button"
              className="comm-vignette comm-vignette--club"
              onClick={() => openLightbox(3)}
              aria-label="Enlarge Bamnang English Club gouache vignette"
            >
              <img
                src={commEnglishClubGouache}
                alt="Bamnang English Club vignette"
                className="comm-cover-img"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>

          {/* Column 2 — National */}
          <div className="comm-col comm-col--national">
            <span className="comm-scale-label comm-scale-label--national">national</span>

            <article className="comm-entry comm-entry--dcc">
              <h2 className="comm-entry-title comm-entry-title--serif">
                Digital Community of Cambodia
                <br />
                &amp; Digital Connect
              </h2>
              <p className="comm-entry-body comm-entry-body--national">
                Core Team &amp; Fellow · 6 meetups, 3 university tours (AUPP, Paragon, CADT), and
                10 webinars reaching 1,000+ participants.
              </p>
            </article>

            <button
              type="button"
              className="comm-vignette comm-vignette--dmeetup"
              onClick={() => openLightbox(4)}
              aria-label="Enlarge Digital Connect Meetup gouache vignette"
            >
              <img
                src={commDmeetupGouache}
                alt="Digital Connect Meetup vignette"
                className="comm-cover-img"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </button>

            <article className="comm-entry comm-entry--spring">
              <h2 className="comm-entry-title comm-entry-title--sans-lg">
                Spring Student
                <br />
                Ambassador
              </h2>
              <p className="comm-entry-body comm-entry-body--spring">
                Career Village &amp; fundraising $3,000+ for rural primary school learning kits.
              </p>
            </article>

            <button
              type="button"
              className="comm-vignette comm-vignette--unitour"
              onClick={() => openLightbox(5)}
              aria-label="Enlarge CADT University Tour gouache vignette"
            >
              <img
                src={unitourGouache}
                alt="CADT University Tour vignette"
                className="comm-cover-img"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>

          {/* Column 3 — Regional · Philippines */}
          <div className="comm-col comm-col--regional">
            <span className="comm-scale-label comm-scale-label--regional">
              regional · philippines
            </span>

            <article className="comm-entry comm-entry--sealnet">
              <h2 className="comm-entry-title comm-entry-title--display">
                SEALNet —
                <br />
                Project Petal
              </h2>
              <p className="comm-entry-body comm-entry-body--regional">
                Accepted Mentor guiding regional youth teams on project design, cross-cultural
                collaboration, and execution.
              </p>
            </article>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          initialIndex={lightboxIndex}
          title="Community & Leadership"
          onClose={closeLightbox}
        />
      )}
    </div>
  );
}
