import { ExternalLink } from 'lucide-react';
import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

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

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <a
          href="https://scholarship.up.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary"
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

export default ExaminationPage;
