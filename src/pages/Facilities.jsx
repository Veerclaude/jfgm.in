import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import heroClassroomReal from '../assets/hero-classroom-real.jpg';
import classroom1 from '../assets/classroom-1.jpg';
import classroom2 from '../assets/classroom-2.jpg';
import classroom3 from '../assets/classroom-3.jpg';
import classroom4 from '../assets/classroom-4.jpg';
import heroLibraryReal from '../assets/hero-library-real.jpg';
import librarySurveillanceRoom from '../assets/library-surveillance-room.jpg';
import heroLabReal from '../assets/hero-lab-real.jpg';
import chemLab1 from '../assets/chem-lab-1.jpg';
import chemLab2 from '../assets/chem-lab-2.jpg';
import chemLab4 from '../assets/chem-lab-4.jpg';
import botanyLab1 from '../assets/botany-lab-1.jpg';
import botanyLab2 from '../assets/botany-lab-2.jpg';
import botanyLab3 from '../assets/botany-lab-3.jpg';
import zoologyLab1 from '../assets/zoology-lab-1.jpg';
import physicsLab1 from '../assets/physics-lab-1.jpg';
import physicsLab2 from '../assets/physics-lab-2.jpg';
import physicsLab3 from '../assets/physics-lab-3.jpg';
import computerLab1 from '../assets/computer-lab-1.jpg';
import computerLab2 from '../assets/computer-lab-2.jpg';
import galleryCampusSportsReal from '../assets/gallery-campus-sports-real.jpg';
import sportsYoga1 from '../assets/sports-yoga-1.jpg';
import sportsYoga2 from '../assets/sports-yoga-2.jpg';

