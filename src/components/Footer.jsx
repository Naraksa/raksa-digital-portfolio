import { useState } from 'react';
import { profile } from '../data/portfolioData.js';
import TelegramModal from './TelegramModal.jsx';
import logoPaper from '../assets/orbital/logo-raksa-paper.png';
import '../styles/Footer.css';

export default function Footer() {
  const [showTelegramQR, setShowTelegramQR] = useState(false);

  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <img
              src={logoPaper}
              alt="RAKSA"
              className="footer-logo"
              width="55"
              height="30"
            />
            <p className="footer-tagline">Curious by nature. Building by intention.</p>
          </div>

          <p className="footer-quote">“Learning never really reaches production.”</p>

          <div className="footer-meta">
            <div className="footer-links">
              <a
                href="https://github.com/Naraksa"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/naraksa-veasna"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                LinkedIn
              </a>
              <button
                type="button"
                className="footer-link"
                onClick={() => setShowTelegramQR(true)}
              >
                Telegram
              </button>
              <a href={`mailto:${profile.email}`} className="footer-link">
                Email
              </a>
            </div>
            <p className="footer-location">Phnom Penh, Cambodia · 11.55° N</p>
          </div>
        </div>
      </footer>

      <TelegramModal isOpen={showTelegramQR} onClose={() => setShowTelegramQR(false)} />
    </>
  );
}
