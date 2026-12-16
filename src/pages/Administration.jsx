import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { COLLEGE_INFO } from '../data/collegeData';
import principalPlaceholder from '../assets/principal-placeholder.svg';
import directorPlaceholder from '../assets/director-placeholder.svg';
import managerPlaceholder from '../assets/manager-placeholder.svg';

export function PrincipalMessagePage() {
  useDocumentMeta("Principal's Message");

  return (
    <InnerPageLayout
      sectionId="administration"
      pageTitle="Principal's Message"
      breadcrumbs={[
        { label: 'Administration', path: '/administration/principal-message' },
        { label: "Principal's Message" },
      ]}
    >
      <h2>From the Principal&apos;s Desk</h2>

      <div className="placeholder-note">
        <strong>Placeholder Notice:</strong> Replace the Principal&apos;s portrait photograph, full
        name, academic qualification, and official message approval date once confirmed by college
        administration.
      </div>

      <div className="principal-inner-grid">
        <div className="principal-inner-grid__photo">
          <img
            src={principalPlaceholder}
            alt="Principal portrait placeholder"
            style={{ width: '100%', border: '1px solid #c9c3bd', marginBottom: 10 }}
          />
          <p style={{ margin: '0 0 3px 0', fontWeight: 700, color: '#78001d' }}>
            {COLLEGE_INFO.principal.name}
          </p>
          <p style={{ margin: '0 0 3px 0', fontSize: '0.86rem', color: '#555555' }}>
            {COLLEGE_INFO.principal.designation}
          </p>
          <p style={{ margin: 0, fontSize: '0.82rem', color: '#6e6e6e' }}>
            {COLLEGE_INFO.principal.qualification}
          </p>
        </div>

        <div style={{ minWidth: 0 }}>
          <blockquote
            style={{
              margin: '0 0 16px 0',
              padding: '12px 16px',
              backgroundColor: '#f7f7f7',
              borderLeft: '4px solid #e8b82e',
              fontStyle: 'italic',
              color: '#600019',
            }}
          >
            &ldquo;True education nurtures intellect alongside humility, discipline, and social
            responsibility.&rdquo;
          </blockquote>

          {COLLEGE_INFO.principal.messageParagraphs.map((para, index) => (
            <p key={index}>{para}</p>
          ))}

          <p style={{ marginTop: 18, marginBottom: 0 }}>
            <strong>With best wishes,</strong>
            <br />
            <span className="placeholder-tag">{COLLEGE_INFO.principal.name}</span>
            <br />
            Principal, {COLLEGE_INFO.englishName}
          </p>
        </div>
      </div>
    </InnerPageLayout>
  );
}

function LeadershipDetailPage({ pageTitle, heading, roleLabel, photoSrc, photoAlt, person }) {
  useDocumentMeta(pageTitle);

  return (
    <InnerPageLayout
      sectionId="administration"
      pageTitle={pageTitle}
      breadcrumbs={[
        { label: 'Administration', path: '/administration/principal-message' },
        { label: pageTitle },
      ]}
    >
      <h2>{heading}</h2>

      <div className="placeholder-note">
        <strong>Placeholder Notice:</strong> Replace the {roleLabel}&apos;s portrait photograph, full
        name, credentials, and official approval date once confirmed by college administration.
      </div>

      <div className="principal-inner-grid">
        <div className="principal-inner-grid__photo">
          <img
            src={photoSrc}
            alt={photoAlt}
            style={{ width: '100%', border: '1px solid #c9c3bd', marginBottom: 10 }}
          />
          <p style={{ margin: '0 0 3px 0', fontWeight: 700, color: '#78001d' }}>
            {person.name}
          </p>
          <p style={{ margin: '0 0 3px 0', fontSize: '0.86rem', color: '#555555' }}>
            {person.designation}
          </p>
          <p style={{ margin: 0, fontSize: '0.82rem', color: '#6e6e6e' }}>
            {person.qualification}
          </p>
        </div>

        <div style={{ minWidth: 0 }}>
          <blockquote
            style={{
              margin: '0 0 16px 0',
              padding: '12px 16px',
              backgroundColor: '#f7f7f7',
              borderLeft: '4px solid #e8b82e',
              fontStyle: 'italic',
              color: '#600019',
            }}
          >
            &ldquo;{person.quote}&rdquo;
          </blockquote>

          {person.messageParagraphs.map((para, index) => (
            <p key={index}>{para}</p>
          ))}

          <p style={{ marginTop: 18, marginBottom: 0 }}>
            <strong>With best wishes,</strong>
            <br />
            <span className="placeholder-tag">{person.name}</span>
            <br />
            {person.designation}, {COLLEGE_INFO.englishName}
          </p>
        </div>
      </div>
    </InnerPageLayout>
  );
}

