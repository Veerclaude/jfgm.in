import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import collegeLogo from '../assets/college-logo.jpg';
import csjmuEmblem from '../assets/csjmu-emblem.png';
import { COLLEGE_INFO } from '../data/collegeData';
import { useLanguage } from '../context/LanguageContext';
import './Header.css';

const CORNER_POSITIONS = ['tl', 'tr', 'bl', 'br'];

export default function Header({ onOpenSearch }) {
  const { lang, setLang, pick } = useLanguage();

  return (
    <header className="site-header" role="banner">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Institutional Header with Ivory Gradient, Gold Trim & Subtle Watermarks */}
      <div className="institutional-header">
        <div className="institutional-header__backdrop" aria-hidden="true">
          {/* Low-opacity repeating watermark pattern using the existing college emblem */}
          <div
            className="header-emblem-watermark"
            style={{ backgroundImage: `url(${collegeLogo})` }}
          />

          {/* Faint architectural college building silhouette behind title */}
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

          {/* Subtle traditional floral corner motifs */}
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
          {/* Tightly Centered Logo + Bilingual Text + University Emblem Cluster */}
          <div className="header-brand-cluster">
            <Link
              to="/"
              className="header-logo-link"
              aria-label="Jamuna Devi Phool Kunwari Balika Mahavidyalaya Home"
            >
              <img
                src={collegeLogo}
                alt="Jamuna Devi Phool Kunwari Balika Mahavidyalaya Official Logo"
                className="header-college-logo"
                width="112"
                height="112"
              />
            </Link>

            <div className="header-identity">
              <p className="header-identity__hindi" lang="hi">
                {COLLEGE_INFO.hindiName}
              </p>
              <h1 className="header-identity__english">
                {COLLEGE_INFO.englishUpper}
              </h1>
              <p className="header-identity__address">
                {lang === 'hi'
                  ? 'उमेश नगर, ग्राम चक हनुमान, उन्नाव - उत्तर प्रदेश (209869)'
                  : 'UMESH NAGAR, GRAM CHAK HANUMAN, UNNAO - UTTAR PRADESH (209869)'}
              </p>
              <p className="header-identity__est">
                {lang === 'hi'
                  ? `(${pick(COLLEGE_INFO.institutionType)} | स्थापना: ${COLLEGE_INFO.establishedYear})`
                  : `(${pick(COLLEGE_INFO.institutionType)} | Since ${COLLEGE_INFO.establishedYear})`}
              </p>
              <p className="header-identity__affiliation">
                {lang === 'hi'
                  ? `संबद्ध: ${COLLEGE_INFO.affiliation.universityHindi}`
                  : `Affiliated to ${COLLEGE_INFO.affiliation.universityEnglish}, U.P.`}
              </p>
              <p className="header-identity__recognition">
                {lang === 'hi'
                  ? `मान्यता स्थिति: ${COLLEGE_INFO.ugcStatus}`
                  : `Recognition Status: ${COLLEGE_INFO.ugcStatus}`}
              </p>
            </div>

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
                width="112"
                height="112"
              />
            </a>
          </div>

          {/* Right Utility Controls: Select Language + Search */}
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
              <span className="header-lang-caption">
                {lang === 'hi' ? 'चयनित भाषा: हिन्दी' : 'Bilingual View: EN / HI'}
              </span>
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
    </header>
  );
}
