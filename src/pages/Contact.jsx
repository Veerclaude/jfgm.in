import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { COLLEGE_INFO } from '../data/collegeData';

export default function Contact() {
  useDocumentMeta('Contact Us');

  return (
    <InnerPageLayout
      sectionId="contact"
      sectionLabel="Contact & Location"
      pageTitle="Contact Us"
      breadcrumbs={[{ label: 'Contact Us' }]}
    >
      <h2>Institutional Contact Details</h2>
      <p className="inner-lead">
        Reach out to the college administrative office for admissions, verification, examination
        enquiries, or general institutional correspondence.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 16,
          marginBottom: 26,
        }}
      >
        <div className="academic-box">
          <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
            <MapPin size={18} color="#78001d" aria-hidden="true" />
            <span>Campus Address</span>
          </h3>
          <p style={{ marginBottom: 0 }}>
            <strong>{COLLEGE_INFO.englishName}</strong>
            <br />
            {COLLEGE_INFO.address.en}
          </p>
        </div>

        <div className="academic-box academic-box--gold-top">
          <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Phone size={18} color="#78001d" aria-hidden="true" />
            <span>Phone &amp; Email</span>
          </h3>
          <p style={{ marginBottom: 6 }}>
            <strong>Phone:</strong>{' '}
            <a href={`tel:+91${COLLEGE_INFO.contact.phonePrimary}`}>
              {COLLEGE_INFO.contact.phonePrimary}
            </a>
            {' / '}
            <a href={`tel:+91${COLLEGE_INFO.contact.phoneOffice}`}>
              {COLLEGE_INFO.contact.phoneOffice}
            </a>
          </p>
          <p style={{ marginBottom: 6 }}>
            <strong>Email:</strong>{' '}
            <a href={`mailto:${COLLEGE_INFO.contact.emailOfficial}`}>
              {COLLEGE_INFO.contact.emailOfficial}
            </a>
            {' / '}
            <a href={`mailto:${COLLEGE_INFO.contact.emailPrincipal}`}>
              {COLLEGE_INFO.contact.emailPrincipal}
            </a>
          </p>
          <p style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.86rem' }}>
            <Clock size={14} color="#78001d" aria-hidden="true" />
            <span>{COLLEGE_INFO.contact.officeHours}</span>
          </p>
        </div>
      </div>

      <hr className="gold-divider" />

      <h3>Location Map</h3>
      <div style={{ border: '1px solid #dddddd', padding: 6, marginBottom: 12 }}>
        <iframe
          title="Google Map of Jamuna Devi Phool Kunwari Balika Mahavidyalaya, Unnao"
          src={COLLEGE_INFO.contact.mapEmbedUrl}
          style={{ width: '100%', height: 320, border: 0, display: 'block' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <a
        href={COLLEGE_INFO.contact.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn--outline-maroon btn--sm"
      >
        <span>Open Campus Location in Google Maps</span>
        <ExternalLink size={14} aria-hidden="true" />
      </a>
    </InnerPageLayout>
  );
}