export function DirectorMessagePage() {
  return (
    <LeadershipDetailPage
      pageTitle="Director's Message"
      heading="From the Desk of Director"
      roleLabel="Director"
      photoSrc={directorPlaceholder}
      photoAlt="Director portrait placeholder"
      person={COLLEGE_INFO.director}
    />
  );
}

export function ManagerMessagePage() {
  return (
    <LeadershipDetailPage
      pageTitle="Manager's Message"
      heading="From the Desk of Manager"
      roleLabel="Manager"
      photoSrc={managerPlaceholder}
      photoAlt="Manager portrait placeholder"
      person={COLLEGE_INFO.manager}
    />
  );
}

export function GoverningBodyPage() {
  useDocumentMeta('Governing Body');

  const members = [
    { sno: 1, role: 'Chairperson / President', name: '[Name — To Be Updated]', category: 'Management Representative' },
    { sno: 2, role: 'Secretary / Manager', name: '[Name — To Be Updated]', category: 'Management Representative' },
    { sno: 3, role: 'Principal (Ex-Officio Member Secretary)', name: COLLEGE_INFO.principal.name, category: 'College Administration' },
    { sno: 4, role: 'University Nominee', name: '[CSJMU Nominee — To Be Updated]', category: 'Affiliating University' },
    { sno: 5, role: 'Senior Faculty Representatives', name: '[Faculty Representatives — To Be Updated]', category: 'Teaching Staff' },
  ];

  return (
    <InnerPageLayout
      sectionId="administration"
      pageTitle="Governing Body"
      breadcrumbs={[
        { label: 'Administration', path: '/administration/principal-message' },
        { label: 'Governing Body' },
      ]}
    >
      <h2>Governing Body &amp; Administrative Committees</h2>
      <p className="inner-lead">
        The Governing Body guides policy formulation, academic quality assurance, budgetary oversight,
        and statutory compliance with university and state higher education norms.
      </p>

      <div className="placeholder-note">
        <strong>Verification Note:</strong> Populate exact member names, nomination orders, and
        constitution dates from approved college management records.
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>S. No.</th>
              <th>Designation / Role</th>
              <th>Member Name</th>
              <th>Representation</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.sno}>
                <td>{m.sno}</td>
                <td><strong>{m.role}</strong></td>
                <td><span className="placeholder-tag">{m.name}</span></td>
                <td>{m.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </InnerPageLayout>
  );
}

export function AdministrativeStaffPage() {
  useDocumentMeta('Administrative Staff');

  const staffRows = [
    { role: 'Head Clerk / Office Superintendent', name: '[Staff Name — To Be Updated]', desk: 'General Administration & Correspondence' },
    { role: 'Accounts & Fee Desk', name: '[Staff Name — To Be Updated]', desk: 'Fee Receipts & Scholarship Verification' },
    { role: 'Admission & Student Record Clerk', name: '[Staff Name — To Be Updated]', desk: 'Admissions, TC, and Enrollment Records' },
    { role: 'Library Assistant', name: '[Staff Name — To Be Updated]', desk: 'Book Issue / Reading Room Operations' },
    { role: 'Laboratory Assistant', name: '[Staff Name — To Be Updated]', desk: 'Science Practical Support & Maintenance' },
  ];

  return (
    <InnerPageLayout
      sectionId="administration"
      pageTitle="Administrative Staff"
      breadcrumbs={[
        { label: 'Administration', path: '/administration/principal-message' },
        { label: 'Administrative Staff' },
      ]}
    >
      <h2>Administrative &amp; Support Staff</h2>
      <p className="inner-lead">
        The administrative office assists students and parents with admissions, university
        enrollment, examination forms, scholarship verification, and official certificates.
      </p>

      <div className="placeholder-note">
        <strong>Privacy &amp; Accuracy Rule:</strong> Staff names and office contact extensions are
        left as editable placeholders and must only be published after official institutional consent.
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Office Position</th>
              <th>Staff Name</th>
              <th>Primary Responsibilities</th>
            </tr>
          </thead>
          <tbody>
            {staffRows.map((row) => (
              <tr key={row.role}>
                <td><strong>{row.role}</strong></td>
                <td><span className="placeholder-tag">{row.name}</span></td>
                <td>{row.desk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </InnerPageLayout>
  );
}

export default PrincipalMessagePage;
