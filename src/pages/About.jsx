import { Link } from 'react-router-dom';
import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { COLLEGE_INFO } from '../data/collegeData';
import campusPhoto from '../assets/hero-campus-1.svg';

export function CollegeProfilePage() {
  useDocumentMeta('College Profile');

  return (
    <InnerPageLayout
      sectionId="about"
      pageTitle="College Profile"
      breadcrumbs={[
        { label: 'About Us', path: '/about' },
        { label: 'College Profile' },
      ]}
    >
      <h2>Jamuna Devi Phool Kunwari Balika Mahavidyalaya</h2>
      <p className="inner-lead">
        Jamuna Devi Phool Kunwari Balika Mahavidyalaya, located at Umesh Nagar, Gram Chak Hanuman,
        Unnao, Uttar Pradesh – 209869, is a dedicated girls&apos; degree college affiliated to
        Chhatrapati Shahu Ji Maharaj University, Kanpur.
      </p>

      <div className="placeholder-note">
        <strong>Editorial Verification Notice:</strong> Institutional fields labeled as placeholders
        below (such as college code and UGC/NAAC status) must
        be verified and updated with official documents before final public launch.
      </div>

      <figure style={{ margin: '0 0 22px 0', border: '1px solid #dddddd', padding: 6 }}>
        <img
          src={campusPhoto}
          alt="Representative campus building view of Jamuna Devi Phool Kunwari Balika Mahavidyalaya"
          style={{ width: '100%', maxHeight: 300, objectFit: 'cover' }}
        />
        <figcaption style={{ fontSize: '0.8rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Representative Campus Banner — Replace with official campus photograph
        </figcaption>
      </figure>

      <h3>Institutional Snapshot</h3>
      <div className="data-table-wrap">
        <table className="data-table">
          <tbody>
            <tr>
              <th scope="row" style={{ width: '34%' }}>Institution Name (English)</th>
              <td>{COLLEGE_INFO.englishName}</td>
            </tr>
            <tr>
              <th scope="row">Institution Name (Hindi)</th>
              <td lang="hi">{COLLEGE_INFO.hindiName}</td>
            </tr>
            <tr>
              <th scope="row">Institution Type</th>
              <td>{COLLEGE_INFO.institutionType.en}</td>
            </tr>
            <tr>
              <th scope="row">Location &amp; Address</th>
              <td>{COLLEGE_INFO.address.en}</td>
            </tr>
            <tr>
              <th scope="row">Affiliating University</th>
              <td>{COLLEGE_INFO.affiliation.universityEnglish}</td>
            </tr>
            <tr>
              <th scope="row">University College Code</th>
              <td><span className="placeholder-tag">{COLLEGE_INFO.affiliation.collegeCodePlaceholder}</span></td>
            </tr>
            <tr>
              <th scope="row">Establishment Year</th>
              <td><strong>{COLLEGE_INFO.establishedYear}</strong></td>
            </tr>
            <tr>
              <th scope="row">AISHE Code</th>
              <td><span className="placeholder-tag">{COLLEGE_INFO.aisheCode}</span></td>
            </tr>
            <tr>
              <th scope="row">UGC Recognition Status</th>
              <td><span className="placeholder-tag">{COLLEGE_INFO.ugcStatus}</span></td>
            </tr>
            <tr>
              <th scope="row">NAAC Status</th>
              <td><span className="placeholder-tag">{COLLEGE_INFO.naacGrade}</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Commitment to Women&apos;s Education</h3>
      <p>
        The college serves young women from Gram Chak Hanuman, Ganjmuradabad, and surrounding rural
        and semi-urban areas of Unnao district, providing an encouraging academic environment close
        to home where discipline, academic regularity, and personal growth receive equal attention.
      </p>
    </InnerPageLayout>
  );
}

export function ObjectivesPage() {
  useDocumentMeta('Objectives');

  const objectives = [
    'Expand access to undergraduate higher education for girl students in Unnao and nearby rural areas.',
    'Deliver structured classroom instruction and practical laboratory learning in accordance with Chhatrapati Shahu Ji Maharaj University, Kanpur curricula.',
    'Cultivate discipline, ethical responsibility, self-confidence, and analytical thinking among students.',
    'Encourage regular attendance, library utilization, and participation in academic seminars and cultural activities.',
    'Maintain transparent student support services covering admissions, examinations, and government scholarship assistance.',
  ];

  return (
    <InnerPageLayout
      sectionId="about"
      pageTitle="Institutional Objectives"
      breadcrumbs={[
        { label: 'About Us', path: '/about' },
        { label: 'Objectives' },
      ]}
    >
      <h2>Core Educational Objectives</h2>
      <p className="inner-lead">
        Our institutional objectives guide daily teaching, academic administration, and student welfare
        initiatives across every academic session.
      </p>

      <ol style={{ display: 'grid', gap: 12, paddingLeft: 20, marginBottom: 22 }}>
        {objectives.map((obj, idx) => (
          <li key={idx} style={{ paddingLeft: 6 }}>
            {obj}
          </li>
        ))}
      </ol>

      <hr className="gold-divider" />
      <p>
        Related sections: <Link to="/about/vision-mission">Vision &amp; Mission</Link> &bull;{' '}
        <Link to="/academics/courses">Academic Programs</Link>
      </p>
    </InnerPageLayout>
  );
}

export function ManagementPage() {
  useDocumentMeta('Management');

  const trustees = [
    { role: 'President / Chairperson', name: '[Name — To Be Updated]', remarks: '[Designation & Term — Placeholder]' },
    { role: 'Manager / Secretary', name: '[Name — To Be Updated]', remarks: '[Designation & Term — Placeholder]' },
    { role: 'Treasurer', name: '[Name — To Be Updated]', remarks: '[Designation & Term — Placeholder]' },
    { role: 'Management Committee Members', name: '[Member Names — To Be Updated]', remarks: '[Verify from Society Registration Record]' },
  ];

  return (
    <InnerPageLayout
      sectionId="about"
      pageTitle="Management"
      breadcrumbs={[
        { label: 'About Us', path: '/about' },
        { label: 'Management' },
      ]}
    >
      <h2>College Management &amp; Governing Trust</h2>
      <p className="inner-lead">
        Jamuna Devi Phool Kunwari Balika Mahavidyalaya operates under its registered educational
        society/management committee committed to promoting women&apos;s higher education in Unnao.
      </p>

      <div className="placeholder-note">
        <strong>Placeholder Notice:</strong> Society registration number, founding trustee names,
        and current office bearers have not been invented and are marked for verified official entry.
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Office / Role</th>
              <th>Name</th>
              <th>Verification / Remarks</th>
            </tr>
          </thead>
          <tbody>
            {trustees.map((row) => (
              <tr key={row.role}>
                <td><strong>{row.role}</strong></td>
                <td><span className="placeholder-tag">{row.name}</span></td>
                <td>{row.remarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Role of the Management</h3>
      <p>
        The management oversees infrastructure development, institutional governance, regulatory
        compliance with state higher education norms and CSJMU Kanpur statutes, and student welfare
        initiatives.
      </p>
    </InnerPageLayout>
  );
}

export default CollegeProfilePage;
