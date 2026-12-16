import { Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import { NAV_ITEMS } from '../data/navigationData';
import { useLanguage } from '../context/LanguageContext';
import './InnerPageLayout.css';

const DEFAULT_SIDEBAR_LINKS = [
  { label: { en: 'College Profile', hi: 'महाविद्यालय प्रोफ़ाइल' }, path: '/about' },
  { label: { en: 'History', hi: 'इतिहास' }, path: '/about/history' },
  { label: { en: 'Vision & Mission', hi: 'दृष्टि एवं लक्ष्य' }, path: '/about/vision-mission' },
  { label: { en: 'Objectives', hi: 'उद्देश्य' }, path: '/about/objectives' },
  { label: { en: 'Management', hi: 'प्रबंध तंत्र' }, path: '/about/management' },
  { label: { en: 'Contact Us', hi: 'संपर्क करें' }, path: '/contact' },
];

export default function InnerPageLayout({
  sectionId,
  pageTitle,
  sectionLabel,
  breadcrumbs = [],
  children,
}) {
  const { pick } = useLanguage();
  const matchedNav = NAV_ITEMS.find((item) => item.id === sectionId);
  const sidebarTitle = sectionLabel || (matchedNav ? pick(matchedNav.label) : 'Quick Links');
  const sidebarLinks = matchedNav?.children || DEFAULT_SIDEBAR_LINKS;

  return (
    <div className="inner-page">
      {/* Seamless Deep Maroon Page-Title Banner (Centered Title + Breadcrumb) */}
      <section className="page-banner" aria-labelledby="inner-page-title">
        <div className="container">
          <h1 id="inner-page-title" className="page-banner__title">
            {pageTitle}
          </h1>

          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <ol className="breadcrumb-list">
              <li>
                <Link to="/" className="breadcrumb-link">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <li key={`${crumb.label}-${idx}`} className="breadcrumb-item">
                  <span className="breadcrumb-sep" aria-hidden="true">
                    &gt;
                  </span>
                  {crumb.path ? (
                    <Link to={crumb.path} className="breadcrumb-link">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="breadcrumb-current" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* Clean White Two-Column Body */}
      <div className="inner-page__body">
        <div className="container inner-page__grid">
          <div className="inner-page__sidebar-col">
            <Sidebar sectionTitle={sidebarTitle} links={sidebarLinks} />
          </div>

          <div className="inner-page__content-col">
            <article className="inner-content-card">{children}</article>
          </div>
        </div>
      </div>
    </div>
  );
}
