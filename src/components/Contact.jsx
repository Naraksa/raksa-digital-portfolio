import { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { profile } from '../data/portfolioData.js';
import TelegramModal from './TelegramModal.jsx';
import phnomPenhImg from '../assets/orbital/contact-phnom-penh.webp';
import telegramQrImg from '../assets/orbital/telegram-qr-vnr.webp';
import arrowSignal from '../assets/orbital/arrow-signal.svg';
import '../styles/Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showTelegramQR, setShowTelegramQR] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `Portfolio Inquiry from ${formData.name}`,
          message: formData.message,
          _captcha: 'false'
        })
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === 'true' || data.success === true)) {
        setStatus({ type: 'success', text: 'Message sent. I will reply within 24 hours.' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          text:
            data.message ||
            'Unable to send through the form right now. Your message is preserved—please email or message on Telegram directly.'
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while sending. Your message is preserved—please email or message on Telegram directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-desk" aria-labelledby="contact-heading">
      <div className="contact-desk-stage">
        {/* Top Editorial Band */}
        <div className="contact-top-band">
          <div className="contact-intro-block">
            <h1 id="contact-heading" className="contact-headline">
              <span className="contact-headline-roman">Always glad to talk about</span>
              <span className="contact-headline-italic">interesting problems.</span>
            </h1>
            <p className="contact-lead">
              Software developer internships, practical web collaborations, UX research, or youth
              community work — Phnom Penh or remote. Still figuring things out; that’s kind of the
              point.
            </p>
          </div>

          <figure className="contact-photo-figure">
            <div className="contact-photo-frame">
              <img
                src={phnomPenhImg}
                alt="Sunlit architecture in Phnom Penh, Cambodia"
                className="contact-photo-img"
                width="1200"
                height="675"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption className="contact-photo-caption">
              11.55° N, 104.92° E · Phnom Penh
            </figcaption>
          </figure>
        </div>

        {/* Bottom Split Desk */}
        <div className="contact-split-grid">
          {/* Left Column: Direct Lines + Telegram Pass */}
          <div className="contact-left-col">
            <div className="contact-direct-lines" aria-label="Direct contact channels">
              <div className="contact-line-row">
                <span className="contact-line-key">email</span>
                <div className="contact-line-val-group">
                  <a href={`mailto:${profile.email}`} className="contact-line-val">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    className="contact-copy-inline"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="contact-line-row">
                <span className="contact-line-key">telegram</span>
                <a
                  href={profile.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-line-val"
                >
                  {profile.telegramHandle}&nbsp;&nbsp;→
                </a>
              </div>

              <div className="contact-line-row">
                <span className="contact-line-key">profiles</span>
                <span className="contact-line-val contact-line-profiles">
                  <a
                    href="https://github.com/Naraksa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-line-val"
                  >
                    GitHub →
                  </a>
                  <span className="contact-dot" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href="https://www.linkedin.com/in/naraksa-veasna"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-line-val"
                  >
                    LinkedIn →
                  </a>
                </span>
              </div>

              <div className="contact-line-row">
                <span className="contact-line-key">timezone</span>
                <span className="contact-line-val">Phnom Penh&nbsp;&nbsp;·&nbsp;&nbsp;UTC+7</span>
              </div>
            </div>

            {/* Tilted Ink Telegram Pass */}
            <div className="telegram-pass" aria-label="Telegram direct chat pass">
              <button
                type="button"
                className="telegram-pass-qr-btn"
                onClick={() => setShowTelegramQR(true)}
                aria-label="Enlarge Telegram QR code for @VNR_RAKSA"
              >
                <span className="telegram-pass-qr-inner">
                  <img
                    src={telegramQrImg}
                    alt={`Telegram QR code for ${profile.telegramHandle}`}
                    className="telegram-pass-qr-img"
                    width="512"
                    height="512"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </button>

              <div className="telegram-pass-copy">
                <h2 className="telegram-pass-title">Message on Telegram</h2>
                <p className="telegram-pass-desc">
                  Scan to open a direct chat with {profile.telegramHandle}.
                </p>
                <a
                  href={profile.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="telegram-pass-link"
                >
                  t.me/VNR_RAKSA →
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Frameless Bottom-Border Note Form */}
          <form onSubmit={handleSubmit} className="contact-note-form" noValidate>
            <div className="contact-form-pair">
              <div className="contact-field">
                <label htmlFor="contact-name" className="contact-field-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  className="contact-field-input"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  disabled={isSubmitting}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email" className="contact-field-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  className="contact-field-input"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  disabled={isSubmitting}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject" className="contact-field-label">
                Topic (optional)
              </label>
              <input
                id="contact-subject"
                className="contact-field-input"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Internship, collaboration, or just saying hi"
                disabled={isSubmitting}
              />
            </div>

            <div className="contact-field">
              <div className="contact-field-label-row">
                <label htmlFor="contact-message" className="contact-field-label">
                  Message
                </label>
                <span className="contact-field-counter">{formData.message.length} / 500</span>
              </div>
              <textarea
                id="contact-message"
                className="contact-field-input contact-field-textarea"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your note here..."
                rows="5"
                maxLength={500}
                disabled={isSubmitting}
                required
              />
            </div>

            {status.text && (
              <div
                className={`contact-alert ${
                  status.type === 'error' ? 'contact-alert--error' : 'contact-alert--success'
                }`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                <div className="contact-alert-top">
                  {status.type === 'error' ? (
                    <AlertCircle size={16} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
                  )}
                  <span>{status.text}</span>
                </div>
                {status.type === 'error' && (
                  <div className="contact-alert-fallbacks">
                    <a href={`mailto:${profile.email}`} className="contact-fallback-link">
                      <Mail size={13} strokeWidth={2} aria-hidden="true" />
                      <span>Email Directly</span>
                    </a>
                    <a
                      href={profile.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-fallback-link"
                    >
                      <Send size={13} strokeWidth={2} aria-hidden="true" />
                      <span>Telegram {profile.telegramHandle}</span>
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="contact-action-row">
              <p className="contact-reply-note">
                “Works on my machine.” Replies usually within 24h.
              </p>
              <button type="submit" className="contact-send-btn" disabled={isSubmitting}>
                <span>{isSubmitting ? 'Sending...' : 'Send Note'}</span>
                <img src={arrowSignal} alt="" aria-hidden="true" className="contact-send-arrow" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <TelegramModal isOpen={showTelegramQR} onClose={() => setShowTelegramQR(false)} />
    </section>
  );
}
