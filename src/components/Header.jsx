import { Link } from 'react-router-dom';
import { Mail, Phone, Search } from 'lucide-react';
import collegeLogo from '../assets/college-logo.jpg';
import csjmuEmblem from '../assets/csjmu-emblem.png';
import { COLLEGE_INFO } from '../data/collegeData';
import { useLanguage } from '../context/LanguageContext';
import './Header.css';

const CORNER_POSITIONS = ['tl', 'tr', 'bl', 'br'];

function WhatsAppLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#ffffff"
        d="M23.1 19.2c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2c-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.7-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.2.2 2.1 3.2 5 4.4.7.3 1.2.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.4z"
      />
    </svg>
  );
}

function YouTubeLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="2" y="6" width="28" height="20" rx="6" fill="#FF0000" />
      <polygon points="13,11 22,16 13,21" fill="#ffffff" />
    </svg>
  );
}

function XLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#111111" stroke="#444444" strokeWidth="1" />
      <path
        fill="#ffffff"
        d="M17.7 14.5 23 8.5h-1.3l-4.6 5.2-3.7-5.2H9l5.6 8-5.6 6.4h1.3l4.9-5.6 3.9 5.6H23l-5.3-8.4zm-1.7 2-.6-.8-4.5-6.4h1.9l3.6 5.1.6.8 4.7 6.7h-1.9l-3.8-5.4z"
      />
    </svg>
  );
}

function InstagramLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#igGrad)" />
      <rect x="7.5" y="7.5" width="17" height="17" rx="5" fill="none" stroke="#ffffff" strokeWidth="2.1" />
      <circle cx="16" cy="16" r="4.1" fill="none" stroke="#ffffff" strokeWidth="2.1" />
      <circle cx="21.3" cy="10.7" r="1.2" fill="#ffffff" />
    </svg>
  );
}

function LinkedInLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#0A66C2" />
      <circle cx="9.6" cy="10" r="2" fill="#ffffff" />
      <rect x="7.9" y="13.5" width="3.4" height="10.5" fill="#ffffff" />
      <path
        fill="#ffffff"
        d="M14.2 13.5h3.2v1.5h.1c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.2 2.3 4.2 5.3V24h-3.4v-4.9c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6V24h-3.4V13.5z"
      />
    </svg>
  );
}

function FacebookLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#1877F2" />
      <path
        fill="#ffffff"
        d="M18.1 26v-9.1h3l.5-3.6h-3.5v-2.3c0-1 .3-1.8 1.8-1.8h1.9V6c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.8v2.6h-3.1v3.6h3.1V26h3.8z"
      />
    </svg>
  );
}