function LabPhotoGrid({ title, photos, imageHeight = 240, imageFit = 'cover' }) {
  return (
    <>
      <h3>{title}</h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginBottom: 24,
        }}
      >
        {photos.map((item) => (
          <figure
            key={item.caption}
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
                height: photos.length === 1 ? 'auto' : imageHeight,
                maxHeight: photos.length === 1 ? 360 : undefined,
                objectFit: imageFit,
                objectPosition: item.objectPosition || 'center 25%',
                backgroundColor: imageFit === 'contain' ? '#f8f6f2' : undefined,
                borderRadius: 2,
                display: 'block',
              }}
            />
            <figcaption
              style={{
                fontSize: '0.8rem',
                color: '#555555',
                paddingTop: 6,
                textAlign: 'center',
              }}
            >
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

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
          src={heroLibraryReal}
          alt="Students engaged in focused curriculum study and reference work at Jamuna Devi Phool Kunwari Balika Mahavidyalaya"
          style={{ width: '100%', maxHeight: 340, objectFit: 'cover', objectPosition: 'center 20%', borderRadius: 2 }}
        />
        <figcaption style={{ fontSize: '0.82rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Academic Study &amp; Reading Space — Jamuna Devi Phool Kunwari Balika Mahavidyalaya
        </figcaption>
      </figure>

      <figure style={{ margin: '0 0 20px 0', border: '1px solid #dddddd', padding: 6 }}>
        <img
          src={librarySurveillanceRoom}
          alt="Digital monitoring and campus surveillance room at Jamuna Devi Phool Kunwari Balika Mahavidyalaya"
          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 2 }}
        />
        <figcaption style={{ fontSize: '0.82rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Digital Monitoring &amp; Campus Surveillance Desk &mdash; Jamuna Devi Phool Kunwari Balika Mahavidyalaya
        </figcaption>
      </figure>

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

      <figure
        style={{
          margin: '0 0 22px 0',
          border: '1px solid #dddddd',
          borderTop: '3px solid #78001d',
          padding: 6,
          backgroundColor: '#ffffff',
        }}
      >
        <video
          autoPlay
          muted
          loop
          controls
          playsInline
          preload="auto"
          poster={heroLabReal}
          style={{
            width: '100%',
            maxHeight: 420,
            display: 'block',
            borderRadius: 2,
            backgroundColor: '#1a0a0e',
          }}
        >
          <source src="/videos/college-lab-tour.mp4" type="video/mp4" />
          Your browser does not support embedded video playback.
        </video>
        <figcaption style={{ fontSize: '0.82rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          College Science Laboratories Tour &mdash; Jamuna Devi Phool Kunwari Balika Mahavidyalaya
        </figcaption>
      </figure>

      <figure style={{ margin: '0 0 20px 0', border: '1px solid #dddddd', padding: 6 }}>
        <img
          src={heroLabReal}
          alt="Students conducting guided practical session in the college science laboratory"
          style={{ width: '100%', maxHeight: 340, objectFit: 'cover', borderRadius: 2 }}
        />
        <figcaption style={{ fontSize: '0.82rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Science &amp; Practical Laboratory — Jamuna Devi Phool Kunwari Balika Mahavidyalaya
        </figcaption>
      </figure>

      <LabPhotoGrid
        title="Chemistry Laboratory"
        photos={[
          {
            src: chemLab1,
            alt: 'Faculty guiding student with reagents and apparatus at Chemistry Lab bench',
            caption: 'Chemistry Lab — Reagent & Apparatus Demonstration',
            objectPosition: 'center 20%',
          },
          {
            src: chemLab2,
            alt: 'Chemistry reagent inspection and guided practical instruction',
            caption: 'Chemistry Lab — Chemical Reagent Instruction',
            objectPosition: 'center 20%',
          },
          {
            src: chemLab4,
            alt: 'Faculty showing chemical storage cabinet and laboratory reagents',
            caption: 'Chemistry Lab — Chemical Storage & Preparation',
            objectPosition: 'center 20%',
          },
        ]}
      />

      <LabPhotoGrid
        title="Botany Laboratory"
        photos={[
          {
            src: botanyLab1,
            alt: 'Microscopes and practical benches inside the Botany Laboratory',
            caption: 'Botany Lab — Compound Microscopes & Practical Workstations',
            objectPosition: 'center center',
          },
          {
            src: botanyLab2,
            alt: 'Botany Laboratory workbench equipped with microscopy and specimen setup',
            caption: 'Botany Lab — Microscopy & Specimen Study Benches',
            objectPosition: 'center center',
          },
          {
            src: botanyLab3,
            alt: 'Microscope stations and laboratory water sinks in Botany Lab',
            caption: 'Botany Lab — Practical Observation & Apparatus Setup',
            objectPosition: 'center center',
          },
        ]}
      />

      <LabPhotoGrid
        title="Zoology Laboratory"
        photos={[
          {
            src: zoologyLab1,
            alt: 'Faculty and laboratory staff inside the Zoology Laboratory with dissection trays and microscopy equipment',
            caption: 'Zoology Lab — Dissection Trays, Microscopy & Practical Facility',
            objectPosition: 'center 25%',
          },
        ]}
      />

      <LabPhotoGrid
        title="Physics Laboratory"
        photos={[
          {
            src: physicsLab1,
            alt: 'Battery eliminator, meter, and laboratory stopwatch timer on Physics Lab bench',
            caption: 'Physics Lab — Battery Eliminator & Laboratory Timer',
            objectPosition: 'center center',
          },
          {
            src: physicsLab2,
            alt: 'Analog voltmeter apparatus for electrical practical experiments',
            caption: 'Physics Lab — Analog Voltmeter (0–3 V) Apparatus',
            objectPosition: 'center center',
          },
          {
            src: physicsLab3,
            alt: 'Meter bridge apparatus with battery eliminator and timer on Physics workbench',
            caption: 'Physics Lab — Meter Bridge & Electrical Circuit Setup',
            objectPosition: 'center center',
          },
        ]}
      />

      <LabPhotoGrid
        title="Computer Laboratory"
        imageHeight={520}
        imageFit="contain"
        photos={[
          {
            src: computerLab1,
            alt: 'Faculty and Computer Lab support team at Jamuna Devi Phool Kunwari Balika Mahavidyalaya',
            caption: 'Computer Lab — Faculty & Technical Support',
            objectPosition: 'center center',
          },
          {
            src: computerLab2,
            alt: 'Desktop computer workstation inside the college Computer Laboratory',
            caption: 'Computer Lab — Desktop Workstation & Practical Setup',
            objectPosition: 'center center',
          },
        ]}
      />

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
          src={heroClassroomReal}
          alt="Students attending classroom academic session at Jamuna Devi Phool Kunwari Balika Mahavidyalaya"
          style={{ width: '100%', maxHeight: 340, objectFit: 'cover', borderRadius: 2 }}
        />
        <figcaption style={{ fontSize: '0.82rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Students engaged in classroom academic session — Jamuna Devi Phool Kunwari Balika Mahavidyalaya
        </figcaption>
      </figure>

      {[
        {
          src: classroom1,
          alt: 'Girl students listening attentively during a classroom lecture at Jamuna Devi Phool Kunwari Balika Mahavidyalaya',
          caption: 'Classroom Instruction & Interactive Learning Session',
        },
        {
          src: classroom2,
          alt: 'Students seated at classroom desks engaged in academic coursework',
          caption: 'Spacious & Well-Ventilated Lecture Hall',
        },
        {
          src: classroom3,
          alt: 'Students writing notes and assignments during class session',
          caption: 'Focused Classroom Study & Written Practice',
        },
        {
          src: classroom4,
          alt: 'Students working through classroom assignments in an academic hall',
          caption: 'Guided Academic Session & Classroom Seating',
        },
      ].map((item) => (
        <figure
          key={item.caption}
          style={{
            margin: '0 0 20px 0',
            border: '1px solid #dddddd',
            padding: 6,
            backgroundColor: '#ffffff',
          }}
        >
          <img
            src={item.src}
            alt={item.alt}
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 2 }}
          />
          <figcaption
            style={{ fontSize: '0.82rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}
          >
            {item.caption} &mdash; Jamuna Devi Phool Kunwari Balika Mahavidyalaya
          </figcaption>
        </figure>
      ))}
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
          src={galleryCampusSportsReal}
          alt="Students and faculty gathered at the college courtyard and grounds"
          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 2 }}
        />
        <figcaption style={{ fontSize: '0.82rem', color: '#555555', paddingTop: 6, textAlign: 'center' }}>
          Campus Ground &amp; Student Activities &mdash; Jamuna Devi Phool Kunwari Balika Mahavidyalaya
        </figcaption>
      </figure>

      <h3>Yoga &amp; Physical Wellness Sessions</h3>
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
            src: sportsYoga1,
            alt: 'Students practicing Pranayama and Yoga under instructor guidance at the college campus',
            caption: 'Guided Yoga & Pranayama Session',
          },
          {
            src: sportsYoga2,
            alt: 'Students participating in meditation and Yoga posture practice at the college campus',
            caption: 'Student Yoga & Meditation Practice',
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
                height: 'auto',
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

export default LibraryPage;
