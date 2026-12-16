import InnerPageLayout from '../components/InnerPageLayout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function VisionMission() {
  useDocumentMeta('Vision & Mission');

  const missionPoints = [
    'Providing accessible, affordable, inclusive, and quality undergraduate education to girl students from Unnao and neighboring rural communities.',
    'Integrating university curriculum instruction with cultural values, discipline, and ethical awareness.',
    'Promoting critical thinking, scientific inquiry, and foundational competence through regular classroom teaching and laboratory practice.',
    'Nurturing confidence, self-reliance, and a strong sense of social and national responsibility among young women.',
    'Maintaining transparent, supportive student guidance for admissions, university examinations, and government scholarship schemes.',
  ];

  const coreValues = [
    'Academic Integrity — Commitment to regular teaching, honest evaluation, and university compliance.',
    'Women Empowerment — Enabling young women to achieve educational independence and confidence.',
    'Discipline & Cultural Respect — Fostering respectful conduct, punctuality, and ethical citizenship.',
    'Inclusive Access — Supporting learners from diverse socio-economic backgrounds across Unnao district.',
  ];

  return (
    <InnerPageLayout
      sectionId="about"
      pageTitle="Vision & Mission"
      breadcrumbs={[
        { label: 'About Us', path: '/about' },
        { label: 'Vision & Mission' },
      ]}
    >
      <h2 style={{ marginTop: 0 }}>Vision</h2>
      <ul className="dvc-bullet-list">
        <li>
          Jamuna Devi Phool Kunwari Balika Mahavidyalaya envisions empowering young women in
          Umesh Nagar, Gram Chak Hanuman, Unnao, and surrounding communities through disciplined
          higher education—disseminating knowledge, building self-reliance, and shaping ethical,
          responsible citizens affiliated to the academic standards of Chhatrapati Shahu Ji Maharaj
          University, Kanpur.
        </li>
      </ul>

      <h3>Mission</h3>
      <ul className="dvc-bullet-list">
        <li>
          The institution is committed to evolving as a dependable centre of learning for girls by:
        </li>
        {missionPoints.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>

      <h3>Core Values</h3>
      <ul className="dvc-bullet-list">
        {coreValues.map((val, idx) => (
          <li key={idx}>{val}</li>
        ))}
      </ul>
    </InnerPageLayout>
  );
}
