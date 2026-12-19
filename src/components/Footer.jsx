import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone, FileText, Users } from 'lucide-react';
import collegeLogo from '../assets/college-logo.jpg';
import { COLLEGE_INFO } from '../data/collegeData';
import { NOTICES } from '../data/noticesData';
import { useLanguage } from '../context/LanguageContext';
import { recordAndSubscribeVisitorStats } from '../services/visitorService';
import './Footer.css';

const NUMBER_FORMATTER = new Intl.NumberFormat('en-IN');

export default function Footer() {
  const { lang, pick } = useLanguage();
  const [visitorStats, setVisitorStats] = useState({
    status: 'connecting',
    totalVisits: 0,
    todayVisits: 0,
    activeVisitors: 0,
  });

  useEffect(() => {
    const unsubscribe = recordAndSubscribeVisitorStats(setVisitorStats);
    return unsubscribe;
  }, []);

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer__main">
        <div className="container footer-grid">
          {/* Column 1: Institution Brand */}
          <div className="footer-col footer-col--brand">
            <div className="footer-brand-row">
              <img
                src={collegeLogo}
                alt="Jamuna Devi Phool Kunwari Balika Mahavidyalaya Logo"
                className="footer-logo"
                width="68"
                height="68"
              />
              <div>
                <p className="footer-brand-hindi" lang="hi">
                  {COLLEGE_INFO.hindiName}
                </p>
                <h2 className="footer-brand-english">{COLLEGE_INFO.englishName}</h2>
              </div>
            </div>
            <p className="footer-brand-desc">
              {pick(COLLEGE_INFO.institutionType)} &bull;{' '}
              {lang === 'hi'
                ? COLLEGE_INFO.affiliation.universityHindi
                : COLLEGE_INFO.affiliation.universityEnglish}
            </p>
            <p className="footer-address">
              <MapPin size={15} aria-hidden="true" />
              <span>{pick(COLLEGE_INFO.address)}</span>
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h3 className="footer-heading">{lang === 'hi' ? 'त्वरित लिंक' : 'Quick Links'}</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">College Profile</Link></li>
              <li><Link to="/about/vision-mission">Vision &amp; Mission</Link></li>
              <li><Link to="/administration/principal-message">Principal&apos;s Message</Link></li>
              <li><Link to="/admission/process">Admission Process</Link></li>
              <li><Link to="/admission/enquiry">Admission Enquiry</Link></li>
              <li><Link to="/gallery">Photo Gallery</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Academic & Student Links */}
          <div className="footer-col">
            <h3 className="footer-heading">
              {lang === 'hi' ? 'शैक्षणिक एवं छात्रा लिंक' : 'Academic & Student Links'}
            </h3>
            <ul className="footer-links">
              <li><Link to="/academics/courses">Courses Offered</Link></li>
              <li><Link to="/academics/departments">Departments</Link></li>
              <li><Link to="/academics/faculty">Faculty Directory</Link></li>
              <li><Link to="/student-corner/examination">Examination</Link></li>
              <li><Link to="/student-corner/results">Results</Link></li>
              <li><Link to="/student-corner/scholarship">Scholarship</Link></li>
              <li><Link to="/iqac">IQAC</Link></li>
              <li><Link to="/naac">NAAC</Link></li>
            </ul>
          </div>

          {/* Column 4: Notifications, Contact & Social */}
          <div className="footer-col">
            <h3 className="footer-heading">
              {lang === 'hi' ? 'महत्वपूर्ण सूचनाएं एवं संपर्क' : 'Notifications & Contact'}
            </h3>
            <ul className="footer-notices">
              {NOTICES.slice(0, 2).map((notice) => (
                <li key={notice.id}>
                  <a
                    href={notice.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-notice-link"
                  >
                    <FileText size={13} aria-hidden="true" />
                    <span>{notice.title}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="footer-contact-list">
              <p>
                <Phone size={14} aria-hidden="true" />
                <span>
                  <a href={`tel:+91${COLLEGE_INFO.contact.phonePrimary}`}>
                    {COLLEGE_INFO.contact.phonePrimary}
                  </a>
                  {' / '}
                  <a href={`tel:+91${COLLEGE_INFO.contact.phoneOffice}`}>
                    {COLLEGE_INFO.contact.phoneOffice}
                  </a>
                </span>
              </p>
              <p>
                <Mail size={14} aria-hidden="true" />
                <span>
                  <a href={`mailto:${COLLEGE_INFO.contact.emailOfficial}`}>
                    {COLLEGE_INFO.contact.emailOfficial}
                  </a>
                  {' / '}
                  <a href={`mailto:${COLLEGE_INFO.contact.emailPrincipal}`}>
                    {COLLEGE_INFO.contact.emailPrincipal}
                  </a>
                </span>
              </p>
            </div>

            <div className="footer-social">
              <span className="footer-social__label">Official Channels:</span>
              <div className="footer-social__list">
                {COLLEGE_INFO.socialLinks.map((social) => (
                  <span
                    key={social.name}
                    className="footer-social__placeholder"
                    title={social.placeholderLabel}
                  >
                    {social.name} <ExternalLink size={11} aria-hidden="true" />
                  </span>
                ))}
              </div>
              <small className="footer-social__note">
                (Social handles disabled until verified institutional URLs are added)
              </small>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="site-footer__bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; {new Date().getFullYear()} {COLLEGE_INFO.englishName}, Unnao. All Rights Reserved.
          </p>
          <div className="footer-bottom-meta" aria-live="polite">
            {visitorStats.status === 'online' ? (
              <span
                className="footer-visitor-counter"
                data-testid="visitor-counter"
                title="Website visitor count"
              >
                <span className="footer-visitor-dot" aria-hidden="true" />
                <Users size={13} aria-hidden="true" />
                <span>
                  Visitors:{' '}
                  <strong data-testid="visitor-total">
                    {NUMBER_FORMATTER.format(visitorStats.totalVisits)}
                  </strong>
                </span>
                <span className="footer-visitor-sep" aria-hidden="true">|</span>
                <span>
                  Today:{' '}
                  <strong data-testid="visitor-today">
                    {NUMBER_FORMATTER.format(visitorStats.todayVisits)}
                  </strong>
                </span>
                {visitorStats.activeVisitors > 0 && (
                  <>
                    <span className="footer-visitor-sep" aria-hidden="true">|</span>
                    <span>
                      Online:{' '}
                      <strong data-testid="visitor-active">
                        {NUMBER_FORMATTER.format(visitorStats.activeVisitors)}
                      </strong>
                    </span>
                  </>
                )}
              </span>
            ) : visitorStats.status === 'offline' ? (
              <span
                className="footer-visitor-counter footer-visitor-counter--offline"
                data-testid="visitor-counter"
              >
                <Users size={13} aria-hidden="true" />
                <span>Visitor Counter: Server Offline</span>
              </span>
            ) : (
              <span className="footer-visitor-counter" data-testid="visitor-counter">
                <Users size={13} aria-hidden="true" />
                <span>
                  Visitors: Connecting...
                </span>
              </span>
            )}
            <span className="footer-visitor-sep" aria-hidden="true">|</span>
            <span className="footer-dev-inline">
              Designed &amp; Developed by{' '}
              <a
                href="https://veercodex.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-dev-credit__link"
              >
                Veer
              </a>{' '}
              &bull;{' '}
              <a href="mailto:mrxveer69@gmail.com" className="footer-dev-credit__link">
                mrxveer69@gmail.com
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
