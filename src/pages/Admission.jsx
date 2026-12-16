import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ACADEMIC_PROGRAMS, COLLEGE_INFO } from '../data/collegeData';

export function AdmissionProcessPage() {
  useDocumentMeta('Admission Process');

  const steps = [
    {
      step: 'Step 1: University Registration (WRN / CSJMU Portal)',
      detail:
        'Complete Web Registration Number (WRN) / university pre-admission registration on the official CSJMU Kanpur portal if required by current session rules.',
    },
    {
      step: 'Step 2: College Application Form',
      detail:
        'Obtain the admission form from the College Admission Office at Umesh Nagar, Gram Chak Hanuman, Unnao, or submit an online enquiry for counseling dates.',
    },
    {
      step: 'Step 3: Document Verification',
      detail:
        'Present original mark sheets, certificates, Transfer Certificate (TC), Character Certificate, and identity proof for office verification.',
    },
    {
      step: 'Step 4: Fee Deposit & Enrollment Confirmation',
      detail:
        'Deposit approved admission fees at the college fee counter against an official printed receipt to confirm seat allotment.',
    },
  ];

  const documents = [
    'High School (Class 10) Marksheet & Certificate (Original + 2 Photocopies)',
    'Intermediate (Class 12) Marksheet & Certificate (Original + 2 Photocopies)',
    'Original Transfer Certificate (T.C.) & Migration Certificate (if from other board)',
    'Character Certificate from the previous institution',
    'Aadhaar Card / Valid Government Photo ID',
    'Recent Passport-Size Photographs (4 copies)',
    'Caste / Income / Domicile Certificate (where applicable for UP Scholarship)',
    'CSJMU Web Registration (WRN) printout (as per university notification)',
  ];

  return (
    <InnerPageLayout
      sectionId="admission"
      pageTitle="Admission Process"
      breadcrumbs={[
        { label: 'Admission', path: '/admission/process' },
        { label: 'Admission Process' },
      ]}
    >
      <h2>Admission Guidelines (Girls&apos; Degree College)</h2>
      <p className="inner-lead">
        Admissions to Jamuna Devi Phool Kunwari Balika Mahavidyalaya are conducted strictly in
        accordance with the eligibility norms and admission calendar of{' '}
        {COLLEGE_INFO.affiliation.universityEnglish}.
      </p>

      <div style={{ display: 'grid', gap: 14, marginBottom: 24 }}>
        {steps.map((item) => (
          <div key={item.step} className="academic-box">
            <h3 style={{ marginTop: 0, color: '#78001d', fontSize: '1.02rem' }}>{item.step}</h3>
            <p style={{ marginBottom: 0 }}>{item.detail}</p>
          </div>
        ))}
      </div>

      <h3>Required Documents Checklist</h3>
      <ul>
        {documents.map((doc) => (
          <li key={doc} style={{ marginBottom: 6 }}>
            {doc}
          </li>
        ))}
      </ul>

      <hr className="gold-divider" />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <Link to="/admission/enquiry" className="btn btn--primary">
          Submit Admission Enquiry
        </Link>
        <Link to="/admission/eligibility" className="btn btn--outline-maroon">
          Check Eligibility
        </Link>
      </div>
    </InnerPageLayout>
  );
}

