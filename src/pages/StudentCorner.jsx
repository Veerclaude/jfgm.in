import { Download, ExternalLink, FileText } from 'lucide-react';
import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import digishakti1 from '../assets/digishakti-1.jpg';
import digishakti2 from '../assets/digishakti-2.jpg';
import digishakti3 from '../assets/digishakti-3.jpg';
import digishakti4 from '../assets/digishakti-4.jpg';
import digishakti5 from '../assets/digishakti-5.jpg';
import careerGuidancePoster from '../assets/career-guidance-poster.jpg';

export function ExaminationPage() {
  useDocumentMeta('Examination');

  return (
    <InnerPageLayout
      sectionId="student-corner"
      pageTitle="Examination"
      breadcrumbs={[
        { label: 'Student Corner', path: '/student-corner/examination' },
        { label: 'Examination' },
      ]}
    >
      <h2>University Examination Guidelines</h2>
      <p className="inner-lead">
        All semester/annual examinations and practical assessments are conducted under the
        ordinances and timetable of Chhatrapati Shahu Ji Maharaj University, Kanpur.
      </p>

      <h3>Important Instructions for Examinees</h3>
      <ul>
        <li style={{ marginBottom: 8 }}>
          Students must submit their CSJMU examination forms within the deadline notified by the
          university and verify subjects with the college office.
        </li>
        <li style={{ marginBottom: 8 }}>
          Minimum class attendance as prescribed by CSJMU Kanpur is mandatory for admit card
          issuance.
        </li>
        <li style={{ marginBottom: 8 }}>
          Candidates must carry their valid Admit Card and College Identity Card to the examination
          hall.
        </li>
        <li style={{ marginBottom: 8 }}>
          Practical examination dates are notified separately on the College Notice Board.
        </li>
      </ul>

      <hr className="gold-divider" />
      <a
        href="https://csjmu.ac.in"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn--primary"
      >
        <span>Visit CSJMU Examination Portal</span>
        <ExternalLink size={15} aria-hidden="true" />
      </a>
    </InnerPageLayout>
  );
}

export function ResultsPage() {
  useDocumentMeta('Results');

  return (
    <InnerPageLayout
      sectionId="student-corner"
      pageTitle="Results"
      breadcrumbs={[
        { label: 'Student Corner', path: '/student-corner/examination' },
        { label: 'Results' },
      ]}
    >
      <h2>Examination Results Portal</h2>
      <p className="inner-lead">
        University examination results are declared officially by Chhatrapati Shahu Ji Maharaj
        University, Kanpur on the university portal.
      </p>

      <div className="academic-box" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0, color: '#78001d' }}>How to Check Your Result</h3>
        <ol style={{ marginBottom: 14 }}>
          <li style={{ marginBottom: 6 }}>Open the official CSJMU Results Portal using the button below.</li>
          <li style={{ marginBottom: 6 }}>Select Session, Course Type (NEP / Annual), and Semester/Year.</li>
          <li style={{ marginBottom: 6 }}>Enter your University Roll Number and Date of Birth carefully.</li>
          <li>Download and preserve the provisional marksheet; original marksheets are distributed via the college office.</li>
        </ol>

        <a
          href="https://csjmu.ac.in/results/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary"
        >
          <span>Check Results on CSJMU Portal</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="academic-box" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0, color: '#78001d' }}>
          College Leaving / Transfer Certificate (TC)
        </h3>
        <p style={{ marginBottom: 12 }}>
          After declaration of university results, students requiring a{' '}
          <strong>College Leaving or Transfer Certificate (TC)</strong> for higher studies or
          institutional transfer may apply at the College Office during working hours (Monday to
          Saturday, 10:00 AM to 05:00 PM).
        </p>

        <h4 style={{ margin: '12px 0 8px', color: '#333333' }}>
          Details Required for Transfer Certificate
        </h4>
        <ul style={{ marginBottom: 16 }}>
          <li style={{ marginBottom: 6 }}>
            Written application from the student / guardian requesting Transfer Certificate
          </li>
          <li style={{ marginBottom: 6 }}>
            Copy of University Marksheet / Result (University Roll No. &amp; Enrolment No.)
          </li>
          <li style={{ marginBottom: 6 }}>
            No-Dues Clearance from Library, Laboratories, and College Office Fee Desk
          </li>
          <li>College Identity Card and previous fee receipts for verification</li>
        </ul>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a
            href="/documents/college-leaving-transfer-certificate.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            <FileText size={15} aria-hidden="true" />
            <span>View / Open Transfer Certificate Format (PDF)</span>
          </a>
          <a
            href="/documents/college-leaving-transfer-certificate.pdf"
            download="College-Leaving-Transfer-Certificate-JFGM.pdf"
            className="btn btn--outline-maroon"
          >
            <Download size={15} aria-hidden="true" />
            <span>Download Transfer Certificate PDF</span>
          </a>
        </div>
      </div>
    </InnerPageLayout>
  );
}