export default function Header({ onOpenSearch }) {
  const { lang, setLang, pick } = useLanguage();

  const collegeLogoNode = (
    <Link
      to="/"
      className="header-logo-link"
      aria-label="Jamuna Devi Phool Kunwari Balika Mahavidyalaya Home"
    >
      <img
        src={collegeLogo}
        alt="Jamuna Devi Phool Kunwari Balika Mahavidyalaya Official Logo"
        className="header-college-logo"
        width="124"
        height="124"
      />
    </Link>
  );

  const univEmblemNode = (
    <a
      href="https://csjmu.ac.in"
      target="_blank"
      rel="noopener noreferrer"
      className="header-emblem-link"
      title="Chhatrapati Shahu Ji Maharaj University, Kanpur (Official Website)"
    >
      <img
        src={csjmuEmblem}
        alt="Chhatrapati Shahu Ji Maharaj University Kanpur Emblem"
        className="header-univ-emblem"
        width="124"
        height="124"
      />
    </a>
  );

  const socialItems = [
    { name: 'WhatsApp', href: `https://wa.me/91${COLLEGE_INFO.contact.phonePrimary}`, icon: <WhatsAppLogo /> },
    { name: 'YouTube', href: 'https://www.youtube.com', icon: <YouTubeLogo /> },
    { name: 'X (Twitter)', href: 'https://x.com', icon: <XLogo /> },
    { name: 'Instagram', href: 'https://www.instagram.com', icon: <InstagramLogo /> },
    { name: 'LinkedIn', href: 'https://www.linkedin.com', icon: <LinkedInLogo /> },
    { name: 'Facebook', href: 'https://www.facebook.com', icon: <FacebookLogo /> },
  ];

  return (
    <header className="site-header" role="banner">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Top Royal Maroon Utility Strip: Email + Phone (Left) & Social Icons + Language + Search (Right) */}
      <div className="header-topbar">
        <div className="container header-topbar__inner">
          <div className="header-topbar__contact">
            <a
              href={`mailto:${COLLEGE_INFO.contact.emailOfficial}`}
              className="header-topbar__contact-link"
            >
              <Mail size={14} className="header-topbar__icon" aria-hidden="true" />
              <span>{COLLEGE_INFO.contact.emailOfficial}</span>
            </a>
            <span className="header-topbar__sep" aria-hidden="true">|</span>
            <a
              href={`tel:${COLLEGE_INFO.contact.phonePrimary}`}
              className="header-topbar__contact-link"
            >
              <Phone size={14} className="header-topbar__icon" aria-hidden="true" />
              <span>{COLLEGE_INFO.contact.phonePrimary}</span>
            </a>
          </div>

          <div className="header-topbar__right">
            <div className="header-topbar__socials" aria-label="Social media">
              {socialItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="header-topbar__social-link"
                  title={item.name}
                  aria-label={item.name}
                >
                  {item.icon}
                </a>
              ))}
            </div>

            <span className="header-topbar__sep header-topbar__sep--hide-sm" aria-hidden="true">|</span>

            <div className="header-utility-cluster">
              <div className="header-lang-wrap">
                <label htmlFor="header-lang-select" className="sr-only">
                  Select Language
                </label>
                <select
                  id="header-lang-select"
                  className="header-lang-select"
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  aria-label="Select Language"
                >
                  <option value="en">Select Language (English)</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </select>
              </div>

              <button
                type="button"
                className="header-search-btn"
                onClick={onOpenSearch}
                aria-label="Search college website"
              >
                <Search size={14} aria-hidden="true" />
                <span>{lang === 'hi' ? 'खोजें' : 'Search'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Header with Ivory Gradient, Gold Trim & Subtle Watermarks */}
      <div className="institutional-header">
        <div className="institutional-header__backdrop" aria-hidden="true">
          <div
            className="header-emblem-watermark"
            style={{ backgroundImage: `url(${collegeLogo})` }}
          />

          <svg
            className="header-building-silhouette"
            viewBox="0 0 820 170"
            preserveAspectRatio="xMidYMid meet"
          >
            <g fill="none" stroke="currentColor" strokeWidth="1.6">
              <polygon points="270,54 410,16 550,54" />
              <polygon points="292,51 410,23 528,51" />
              <line x1="255" y1="54" x2="565" y2="54" />
              <rect x="275" y="54" width="270" height="106" />
              <rect x="110" y="76" width="165" height="84" />
              <rect x="545" y="76" width="165" height="84" />
              <line x1="100" y1="76" x2="275" y2="76" />
              <line x1="545" y1="76" x2="720" y2="76" />
              <line x1="80" y1="160" x2="740" y2="160" />
              <rect x="304" y="64" width="14" height="96" />
              <rect x="352" y="64" width="14" height="96" />
              <rect x="454" y="64" width="14" height="96" />
              <rect x="502" y="64" width="14" height="96" />
              <path d="M388,160 L388,104 A22,22 0 0,1 432,104 L432,160" />
              <rect x="132" y="94" width="22" height="30" />
              <rect x="172" y="94" width="22" height="30" />
              <rect x="212" y="94" width="22" height="30" />
              <rect x="586" y="94" width="22" height="30" />
              <rect x="626" y="94" width="22" height="30" />
              <rect x="666" y="94" width="22" height="30" />
            </g>
          </svg>

          {CORNER_POSITIONS.map((pos) => (
            <svg
              key={pos}
              className={`header-corner-motif header-corner-motif--${pos}`}
              viewBox="0 0 80 80"
            >
              <g fill="none" strokeWidth="1.3">
                <path
                  d="M4,4 L48,4 M4,4 L4,48"
                  stroke="#c79814"
                  strokeOpacity="0.65"
                />
                <path
                  d="M8,8 C18,8 26,14 30,22 C22,26 14,18 8,8 Z"
                  fill="#78001d"
                  fillOpacity="0.22"
                  stroke="#78001d"
                  strokeOpacity="0.45"
                />
                <path
                  d="M12,6 C24,6 36,9 44,15 C36,16 24,13 12,6 Z"
                  fill="#c79814"
                  fillOpacity="0.28"
                  stroke="#c79814"
                  strokeOpacity="0.55"
                />
                <path
                  d="M6,12 C6,24 9,36 15,44 C16,36 13,24 6,12 Z"
                  fill="#c79814"
                  fillOpacity="0.28"
                  stroke="#c79814"
                  strokeOpacity="0.55"
                />
                <circle cx="10" cy="10" r="2.5" fill="#78001d" fillOpacity="0.45" />
                <circle cx="33" cy="25" r="1.5" fill="#c79814" fillOpacity="0.65" />
                <circle cx="25" cy="33" r="1.5" fill="#c79814" fillOpacity="0.65" />
              </g>
            </svg>
          ))}
        </div>

        <div className="container institutional-header__inner">
          {/* Centered Balanced Logo + Bilingual Identity + University Emblem (3D Flip & Swap) */}
          <div className="header-brand-cluster">
            <div className="header-logo-circle">
              <div className="header-logo-flipper">
                <div className="header-logo-face header-logo-face--front">
                  {collegeLogoNode}
                </div>
                <div className="header-logo-face header-logo-face--back">
                  {univEmblemNode}
                </div>
              </div>
            </div>

            <div className="header-identity">
              <p className="header-identity__hindi" lang="hi">
                {COLLEGE_INFO.hindiName}
              </p>
              <h1 className="header-identity__english">
                {COLLEGE_INFO.englishUpper}
              </h1>

              {/* Subtle Antique Gold Ornamental Divider */}
              <div className="header-identity__divider" aria-hidden="true">
                <span className="header-identity__divider-line" />
                <span className="header-identity__divider-diamond" />
                <span className="header-identity__divider-line" />
              </div>

              <div className="header-identity__info">
                <p className="header-identity__address">
                  {lang === 'hi'
                    ? 'उमेश नगर, ग्राम चक हनुमान, उन्नाव - उत्तर प्रदेश (209869)'
                    : 'UMESH NAGAR, GRAM CHAK HANUMAN, UNNAO - UTTAR PRADESH (209869)'}
                </p>
                <p className="header-identity__meta-row">
                  <span>
                    {lang === 'hi'
                      ? `${pick(COLLEGE_INFO.institutionType)} | स्थापना: ${COLLEGE_INFO.establishedYear}`
                      : `${pick(COLLEGE_INFO.institutionType)} | Since ${COLLEGE_INFO.establishedYear}`}
                  </span>
                  <span className="header-identity__dot" aria-hidden="true">&bull;</span>
                  <span>
                    {lang === 'hi'
                      ? `कोड: ${COLLEGE_INFO.affiliation.collegeCodePlaceholder} | AISHE: ${COLLEGE_INFO.aisheCode}`
                      : `Code: ${COLLEGE_INFO.affiliation.collegeCodePlaceholder} | AISHE: ${COLLEGE_INFO.aisheCode}`}
                  </span>
                  <span className="header-identity__dot" aria-hidden="true">&bull;</span>
                  <span>
                    {lang === 'hi'
                      ? `संबद्ध: ${COLLEGE_INFO.affiliation.universityHindi}`
                      : `Affiliated to ${COLLEGE_INFO.affiliation.universityEnglish}, U.P.`}
                  </span>
                </p>
                <p className="header-identity__recognition">
                  {lang === 'hi'
                    ? `मान्यता स्थिति: ${COLLEGE_INFO.ugcStatus}`
                    : `Recognition Status: ${COLLEGE_INFO.ugcStatus}`}
                </p>
              </div>
            </div>

            <div className="header-logo-circle">
              <div className="header-logo-flipper">
                <div className="header-logo-face header-logo-face--front">
                  {univEmblemNode}
                </div>
                <div className="header-logo-face header-logo-face--back">
                  {collegeLogoNode}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