export function EligibilityPage() {
  useDocumentMeta('Admission Eligibility');

  return (
    <InnerPageLayout
      sectionId="admission"
      pageTitle="Eligibility Criteria"
      breadcrumbs={[
        { label: 'Admission', path: '/admission/process' },
        { label: 'Eligibility' },
      ]}
    >
      <h2>Programme Eligibility Norms</h2>
      <p className="inner-lead">
        Admission eligibility is governed by Chhatrapati Shahu Ji Maharaj University, Kanpur and
        Department of Higher Education, Uttar Pradesh regulations.
      </p>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Programme</th>
              <th>Qualification Requirement</th>
              <th>Age / Additional Norms</th>
            </tr>
          </thead>
          <tbody>
            {ACADEMIC_PROGRAMS.map((prog) => (
              <tr key={prog.id}>
                <td><strong>{prog.degree}</strong></td>
                <td>{prog.eligibilityPlaceholder}</td>
                <td>Only female candidates; subject to CSJMU admission rules.</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </InnerPageLayout>
  );
}

export function FeeStructurePage() {
  useDocumentMeta('Fee Structure');

  const feeHeads = [
    { head: 'Admission & Registration Fee', amount: 'Connect with College Office (Call / Email)', frequency: 'One-time / Annual' },
    { head: 'Tuition Fee', amount: 'Connect with College Office (Call / Email)', frequency: 'Annual / Semester' },
    { head: 'University Examination & Enrollment Fee', amount: 'As Fixed by CSJMU Kanpur', frequency: 'Per University Norms' },
    { head: 'Laboratory / Practical Fee (where applicable)', amount: 'Connect with College Office (Call / Email)', frequency: 'Annual / Semester' },
    { head: 'Library & Identity Card Fee', amount: 'Connect with College Office (Call / Email)', frequency: 'Annual' },
  ];

  return (
    <InnerPageLayout
      sectionId="admission"
      pageTitle="Fee Structure"
      breadcrumbs={[
        { label: 'Admission', path: '/admission/process' },
        { label: 'Fee Structure' },
      ]}
    >
      <h2>Fee Structure</h2>
      <p className="inner-lead">
        Official tuition and college fees are collected strictly against authorized college fee
        receipts at the Accounts Counter.
      </p>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Fee Head</th>
              <th>Fee Amount</th>
              <th>Payment Cycle</th>
            </tr>
          </thead>
          <tbody>
            {feeHeads.map((row) => (
              <tr key={row.head}>
                <td><strong>{row.head}</strong></td>
                <td>{row.amount}</td>
                <td>{row.frequency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className="academic-box"
        style={{ marginTop: 20, borderLeft: '4px solid #78001d', backgroundColor: '#fdf8f3' }}
      >
        <h3 style={{ marginTop: 0, color: '#78001d' }}>Fee Enquiry Contact</h3>
        <p style={{ margin: '0 0 12px', fontSize: '0.94rem' }}>
          For exact programme-wise fee details and payment schedule, please connect with the
          College Office ({COLLEGE_INFO.contact.officeHours}):
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a href={`tel:${COLLEGE_INFO.contact.phonePrimary}`} className="btn btn--primary">
            <Phone size={15} aria-hidden="true" />
            <span>Call: {COLLEGE_INFO.contact.phonePrimary}</span>
          </a>
          <a href={`mailto:${COLLEGE_INFO.contact.emailOfficial}`} className="btn btn--outline-maroon">
            <Mail size={15} aria-hidden="true" />
            <span>Email: {COLLEGE_INFO.contact.emailOfficial}</span>
          </a>
        </div>
      </div>
    </InnerPageLayout>
  );
}

export function AdmissionEnquiryPage() {
  useDocumentMeta('Admission Enquiry');

  return (
    <InnerPageLayout
      sectionId="admission"
      pageTitle="Admission Enquiry"
      breadcrumbs={[
        { label: 'Admission', path: '/admission/process' },
        { label: 'Admission Enquiry' },
      ]}
    >
      <h2>Admission Enquiry</h2>
      <p className="inner-lead">
        For admission enquiries, course guidance, and document verification assistance, please
        contact the College Admission Desk directly via phone or email.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 18,
          marginBottom: 24,
        }}
      >
        <div className="academic-box">
          <h3
            style={{
              marginTop: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: '#78001d',
              fontSize: '1.1rem',
            }}
          >
            <Phone size={18} aria-hidden="true" />
            <span>Admission Helpline Number</span>
          </h3>
          <p style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 14 }}>
            <a href={`tel:+91${COLLEGE_INFO.contact.phonePrimary}`}>
              {COLLEGE_INFO.contact.phonePrimary}
            </a>
          </p>
          <a
            href={`tel:+91${COLLEGE_INFO.contact.phonePrimary}`}
            className="btn btn--primary btn--sm"
          >
            <Phone size={14} aria-hidden="true" />
            <span>Call {COLLEGE_INFO.contact.phonePrimary}</span>
          </a>
        </div>

        <div className="academic-box academic-box--gold-top">
          <h3
            style={{
              marginTop: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: '#78001d',
              fontSize: '1.1rem',
            }}
          >
            <Mail size={18} aria-hidden="true" />
            <span>Official Gmail for Enquiry</span>
          </h3>
          <p style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 14, wordBreak: 'break-word' }}>
            <a href={`mailto:${COLLEGE_INFO.contact.emailOfficial}`}>
              {COLLEGE_INFO.contact.emailOfficial}
            </a>
          </p>
          <a
            href={`mailto:${COLLEGE_INFO.contact.emailOfficial}?subject=Admission%20Enquiry`}
            className="btn btn--outline-maroon btn--sm"
          >
            <Mail size={14} aria-hidden="true" />
            <span>Email College Office</span>
          </a>
        </div>
      </div>

      <div className="academic-box" style={{ backgroundColor: '#f7f7f7' }}>
        <p style={{ margin: 0, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <MapPin size={18} color="#78001d" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
          <span>
            <strong>College Campus:</strong> {COLLEGE_INFO.englishName},{' '}
            {COLLEGE_INFO.address.en}
          </span>
        </p>
      </div>
    </InnerPageLayout>
  );
}

export default AdmissionProcessPage;