export function ScholarshipPage() {
  useDocumentMeta('Scholarship');

  return (
    <InnerPageLayout
      sectionId="student-corner"
      pageTitle="Scholarship"
      breadcrumbs={[
        { label: 'Student Corner', path: '/student-corner/examination' },
        { label: 'Scholarship' },
      ]}
    >
      <h2>Student Scholarship &amp; Fee Reimbursement</h2>
      <p className="inner-lead">
        Eligible girl students can apply for Government of Uttar Pradesh Post-Matric Scholarship,
        Central Sector Scholarship schemes, and INSPIRE Scholarship (SHE) through official
        government portals subject to scheme eligibility norms.
      </p>

      <h3>Available Scholarship Schemes</h3>
      <ul style={{ marginBottom: 22 }}>
        <li style={{ marginBottom: 8 }}>
          <strong>UP Post-Matric Scholarship &amp; Fee Reimbursement:</strong> State government
          financial assistance scheme managed through the Government of Uttar Pradesh Scholarship
          Portal.
        </li>
        <li style={{ marginBottom: 8 }}>
          <strong>National Scholarship Portal (NSP) Schemes:</strong> Central Sector and
          ministry-administered scholarships for eligible undergraduate students.
        </li>
        <li>
          <strong>INSPIRE Scholarship (SHE – Scholarship for Higher Education):</strong>{' '}
          Department of Science &amp; Technology (DST), Government of India scholarship scheme for
          meritorious students pursuing undergraduate programmes in Basic and Natural Sciences,
          subject to DST eligibility criteria and institutional verification.
        </li>
      </ul>

      <h3>Documents Commonly Required for Verification</h3>
      <ul style={{ marginBottom: 22 }}>
        <li style={{ marginBottom: 6 }}>Fee Receipt and College Enrollment / Admission Verification</li>
        <li style={{ marginBottom: 6 }}>Valid Income Certificate, Caste Certificate (if applicable), and UP Domicile Certificate</li>
        <li style={{ marginBottom: 6 }}>Aadhaar Card linked with Student Bank Account (NPCI / DBT enabled)</li>
        <li style={{ marginBottom: 6 }}>Previous Class Marksheets (Class 10, Class 12, and prior semester results)</li>
        <li>Printed Scholarship Application Form / Endorsement Form submitted to the College Scholarship Desk</li>
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
        <a
          href="/documents/scholarship-form-and-documents.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary"
        >
          <FileText size={15} aria-hidden="true" />
          <span>View / Open Scholarship Form &amp; Checklist (PDF)</span>
        </a>
        <a
          href="/documents/scholarship-form-and-documents.pdf"
          download="Scholarship-Form-Required-Documents-JFGM.pdf"
          className="btn btn--outline-maroon"
        >
          <Download size={15} aria-hidden="true" />
          <span>Download Scholarship PDF</span>
        </a>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <a
          href="https://scholarship.up.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline-maroon"
        >
          <span>UP Scholarship Portal</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
        <a
          href="https://scholarships.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline-maroon"
        >
          <span>National Scholarship Portal (NSP)</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
        <a
          href="https://www.online-inspire.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline-maroon"
        >
          <span>INSPIRE Scholarship Portal</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
    </InnerPageLayout>
  );
}

