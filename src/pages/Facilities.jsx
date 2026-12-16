import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import heroCampus1 from '../assets/hero-campus-1.svg';
import heroCampus2 from '../assets/hero-campus-2.svg';
import heroCampus3 from '../assets/hero-campus-3.svg';
import gallerySports from '../assets/gallery-sports.svg';

export function LibraryPage() {
  useDocumentMeta('Library Facility');

  return (
    <InnerPageLayout
      sectionId="facilities"
      pageTitle="Central Library"
      breadcrumbs={[
        { label: 'Facilities', path: '/facilities/library' },
        { label: 'Library' },
      ]}
    >
      <h2>Central Library &amp; Reading Room</h2>
      <p className="inner-lead">
        The college library serves as an academic resource centre supporting textbook study,
        reference preparation, and independent reading for undergraduate students.
      </p>

      <figure style={{ margin: '0 0 20px 0', border: '1px solid #dddddd', padding: 6 }}>
        <img
          src={heroCampus2}
          alt="Representative college library and reading room illustration"
          style={{ width: '100%', maxHeight: 280, objectFit: 'cover' }}
        />
        <figcaption style={{ fontSize: '0.8rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Representative Library Illustration — Replace with verified library photograph
        </figcaption>
      </figure>

      <div className="placeholder-note">
        <strong>Inventory Placeholder:</strong> Insert verified total book count, reference volumes,
        newspapers/periodicals subscribed, and reading room seating capacity from the Librarian&apos;s
        register.
      </div>

      <h3>Key Library Provisions</h3>
      <ul>
        <li style={{ marginBottom: 6 }}>Curriculum textbooks &amp; reference materials aligned to CSJMU syllabus</li>
        <li style={{ marginBottom: 6 }}>Calm reading room environment during college working hours</li>
        <li style={{ marginBottom: 6 }}>Book issue/return facility against valid College Library Card</li>
        <li>Access guidance for open digital learning portals (NDLI / SWAYAM / e-PG Pathshala)</li>
      </ul>
    </InnerPageLayout>
  );
}

export function LaboratoriesPage() {
  useDocumentMeta('Laboratories');

  return (
    <InnerPageLayout
      sectionId="facilities"
      pageTitle="Laboratories"
      breadcrumbs={[
        { label: 'Facilities', path: '/facilities/library' },
        { label: 'Laboratories' },
      ]}
    >
      <h2>Science &amp; Practical Laboratories</h2>
      <p className="inner-lead">
        Practical laboratories are designed to support hands-on curriculum experiments, specimen
        observation, and analytical learning under faculty and laboratory assistant supervision.
      </p>

      <figure style={{ margin: '0 0 20px 0', border: '1px solid #dddddd', padding: 6 }}>
        <img
          src={heroCampus3}
          alt="Representative science laboratory illustration"
          style={{ width: '100%', maxHeight: 280, objectFit: 'cover' }}
        />
        <figcaption style={{ fontSize: '0.8rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Representative Laboratory Illustration — Replace with official lab photograph
        </figcaption>
      </figure>

      <div className="placeholder-note">
        <strong>Specification Placeholder:</strong> Confirm exact subject laboratories (e.g.,
        Physics, Chemistry, Botany, Zoology, Computer Lab) and workstation counts before publishing.
      </div>

      <h3>Laboratory Safety &amp; Conduct</h3>
      <ul>
        <li style={{ marginBottom: 6 }}>Regular practical batches scheduled per university timetable</li>
        <li style={{ marginBottom: 6 }}>Mandatory laboratory apron/coat and safety guidance during chemical/apparatus handling</li>
        <li>Maintenance of practical record files verified periodically by subject faculty</li>
      </ul>
    </InnerPageLayout>
  );
}

export function ClassroomsPage() {
  useDocumentMeta('Classrooms');

  return (
    <InnerPageLayout
      sectionId="facilities"
      pageTitle="Classrooms & Lecture Halls"
      breadcrumbs={[
        { label: 'Facilities', path: '/facilities/library' },
        { label: 'Classrooms' },
      ]}
    >
      <h2>Classrooms &amp; Academic Infrastructure</h2>
      <p className="inner-lead">
        The academic block features spacious, ventilated, and well-illuminated classrooms arranged
        to support focused classroom instruction and interactive tutorials.
      </p>

      <figure style={{ margin: '0 0 20px 0', border: '1px solid #dddddd', padding: 6 }}>
        <img
          src={heroCampus1}
          alt="Representative college building illustration"
          style={{ width: '100%', maxHeight: 280, objectFit: 'cover' }}
        />
        <figcaption style={{ fontSize: '0.8rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Representative Academic Block — Replace with classroom photographs
        </figcaption>
      </figure>

      <div className="placeholder-note">
        <strong>Capacity Placeholder:</strong> Add exact number of classrooms, seating capacity per
        room, and smart-board/audio-visual equipment availability once verified.
      </div>
    </InnerPageLayout>
  );
}

export function SportsPage() {
  useDocumentMeta('Sports & Physical Education');

  return (
    <InnerPageLayout
      sectionId="facilities"
      pageTitle="Sports & Co-Curricular Facilities"
      breadcrumbs={[
        { label: 'Facilities', path: '/facilities/library' },
        { label: 'Sports' },
      ]}
    >
      <h2>Sports &amp; Student Fitness</h2>
      <p className="inner-lead">
        Alongside academic coursework, the college encourages participation in sports, yoga, and
        physical recreation to foster teamwork, leadership, and well-being among students.
      </p>

      <figure style={{ margin: '0 0 20px 0', border: '1px solid #dddddd', padding: 6 }}>
        <img
          src={gallerySports}
          alt="Representative sports ground illustration"
          style={{ width: '100%', maxHeight: 280, objectFit: 'cover' }}
        />
        <figcaption style={{ fontSize: '0.8rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Representative Campus Ground — Replace with verified sports ground photograph
        </figcaption>
      </figure>

      <div className="placeholder-note">
        <strong>Placeholder Note:</strong> Update with verified list of indoor/outdoor games,
        annual sports events, and Sports In-Charge details.
      </div>
    </InnerPageLayout>
  );
}

export default LibraryPage;
