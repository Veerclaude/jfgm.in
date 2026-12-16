import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { COLLEGE_INFO } from '../data/collegeData';

export function IqacPage() {
  useDocumentMeta('IQAC - Internal Quality Assurance Cell');

  const committee = [
    { role: 'Chairperson', name: COLLEGE_INFO.principal.name, category: 'Head of Institution' },
    { role: 'IQAC Coordinator', name: '[Faculty Coordinator — To Be Updated]', category: 'Senior Faculty' },
    { role: 'Management Representative', name: '[Representative — To Be Updated]', category: 'Management' },
    { role: 'Administrative Officer', name: '[Office Representative — To Be Updated]', category: 'Administration' },
    { role: 'Student / Alumni / External Nominees', name: '[Members — To Be Updated]', category: 'Stakeholders' },
  ];

  return (
    <InnerPageLayout
      sectionId="iqac"
      sectionLabel="Quality Assurance"
      pageTitle="Internal Quality Assurance Cell (IQAC)"
      breadcrumbs={[{ label: 'IQAC' }]}
    >
      <h2>Internal Quality Assurance Cell (IQAC)</h2>
      <p className="inner-lead">
        The Internal Quality Assurance Cell (IQAC) framework supports continuous improvement in
        academic delivery, student feedback mechanisms, documentation, and institutional best
        practices.
      </p>

      <div className="placeholder-note">
        <strong>Status Note:</strong> Formal IQAC constitution date, office order number, meeting
        minutes, and Annual Quality Assurance Reports (AQAR) must be uploaded here once formally
        constituted/verified by the college.
      </div>

      <h3>Core Functions</h3>
      <ul>
        <li style={{ marginBottom: 6 }}>Promoting learner-centric classroom teaching and timely curriculum completion</li>
        <li style={{ marginBottom: 6 }}>Maintaining systematic academic, attendance, and laboratory records</li>
        <li style={{ marginBottom: 6 }}>Collecting structured feedback from students, parents, and faculty</li>
        <li>Coordinating documentation for institutional quality benchmarks</li>
      </ul>

      <h3>IQAC Composition (Editable Template)</h3>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Role</th>
              <th>Member Name</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {committee.map((row) => (
              <tr key={row.role}>
                <td><strong>{row.role}</strong></td>
                <td><span className="placeholder-tag">{row.name}</span></td>
                <td>{row.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </InnerPageLayout>
  );
}

export function NaacPage() {
  useDocumentMeta('NAAC Accreditation');

  return (
    <InnerPageLayout
      sectionId="naac"
      sectionLabel="Quality & Accreditation"
      pageTitle="NAAC Accreditation & Readiness"
      breadcrumbs={[{ label: 'NAAC' }]}
    >
      <h2>National Assessment and Accreditation Council (NAAC)</h2>
      <p className="inner-lead">
        Dedicated section for statutory accreditation disclosures, Self Study Report (SSR) records,
        and institutional quality documentation.
      </p>

      <div className="placeholder-note">
        <strong>Accreditation Disclosure Rule:</strong> Do not publish any NAAC grade, CGPA, or
        cycle status until officially awarded by NAAC. Current placeholder status:{' '}
        <strong>{COLLEGE_INFO.naacGrade}</strong>.
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <tbody>
            <tr>
              <th scope="row" style={{ width: '36%' }}>NAAC Accreditation Status</th>
              <td><span className="placeholder-tag">{COLLEGE_INFO.naacGrade}</span></td>
            </tr>
            <tr>
              <th scope="row">IIQA / SSR Submission Status</th>
              <td><span className="placeholder-tag">[Pending Official Entry]</span></td>
            </tr>
            <tr>
              <th scope="row">AISHE Registration Reference</th>
              <td><span className="placeholder-tag">{COLLEGE_INFO.aisheCode}</span></td>
            </tr>
            <tr>
              <th scope="row">UGC 2(f) / 12(B) Recognition</th>
              <td><span className="placeholder-tag">{COLLEGE_INFO.ugcStatus}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </InnerPageLayout>
  );
}