export function DigiShaktiPage() {
  useDocumentMeta('DigiShakti – Mobile & Tablets');

  return (
    <InnerPageLayout
      sectionId="student-corner"
      pageTitle="DigiShakti – Mobile & Tablets"
      breadcrumbs={[
        { label: 'Student Corner', path: '/student-corner/examination' },
        { label: 'DigiShakti – Mobile & Tablets' },
      ]}
    >
      <h2>DigiShakti Yojana — Mobile &amp; Tablet Distribution</h2>
      <p className="inner-lead">
        Under the Government of Uttar Pradesh&rsquo;s Swami Vivekananda Yuva Sashaktikaran Yojana
        (DigiShakti), eligible undergraduate students are provided smartphones and tablets to
        support digital learning and academic empowerment.
      </p>

      <h3>Key Highlights &amp; Student Guidelines</h3>
      <ul style={{ marginBottom: 22 }}>
        <li style={{ marginBottom: 8 }}>
          <strong>Scheme Portal:</strong> Student enrollment data and device distribution status are
          managed through the official UP Government DigiShakti portal.
        </li>
        <li style={{ marginBottom: 8 }}>
          <strong>e-KYC Verification:</strong> Enrolled students must complete Aadhaar-based e-KYC
          verification on the MeriPehchaan / DigiShakti portal when notified by the college.
        </li>
        <li style={{ marginBottom: 8 }}>
          <strong>Required Documents at Distribution:</strong> College Identity Card, Aadhaar Card,
          and current academic session fee receipt / enrollment confirmation.
        </li>
        <li>
          <strong>College Nodal Helpdesk:</strong> Students may contact the College Office during
          working hours (Monday to Saturday, 10:00 AM to 05:00 PM) for DigiShakti data verification
          queries.
        </li>
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
        <a
          href="https://digishakti.up.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary"
        >
          <span>Visit Official DigiShakti Portal</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
        <a
          href="/documents/digishakti-application-form.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline-maroon"
        >
          <FileText size={15} aria-hidden="true" />
          <span>View / Open Application Form (PDF)</span>
        </a>
        <a
          href="/documents/digishakti-application-form.pdf"
          download="DigiShakti-Application-Form-JFGM.pdf"
          className="btn btn--outline-maroon"
        >
          <Download size={15} aria-hidden="true" />
          <span>Download Form PDF</span>
        </a>
      </div>

      <div
        style={{
          marginBottom: 24,
          padding: '14px 16px',
          backgroundColor: '#fdf8f3',
          border: '1px solid #e6d5b8',
          borderLeft: '4px solid #78001d',
          borderRadius: 4,
          fontSize: '0.92rem',
          color: '#333333',
        }}
      >
        <strong>DigiShakti Form &amp; Document Checklist (PDF):</strong> Students can open the
        official application format and B.Sc. marksheet/document checklist directly on mobile or
        desktop using the buttons above, or download a copy for printing and submission at the
        College Office.
      </div>

      <h3>Distribution &amp; Campus Photographs</h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 16,
          margin: '10px 0 22px 0',
        }}
      >
        {[
          {
            src: digishakti1,
            alt: 'Dignitaries and faculty on stage during the DigiShakti Free Tablet Distribution Programme',
            caption: 'DigiShakti Free Tablet Distribution Programme — Stage & Guests',
          },
          {
            src: digishakti2,
            alt: 'Girl students holding newly distributed tablets on stage at the college campus',
            caption: 'Girl Students Receiving Free Tablets Under DigiShakti Yojana',
          },
          {
            src: digishakti3,
            alt: 'Group photograph of girl students with their DigiShakti tablets',
            caption: 'Beneficiary Students with Distributed Tablets',
          },
          {
            src: digishakti4,
            alt: 'Students and parents seated in the campus pandal during the DigiShakti distribution event',
            caption: 'Students & Gathering During Distribution Ceremony',
          },
          {
            src: digishakti5,
            alt: 'Address by dignitaries during the DigiShakti Free Tablet Distribution Ceremony',
            caption: 'Inaugural Address & Tablet Distribution Ceremony',
          },
        ].map((item, idx) => (
          <figure
            key={idx}
            style={{
              margin: 0,
              border: '1px solid #dddddd',
              padding: 6,
              backgroundColor: '#ffffff',
            }}
          >
            <img
              src={item.src}
              alt={item.alt}
              style={{
                width: '100%',
                height: 240,
                objectFit: 'cover',
                objectPosition: 'center 25%',
                display: 'block',
                borderRadius: 2,
              }}
            />
            <figcaption
              style={{ fontSize: '0.82rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}
            >
              {item.caption} &mdash; Jamuna Devi Phool Kunwari Balika Mahavidyalaya
            </figcaption>
          </figure>
        ))}
      </div>
    </InnerPageLayout>
  );
}

