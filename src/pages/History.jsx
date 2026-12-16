import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { COLLEGE_INFO } from '../data/collegeData';

export default function History() {
  useDocumentMeta('History');

  return (
    <InnerPageLayout
      sectionId="about"
      pageTitle="History & Heritage"
      breadcrumbs={[
        { label: 'About Us', path: '/about' },
        { label: 'History' },
      ]}
    >
      <h2>Institutional History</h2>
      <p className="inner-lead">
        Jamuna Devi Phool Kunwari Balika Mahavidyalaya was envisioned to address the pressing need for
        accessible degree-level higher education exclusively for girls in the Gram Chak Hanuman and
        wider Unnao region of Uttar Pradesh.
      </p>

      <div className="placeholder-note">
        <strong>Verification Note:</strong> Exact founding date, society registration details, and
        first affiliation approval dates should be inserted below from official institutional records.
      </div>

      <p>
        For many families in rural and semi-urban parts of Unnao district, continuing higher studies
        after intermediate schooling requires a safe, well-managed local campus. Established at
        Umesh Nagar, Gram Chak Hanuman, the institution seeks to bridge that gap with structured
        undergraduate education affiliated to {COLLEGE_INFO.affiliation.universityEnglish}.
      </p>

      <h3>Key Institutional Milestones (Editable Timeline)</h3>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '28%' }}>Year / Phase</th>
              <th>Milestone Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>{COLLEGE_INFO.establishedYear}</strong></td>
              <td>
                Establishment of Jamuna Devi Phool Kunwari Balika Mahavidyalaya at Umesh Nagar,
                Gram Chak Hanuman, Unnao.
              </td>
            </tr>
            <tr>
              <td><span className="placeholder-tag">[Affiliation Year — Verify]</span></td>
              <td>
                Grant of affiliation by Chhatrapati Shahu Ji Maharaj University, Kanpur. [Add
                official university letter reference number]
              </td>
            </tr>
            <tr>
              <td><span className="placeholder-tag">[Infrastructure Milestone — Verify]</span></td>
              <td>
                Development of classrooms, central library, and science practical facilities for
                undergraduate instruction.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </InnerPageLayout>
  );
}
