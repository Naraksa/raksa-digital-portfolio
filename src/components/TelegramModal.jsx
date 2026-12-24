import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, Copy, Check, ExternalLink } from 'lucide-react';
import { profile } from '../data/portfolioData.js';
import telegramQrImg from '../assets/orbital/telegram-qr-vnr.webp';
import '../styles/TelegramModal.css';

export default function TelegramModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyHandle = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(profile.telegramHandle);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return createPortal(
    <div
      className="telegram-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="telegram-modal-heading"
    >
      <div className="telegram-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeBtnRef}
          type="button"
          className="telegram-modal-close"
          onClick={onClose}
          aria-label="Close Telegram QR modal"
        >
          <X size={18} strokeWidth={2.2} aria-hidden="true" />
        </button>

        <div className="telegram-modal-header">
          <div className="telegram-icon-circle" aria-hidden="true">
            <Send size={22} strokeWidth={2} />
          </div>
          <p className="eyebrow">Instant Messaging</p>
          <h3 id="telegram-modal-heading" className="telegram-modal-title">
            Connect on Telegram
          </h3>
          <p className="telegram-modal-subtitle">
            Scan the QR code with your phone camera or Telegram app to open a direct chat.
          </p>
        </div>

        <div className="telegram-qr-frame">
          <img
            src={telegramQrImg}
            alt={`Telegram QR code for ${profile.telegramHandle}`}
            className="telegram-qr-image"
            width="512"
            height="512"
            decoding="async"
          />
        </div>

        <div className="telegram-handle-row">
          <span className="telegram-handle-text">{profile.telegramHandle}</span>
          <button
            type="button"
            className="telegram-copy-btn"
            onClick={handleCopyHandle}
            title="Copy Telegram handle"
          >
            {copied ? <Check size={14} strokeWidth={2.2} aria-hidden="true" /> : <Copy size={14} strokeWidth={2} aria-hidden="true" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <a
          href={profile.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary telegram-direct-btn"
        >
          <span>Open in Telegram</span>
          <ExternalLink size={15} strokeWidth={2.2} className="btn-arrow-cyan" aria-hidden="true" />
        </a>
      </div>
    </div>,
    document.body
  );
}