export function CareerGuidancePage() {
  useDocumentMeta('Career & Guidance');

  return (
    <InnerPageLayout
      sectionId="student-corner"
      pageTitle="Career & Guidance"
      breadcrumbs={[
        { label: 'Student Corner', path: '/student-corner/examination' },
        { label: 'Career & Guidance' },
      ]}
    >
      <h2>Career Counselling &amp; Academic Guidance</h2>
      <p className="inner-lead">
        Jamuna Devi Phool Kunwari Balika Mahavidyalaya supports undergraduate girl students with
        structured academic mentoring, higher education planning, and competitive examination
        awareness to help them build confident and independent careers.
      </p>

      <div className="academic-box" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0, color: '#78001d' }}>Higher Education Pathways (After B.Sc.)</h3>
        <ul style={{ marginBottom: 0 }}>
          <li style={{ marginBottom: 8 }}>
            <strong>Postgraduate Science &amp; Research:</strong> M.Sc. in Physics, Chemistry,
            Mathematics, Botany, or Zoology through CUET-PG / University Entrance Examinations,
            leading to CSIR-NET, GATE, and research opportunities.
          </li>
          <li style={{ marginBottom: 8 }}>
            <strong>Teaching &amp; Education:</strong> B.Ed. and D.El.Ed. programmes followed by
            UPTET / CTET for school teaching careers, or M.Sc. + NET/Ph.D. for higher education.
          </li>
          <li>
            <strong>Professional &amp; Interdisciplinary Programmes:</strong> MCA, MBA, Data
            Analytics, Environmental Science, and Paramedical / Laboratory Management diplomas.
          </li>
        </ul>
      </div>

      <div className="academic-box" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0, color: '#78001d' }}>
          Competitive Examinations &amp; Employment Support
        </h3>
        <ul style={{ marginBottom: 0 }}>
          <li style={{ marginBottom: 8 }}>
            <strong>Civil &amp; State Services:</strong> Orientation for UPSC, UPPSC, RO/ARO, and
            State Subordinate Services.
          </li>
          <li style={{ marginBottom: 8 }}>
            <strong>Banking, SSC &amp; Railways:</strong> Guidance on SSC CGL/CHSL, IBPS, SBI, and
            Railway Recruitment Board (RRB) examinations.
          </li>
          <li>
            <strong>Skill Enhancement &amp; Digital Readiness:</strong> Encouragement to enroll in
            free online certification courses via SWAYAM, NPTEL, and DigiShakti digital initiatives.
          </li>
        </ul>
      </div>

      <div
        className="academic-box"
        style={{
          marginBottom: 22,
          borderLeft: '4px solid #78001d',
          backgroundColor: '#fdf8f3',
        }}
      >
        <h3 style={{ marginTop: 0, color: '#78001d' }}>
          Career Counselor &amp; Guidance Contact
        </h3>
        <p style={{ margin: '0 0 8px' }}>
          <strong>Career Counselor:</strong> Dr. Alok Kumar
        </p>
        <p style={{ margin: '0 0 12px', fontSize: '0.94rem', color: '#444444' }}>
          For personalized guidance on competitive examinations (SSC, UPSC, State PCS, Banking,
          Railway, NET/JRF, Teaching Exams, Defense) and NEP-2020 higher education pathways after
          B.Sc.:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a href="tel:6386507660" className="btn btn--primary">
            <span>Call: 6386507660</span>
          </a>
          <a
            href="https://wa.me/916386507660"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-maroon"
          >
            <span>WhatsApp: 6386507660</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
          <a href="mailto:Draloksir@gmail.com" className="btn btn--outline-maroon">
            <span>Email: Draloksir@gmail.com</span>
          </a>
        </div>
      </div>

      <h3>B.Sc. Career &amp; Competition Preparation Guide (NEP 2020)</h3>
      <figure
        style={{
          margin: '0 0 24px 0',
          maxWidth: 680,
          border: '1px solid #dddddd',
          padding: 6,
          backgroundColor: '#ffffff',
        }}
      >
        <img
          src={careerGuidancePoster}
          alt="Why prepare for competitive examinations after B.Sc. under NEP 2020 — Career Counselor Dr. Alok Kumar (6386507660)"
          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 2 }}
        />
        <figcaption
          style={{ fontSize: '0.82rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}
        >
          Career &amp; Competition Preparation Guide &mdash; Career Counselor: Dr. Alok Kumar
          (6386507660)
        </figcaption>
      </figure>

      <h3>Official Career &amp; Skill Portals</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <a
          href="https://www.ncs.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary"
        >
          <span>National Career Service (NCS)</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
        <a
          href="https://sewayojan.up.nic.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline-maroon"
        >
          <span>UP Rojgar Sangam (Sewayojan)</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
        <a
          href="https://swayam.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline-maroon"
        >
          <span>SWAYAM Online Courses</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>

      <p style={{ fontSize: '0.92rem', color: '#444444' }}>
        <strong>Faculty Mentoring Desk:</strong> Students may consult their respective subject
        faculty or the College Office during working hours (Monday to Saturday, 10:00 AM to 05:00
        PM) for personal academic and career guidance.
      </p>
    </InnerPageLayout>
  );
}

export default ExaminationPage;
