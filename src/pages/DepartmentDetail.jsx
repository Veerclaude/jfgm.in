import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import InnerPageLayout from '../components/InnerPageLayout';
import DepartmentIcon from '../components/DepartmentIcon';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { getDepartmentBySlug, getDepartmentFaculty } from '../data/academicsData';
import './Departments.css';

export default function DepartmentDetail() {
  const { slug } = useParams();
  const department = getDepartmentBySlug(slug);

  useDocumentMeta(department ? department.name : 'Department Not Found');

  if (!department) {
    return (
      <InnerPageLayout
        sectionId="academics"
        pageTitle="Department Not Found"
        breadcrumbs={[
          { label: 'Academics', path: '/academics/courses' },
          { label: 'Departments', path: '/academics/departments' },
          { label: 'Not Found' },
        ]}
      >
        <h2>Requested Department Not Found</h2>
        <p className="inner-lead">
          The requested academic department page does not exist or has not been published in the
          verified department directory.
        </p>
        <Link to="/academics/departments" className="btn btn--primary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Academic Departments</span>
        </Link>
      </InnerPageLayout>
    );
  }

  const facultyMembers = getDepartmentFaculty(department.slug);

  return (
    <InnerPageLayout
      sectionId="academics"
      pageTitle={department.name}
      breadcrumbs={[
        { label: 'Academics', path: '/academics/courses' },
        { label: 'Departments', path: '/academics/departments' },
        { label: department.name },
      ]}
    >
      {/* Department Hero Summary */}
      <div className="dept-detail-hero">
        <div className="dept-detail-hero__icon">
          <DepartmentIcon iconKey={department.iconKey} size={28} />
        </div>
        <div>
          <h2>{department.name}</h2>
          <p className="dept-detail-hero__hindi" lang="hi">
            {department.hindiName}
          </p>
        </div>
      </div>

      {/* Administrative Verification Status */}
      <div className="dept-verification-banner" role="note">
        <Info size={18} aria-hidden="true" />
        <div>
          <strong>Verification Notice:</strong> Faculty entries below come directly from the college
          Faculty Directory. Departmental HOD assignments, exact lab capacities, course seat intake,
          and achievements remain marked for administrative confirmation against CSJMU affiliation
          documents.
        </div>
      </div>

      {/* Quick Metadata Summary Grid */}
      <div className="dept-detail-stats">
        <div className="dept-stat-box">
          <span>Subject</span>
          <strong>{department.subject}</strong>
        </div>
        <div className="dept-stat-box">
          <span>Head of Department</span>
          <strong>Pending Verification</strong>
        </div>
        <div className="dept-stat-box">
          <span>Teaching Faculty</span>
          <strong>{facultyMembers.length} Member{facultyMembers.length === 1 ? '' : 's'} Listed</strong>
        </div>
        <div className="dept-stat-box">
          <span>Department Email</span>
          <strong>General Office: jfgmahavidyalay@gmail.com</strong>
        </div>
      </div>

      {/* 1. About the Department */}
      <h3>About the Department</h3>
      <p>{department.about}</p>

      {/* 2. Vision and Objectives */}
      <h3>Vision and Objectives</h3>
      <div className="dept-detail-two-col">
        <div className="academic-box">
          <h4 style={{ marginTop: 0, color: '#78001d', marginBottom: 8 }}>Department Vision</h4>
          <p style={{ marginBottom: 0 }}>{department.vision}</p>
        </div>

        <div className="academic-box academic-box--gold-top">
          <h4 style={{ marginTop: 0, color: '#78001d', marginBottom: 8 }}>Key Objectives</h4>
          <ul className="dvc-bullet-list" style={{ marginBottom: 0 }}>
            {department.objectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. Faculty Members (Integrated Single Source of Truth) */}
      <h3>Faculty Members</h3>
      <p style={{ fontSize: '0.9rem', color: '#555555' }}>
        <strong>Head of Department (HOD) Status:</strong>{' '}
        <span className="dept-status-pill">{department.hodStatus}</span>
      </p>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>S. No.</th>
              <th>Faculty Name</th>
              <th>Designation</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
            {facultyMembers.map((member, idx) => (
              <tr key={`${member.sno}-${member.name}`}>
                <td>{idx + 1}</td>
                <td>
                  <strong>{member.name}</strong>
                </td>
                <td>{member.designation}</td>
                <td>{member.department}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4. Courses and Subjects */}
      <h3>Courses and Subjects</h3>
      <div className="data-table-wrap">
        <table className="data-table">
          <tbody>
            {department.coursesDetails.map((item) => (
              <tr key={item.label}>
                <th scope="row" style={{ width: '32%' }}>
                  {item.label}
                </th>
                <td>{item.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 5. Laboratory Facilities */}
      <h3>Laboratory Facilities</h3>
      <p>{department.labFacility}</p>
      <p>
        Related infrastructure: <Link to="/facilities/laboratories">College Laboratories Overview</Link>
      </p>

      {/* 6. Academic Activities */}
      <h3>Academic Activities</h3>
      <p>{department.activities}</p>

      {/* 7. Department Achievements */}
      <h3>Department Achievements</h3>
      <div className="dept-verification-banner" role="note" style={{ marginBottom: 18 }}>
        <Info size={18} aria-hidden="true" />
        <div>{department.achievementsStatus}</div>
      </div>

      {/* 8. Photo Gallery */}
      <h3>Photo Gallery</h3>
      <div className="dept-gallery-grid">
        {department.gallery.map((item) => (
          <figure key={item.title} className="dept-gallery-card">
            <img src={item.image} alt={item.title} />
            <figcaption>
              <strong>{item.title}</strong>
              <span>{item.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="dept-detail-actions">
        <Link to="/academics/departments" className="btn btn--primary btn--sm">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>All Academic Departments</span>
        </Link>
        <Link to="/academics/faculty" className="btn btn--outline-maroon btn--sm">
          Full Faculty Directory
        </Link>
        <Link to="/admission/enquiry" className="btn btn--outline-maroon btn--sm">
          Admission Enquiry
        </Link>
      </div>
    </InnerPageLayout>
  );
}
