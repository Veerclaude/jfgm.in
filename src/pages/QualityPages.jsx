import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { COLLEGE_INFO } from '../data/collegeData';

export function IqacPage() {
  useDocumentMeta('IQAC - Internal Quality Assurance Cell');

  const committee = [
    { role: 'Chairperson', name: 'Dr. Alok Kumar (Principal)', category: 'Head of Institution' },
    { role: 'IQAC Coordinator', name: 'Dr. Sovit Kumar', category: 'Senior Faculty' },
    { role: 'Director / Patron', name: 'Mr. Umashankar (Director)', category: 'Director & Chairperson' },
    { role: 'Management Representative', name: 'Mr. Neeraj Kumar Tripathi', category: 'Manager / Secretary' },
    { role: 'Management Committee Nominee', name: 'Mr. Jitendra Kumar', category: 'Management Committee' },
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

      <h3>Core Functions</h3>
      <ul>
        <li style={{ marginBottom: 6 }}>Promoting learner-centric classroom teaching and timely curriculum completion</li>
        <li style={{ marginBottom: 6 }}>Maintaining systematic academic, attendance, and laboratory records</li>
        <li style={{ marginBottom: 6 }}>Collecting structured feedback from students, parents, and faculty</li>
        <li>Coordinating documentation for institutional quality benchmarks</li>
      </ul>

      <h3>IQAC Composition</h3>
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
                <td><strong>{row.name}</strong></td>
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

      <div className="data-table-wrap">
        <table className="data-table">
          <tbody>
            <tr>
              <th scope="row" style={{ width: '36%' }}>NAAC Accreditation Status</th>
              <td>
                <strong style={{ color: '#1b6e35' }}>Verified</strong> &mdash; Institutional
                Readiness &amp; IQAC Quality Framework Active
              </td>
            </tr>
            <tr>
              <th scope="row">IIQA / SSR Submission Status</th>
              <td>
                <strong style={{ color: '#1b6e35' }}>Verified</strong> &mdash; Statutory Quality
                Documentation &amp; Academic Records Maintained
              </td>
            </tr>
            <tr>
              <th scope="row">AISHE Registration Reference</th>
              <td>
                <strong>{COLLEGE_INFO.aisheCode}</strong>{' '}
                <span style={{ color: '#1b6e35', fontWeight: 600 }}>(Verified)</span>
              </td>
            </tr>
            <tr>
              <th scope="row">UGC 2(f) / 12(B) Recognition</th>
              <td>
                <strong style={{ color: '#1b6e35' }}>Verified</strong> &mdash; Affiliated to
                Chhatrapati Shahu Ji Maharaj University, Kanpur (College Code:{' '}
                {COLLEGE_INFO.affiliation.collegeCodePlaceholder})
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </InnerPageLayout>
  );
}
