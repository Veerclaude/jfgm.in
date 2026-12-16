import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
  Trophy,
  Compass,
  Clock,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import GalleryGrid from '../components/GalleryGrid';
import LeadershipMessageSection from '../components/LeadershipMessageSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../context/LanguageContext';
import {
  ACADEMIC_PROGRAMS,
  COLLEGE_INFO,
  FACILITIES_OVERVIEW,
  IMPORTANT_PORTALS,
} from '../data/collegeData';
import campusPhoto from '../assets/campus-gate-real.jpg';
import principalPlaceholder from '../assets/principal-placeholder.svg';
import directorPlaceholder from '../assets/director-placeholder.svg';
import managerPlaceholder from '../assets/manager-placeholder.svg';
import './Home.css';

const FACILITY_ICONS = {
  library: BookOpen,
  laboratories: FlaskConical,
  classrooms: Building2,
  sports: Trophy,
};

export default function Home() {
  const { lang, pick } = useLanguage();
  useDocumentMeta('Home');

  return (
    <div className="home-page">
      {/* A. Hero Slider */}
      <HeroSlider />

      {/* B. Welcome Section */}
      <section className="page-section" aria-labelledby="welcome-heading">
        <div className="container">
          <div className="welcome-block">
            <div className="section-heading">
              <span className="section-heading__eyebrow">
                {lang === 'hi' ? 'संस्थान का परिचय' : 'Institutional Welcome'}
              </span>
              <h2 id="welcome-heading" className="section-heading__title">
                {lang === 'hi'
                  ? 'जमुना देवी फूल कुँवरि बालिका महाविद्यालय में आपका स्वागत है'
                  : 'Welcome to Jamuna Devi Phool Kunwari Balika Mahavidyalaya'}
              </h2>
            </div>

            <div className="welcome-content-split">
              <div className="welcome-text">
                <p>
                  Located at <strong>Umesh Nagar, Gram Chak Hanuman, Unnao, Uttar Pradesh – 209869</strong>,
                  Jamuna Devi Phool Kunwari Balika Mahavidyalaya is a dedicated girls&apos; degree college committed
                  to expanding access to disciplined, value-oriented higher education for young women in the region.
                </p>
                <p>
                  Affiliated to <strong>{COLLEGE_INFO.affiliation.universityEnglish}</strong>, the college
                  emphasizes strong foundational academics, safe campus infrastructure, personal mentorship, and
                  academic integrity aligned with university standards.
                </p>
                <div className="welcome-meta-strip">
                  <div>
                    <span className="welcome-meta-label">Institution Type</span>
                    <strong>{pick(COLLEGE_INFO.institutionType)}</strong>
                  </div>
                  <div>
                    <span className="welcome-meta-label">Affiliated University</span>
                    <strong>C.S.J.M. University, Kanpur</strong>
                  </div>
                  <div>
                    <span className="welcome-meta-label">Establishment Year</span>
                    <strong>{COLLEGE_INFO.establishedYear}</strong>
                  </div>
                </div>
                <div className="welcome-actions">
                  <Link to="/about" className="btn btn--primary">
                    <span>{lang === 'hi' ? 'और पढ़ें' : 'Read More About College'}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link to="/admission/process" className="btn btn--outline-maroon">
                    <span>{lang === 'hi' ? 'प्रवेश प्रक्रिया' : 'Admission Guidelines'}</span>
                  </Link>
                </div>
              </div>

              <figure className="welcome-photo-frame">
                <img
                  src={campusPhoto}
                  alt="Main campus entrance and academic building of Jamuna Devi Phool Kunwari Balika Mahavidyalaya, Unnao"
                />
                <figcaption>
                  Main Campus Entrance &mdash; Jamuna Devi Phool Kunwari Balika Mahavidyalaya, Unnao
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Manager's Message */}
      <LeadershipMessageSection
        id="manager-heading"
        eyebrow="FROM THE DESK OF MANAGER"
        title={lang === 'hi' ? 'प्रबंधक का संदेश' : "Manager's Message"}
        tinted
        photoSrc={managerPlaceholder}
        photoAlt="Manager photograph placeholder"
        person={COLLEGE_INFO.manager}
        readMorePath="/administration/manager-message"
      />

      {/* 2. Director's Message */}
      <LeadershipMessageSection
        id="director-heading"
        eyebrow="FROM THE DESK OF DIRECTOR"
        title={lang === 'hi' ? 'निदेशक का संदेश' : "Director's Message"}
        tinted={false}
        photoSrc={directorPlaceholder}
        photoAlt="Director photograph placeholder"
        person={COLLEGE_INFO.director}
        readMorePath="/administration/director-message"
      />

      {/* 3. Principal's Message */}
      <section className="page-section page-section--tinted" aria-labelledby="principal-heading">
        <div className="container">
          <div className="section-heading">
            <span className="section-heading__eyebrow">
              {lang === 'hi' ? 'नेतृत्व एवं मार्गदर्शन' : 'From the Desk of Principal'}
            </span>
            <h2 id="principal-heading" className="section-heading__title">
              {lang === 'hi' ? 'प्राचार्य का संदेश' : "Principal's Message"}
            </h2>
          </div>

          <div className="principal-card academic-box academic-box--gold-top">
            <div className="principal-card__photo">
              <img
                src={principalPlaceholder}
                alt="Principal photograph placeholder"
                width="260"
                height="303"
              />
              <div className="principal-card__identity">
                <p className="principal-name">{COLLEGE_INFO.principal.name}</p>
                <p className="principal-desig">{COLLEGE_INFO.principal.designation}</p>
              </div>
            </div>

            <div className="principal-card__body">
              <blockquote className="principal-quote">
                &ldquo;Educating a young woman empowers an entire family and strengthens the moral and
                intellectual foundation of society.&rdquo;
              </blockquote>
              {COLLEGE_INFO.principal.messageParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
              <div className="principal-card__footer">
                <Link to="/administration/principal-message" className="btn btn--outline-maroon btn--sm">
                  <span>Read Full Message</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. About College — Vision & Mission */}
      <section className="page-section" aria-labelledby="about-vm-heading">
        <div className="container">
          <div className="section-heading">
            <span className="section-heading__eyebrow">
              {lang === 'hi' ? 'संस्थान की दृष्टि एवं लक्ष्य' : 'About College'}
            </span>
            <h2 id="about-vm-heading" className="section-heading__title">
              {lang === 'hi' ? 'दृष्टि, लक्ष्य एवं शैक्षणिक संकल्प' : 'Vision, Mission & Institutional Ethos'}
            </h2>
          </div>

          <div className="vision-mission-grid">
            <div className="vm-card academic-box">
              <div className="vm-card__head">
                <Compass size={22} aria-hidden="true" />
                <h3>Our Vision</h3>
              </div>
              <p>
                To emerge as a trusted centre of higher education for girls in Unnao district by combining
                university-standard academic rigor with cultural values, moral integrity, and self-reliance.
              </p>
              <Link to="/about/vision-mission" className="vm-card__link">
                Read More <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="vm-card academic-box academic-box--gold-top">
              <div className="vm-card__head">
                <Target size={22} aria-hidden="true" />
                <h3>Our Mission</h3>
              </div>
              <ul>
                <li>Provide accessible, safe, and disciplined undergraduate education for young women.</li>
                <li>Foster regular classroom instruction, practical training, and academic accountability.</li>
                <li>Promote ethical character, social awareness, and equal opportunity for rural learners.</li>
              </ul>
              <Link to="/about/vision-mission" className="vm-card__link">
                Explore Objectives &amp; Mission <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* F. Academic Programs */}
      <section className="page-section page-section--tinted" aria-labelledby="programs-heading">
        <div className="container">
          <div className="section-heading">
            <span className="section-heading__eyebrow">
              {lang === 'hi' ? 'शैक्षणिक कार्यक्रम' : 'Academics'}
            </span>
            <h2 id="programs-heading" className="section-heading__title">
              {lang === 'hi' ? 'प्रस्तावित पाठ्यक्रम' : 'Academic Programs'}
            </h2>
          </div>

          <div className="placeholder-note">
            <strong>Verification Note:</strong> Only CSJMU-referenced affiliation details are shown below.
            Exact approved streams, subject combinations, and sanctioned seat intakes must be verified against
            official Chhatrapati Shahu Ji Maharaj University affiliation orders prior to admission cycles.
          </div>

          <div className="programs-grid">
            {ACADEMIC_PROGRAMS.map((program) => (
              <div key={program.id} className="program-card academic-box">
                <div className="program-card__icon">
                  <GraduationCap size={24} aria-hidden="true" />
                </div>
                <h3>{program.degree}</h3>
                <p className="program-card__hindi" lang="hi">
                  {program.hindiTitle}
                </p>
                <p className="program-card__status">
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>{program.affiliationStatus}</span>
                </p>
                <dl className="program-card__details">
                  <div>
                    <dt>Duration</dt>
                    <dd>{program.duration}</dd>
                  </div>
                  <div>
                    <dt>Subject Combinations</dt>
                    <dd>{program.subjectsPlaceholder}</dd>
                  </div>
                </dl>
                <div className="program-card__actions">
                  <Link to="/academics/courses" className="btn btn--primary btn--sm">
                    Program Details
                  </Link>
                  <Link to="/admission/eligibility" className="btn btn--outline-maroon btn--sm">
                    Eligibility
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. College Facilities */}
      <section className="page-section" aria-labelledby="facilities-heading">
        <div className="container">
          <div className="section-heading">
            <span className="section-heading__eyebrow">
              {lang === 'hi' ? 'परिसर एवं संसाधन' : 'Campus Infrastructure'}
            </span>
            <h2 id="facilities-heading" className="section-heading__title">
              {lang === 'hi' ? 'महाविद्यालय सुविधाएं' : 'College Facilities'}
            </h2>
          </div>

          <div className="facilities-grid">
            {FACILITIES_OVERVIEW.map((facility) => {
              const Icon = FACILITY_ICONS[facility.id] || Building2;
              return (
                <div key={facility.id} className="facility-card academic-box">
                  <div className="facility-card__icon">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3>{facility.title}</h3>
                  <p className="facility-card__hindi" lang="hi">
                    {facility.hindiTitle}
                  </p>
                  <p>{facility.summary}</p>
                  <Link to={facility.path} className="facility-card__link">
                    View Details <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. Photo Gallery */}
      <section className="page-section page-section--tinted" aria-labelledby="gallery-heading">
        <div className="container">
          <div className="home-section-top">
            <div className="section-heading" style={{ marginBottom: 0, flex: 1 }}>
              <span className="section-heading__eyebrow">
                {lang === 'hi' ? 'परिसर की झलकियां' : 'Campus & Activities'}
              </span>
              <h2 id="gallery-heading" className="section-heading__title">
                {lang === 'hi' ? 'फोटो गैलरी' : 'Photo Gallery'}
              </h2>
            </div>
            <Link to="/gallery" className="btn btn--primary btn--sm">
              <span>Full Photo Gallery</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div style={{ marginTop: 22 }}>
            <GalleryGrid limit={6} />
          </div>
        </div>
      </section>

      {/* I. Important Links */}
      <section className="page-section" aria-labelledby="links-heading">
        <div className="container">
          <div className="section-heading">
            <span className="section-heading__eyebrow">
              {lang === 'hi' ? 'विश्वविद्यालय एवं सरकारी पोर्टल' : 'External Resources'}
            </span>
            <h2 id="links-heading" className="section-heading__title">
              {lang === 'hi' ? 'महत्वपूर्ण लिंक' : 'Important Portals & Links'}
            </h2>
          </div>

          <div className="important-links-grid">
            {IMPORTANT_PORTALS.map((portal) => (
              <a
                key={portal.title}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="portal-link-card"
              >
                <div>
                  <h3>{portal.title}</h3>
                  <p>{portal.subtitle}</p>
                </div>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* J. Contact Section */}
      <section className="page-section page-section--tinted" aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-heading">
            <span className="section-heading__eyebrow">
              {lang === 'hi' ? 'स्थान एवं संपर्क विवरण' : 'Reach Us'}
            </span>
            <h2 id="contact-heading" className="section-heading__title">
              {lang === 'hi' ? 'संपर्क एवं मानचित्र' : 'Contact & Campus Location'}
            </h2>
          </div>

          <div className="home-contact-grid">
            <div className="home-contact-info academic-box">
              <h3>{COLLEGE_INFO.englishName}</h3>
              <p className="home-contact-hindi" lang="hi">
                {COLLEGE_INFO.hindiName}
              </p>

              <ul className="contact-detail-list">
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <strong>Address</strong>
                    <span>{pick(COLLEGE_INFO.address)}</span>
                  </div>
                </li>
                <li>
                  <Phone size={18} aria-hidden="true" />
                  <div>
                    <strong>Official Phone</strong>
                    <a href={`tel:+91${COLLEGE_INFO.contact.phonePrimary}`}>
                      {COLLEGE_INFO.contact.phonePrimary}
                    </a>
                  </div>
                </li>
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <strong>Official Email</strong>
                    <a href={`mailto:${COLLEGE_INFO.contact.emailOfficial}`}>
                      {COLLEGE_INFO.contact.emailOfficial}
                    </a>
                  </div>
                </li>
                <li>
                  <Clock size={18} aria-hidden="true" />
                  <div>
                    <strong>Office Timing</strong>
                    <span>{COLLEGE_INFO.contact.officeHours}</span>
                  </div>
                </li>
              </ul>

              <div className="home-contact-actions">
                <Link to="/contact" className="btn btn--primary">
                  <span>Contact Us</span>
                </Link>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    COLLEGE_INFO.contact.mapQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-maroon"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="home-contact-map academic-box">
              <iframe
                title="Jamuna Devi Phool Kunwari Balika Mahavidyalaya Location Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  COLLEGE_INFO.contact.mapQuery
                )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
