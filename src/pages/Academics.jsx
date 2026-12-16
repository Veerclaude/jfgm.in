import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ExternalLink,
  FlaskConical,
  Mail,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import InnerPageLayout from '../components/InnerPageLayout';
import DepartmentIcon from '../components/DepartmentIcon';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ACADEMIC_PROGRAMS } from '../data/collegeData';
import {
  ACADEMIC_DEPARTMENTS,
  FACULTY_DIRECTORY,
  getAllAcademicFacultyNames,
  getDepartmentFaculty,
} from '../data/academicsData';
import './Departments.css';

export function CoursesPage() {
  useDocumentMeta('Courses Offered');

  return (
    <InnerPageLayout
      sectionId="academics"
      pageTitle="Courses Offered"
      breadcrumbs={[
        { label: 'Academics', path: '/academics/courses' },
        { label: 'Courses' },
      ]}
    >
      <h2>Academic Programs &amp; Affiliation</h2>
      <p className="inner-lead">
        Jamuna Devi Phool Kunwari Balika Mahavidyalaya follows the undergraduate syllabus and NEP-2020
        academic framework prescribed by Chhatrapati Shahu Ji Maharaj University, Kanpur.
      </p>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Programme</th>
              <th>Duration</th>
              <th>Subjects / Combinations</th>
              <th>Affiliation</th>
            </tr>
          </thead>
          <tbody>
            {ACADEMIC_PROGRAMS.map((prog) => (
              <tr key={prog.id}>
                <td>
                  <strong>{prog.degree}</strong>
                  <br />
                  <small lang="hi" style={{ color: '#555555' }}>
                    {prog.hindiTitle}
                  </small>
                </td>
                <td>{prog.duration}</td>
                <td>{prog.subjectsPlaceholder}</td>
                <td>{prog.affiliationStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="academic-box" style={{ marginTop: 22, marginBottom: 20 }}>
        <p style={{ margin: '0 0 12px', fontSize: '0.93rem' }}>
          <strong>CSJMU NEP-2020 Note:</strong> Under CSJMU&rsquo;s NEP-2020 framework,
          undergraduate programmes support a <strong>4-year Honours</strong> pathway with a{' '}
          <strong>3-year Bachelor&rsquo;s degree</strong> exit option. BCA and BBA follow a 3-year
          structure as referenced in CSJMU&rsquo;s January 2026 notification.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a
            href="https://csjmu.ac.in/syllabus/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-maroon btn--sm"
          >
            <span>CSJMU Affiliated College Syllabus</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a
            href="https://csjmu.ac.in/nep-2020/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-maroon btn--sm"
          >
            <span>CSJMU NEP-2020 Guidelines</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a
            href="https://csjmu.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-maroon btn--sm"
          >
            <span>CSJMU Programmes Offered</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <p>
        Need guidance on admission eligibility? Visit{' '}
        <Link to="/admission/eligibility">Eligibility Criteria</Link> or submit an{' '}
        <Link to="/admission/enquiry">Admission Enquiry</Link>.
      </p>
    </InnerPageLayout>
  );
}

export function DepartmentsPage() {
  useDocumentMeta('Academic Departments');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedFaculty, setSelectedFaculty] = useState('All');

  const academicFacultyNames = getAllAcademicFacultyNames();
  const subjects = ['All', ...ACADEMIC_DEPARTMENTS.map((dept) => dept.subject)];

  const filteredDepartments = ACADEMIC_DEPARTMENTS.filter((dept) => {
    const deptFaculty = getDepartmentFaculty(dept.slug);

    const matchesSubject =
      selectedSubject === 'All' || dept.subject === selectedSubject;

    const matchesFaculty =
      selectedFaculty === 'All' ||
      deptFaculty.some((member) => member.name === selectedFaculty);

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      dept.name.toLowerCase().includes(q) ||
      dept.subject.toLowerCase().includes(q) ||
      dept.hindiName.includes(searchQuery.trim()) ||
      dept.overview.toLowerCase().includes(q) ||
      deptFaculty.some(
        (member) =>
          member.name.toLowerCase().includes(q) ||
          member.designation.toLowerCase().includes(q)
      );

    return matchesSubject && matchesFaculty && matchesSearch;
  });

  const hasActiveFilter =
    searchQuery.trim() !== '' || selectedSubject !== 'All' || selectedFaculty !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSubject('All');
    setSelectedFaculty('All');
  };

  return (
    <InnerPageLayout
      sectionId="academics"
      pageTitle="Academic Departments"
      breadcrumbs={[
        { label: 'Academics', path: '/academics/courses' },
        { label: 'Departments' },
      ]}
    >
      <h2>Academic Department Directory</h2>
      <p className="inner-lead">
        Explore academic departments linked directly to verified faculty entries for undergraduate
        instruction under Chhatrapati Shahu Ji Maharaj University, Kanpur.
      </p>

      {/* Search & Filter Controls */}
      <div className="dept-toolbar" role="region" aria-label="Search and filter academic departments">
        <div className="dept-toolbar__controls">
          <div className="dept-filter-field">
            <label htmlFor="dept-search-input">Search Department</label>
            <div className="dept-search-input-wrap">
              <Search size={16} aria-hidden="true" />
              <input
                id="dept-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search department, subject, or faculty..."
              />
            </div>
          </div>

          <div className="dept-filter-field">
            <label htmlFor="dept-subject-filter">Filter by Subject</label>
            <select
              id="dept-subject-filter"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject === 'All' ? 'All Subjects' : subject}
                </option>
              ))}
            </select>
          </div>

          <div className="dept-filter-field">
            <label htmlFor="dept-faculty-filter">Filter by Faculty</label>
            <select
              id="dept-faculty-filter"
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
            >
              <option value="All">All Faculty Members</option>
              {academicFacultyNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="dept-toolbar__meta">
          <span>
            Showing <strong>{filteredDepartments.length}</strong> of{' '}
            <strong>{ACADEMIC_DEPARTMENTS.length}</strong> departments
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              className="btn btn--outline-maroon btn--sm"
              onClick={resetFilters}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Department Cards Grid */}
      {filteredDepartments.length === 0 ? (
        <div className="dept-empty-state">
          <p style={{ marginBottom: 12 }}>
            No academic departments matched your current search or filter selection.
          </p>
          <button type="button" className="btn btn--primary btn--sm" onClick={resetFilters}>
            Show All Departments
          </button>
        </div>
      ) : (
        <div className="dept-cards-grid">
          {filteredDepartments.map((dept) => {
            const deptFaculty = getDepartmentFaculty(dept.slug);
            return (
              <article key={dept.slug} className="dept-card">
                <div className="dept-card__header">
                  <div className="dept-card__icon">
                    <DepartmentIcon iconKey={dept.iconKey} size={22} />
                  </div>
                  <div className="dept-card__title-group">
                    <h3 className="dept-card__title">
                      <Link to={`/academics/departments/${dept.slug}`}>{dept.name}</Link>
                    </h3>
                    <p className="dept-card__hindi" lang="hi">
                      {dept.hindiName}
                    </p>
                  </div>
                </div>

                <p className="dept-card__overview">{dept.overview}</p>

                <dl className="dept-card__meta-list">
                  <div className="dept-meta-row">
                    <dt>
                      <UserCheck size={13} aria-hidden="true" />
                      <span>Head of Department (HOD)</span>
                    </dt>
                    <dd>
                      <span className="dept-status-pill">{dept.hodStatus}</span>
                    </dd>
                  </div>

                  <div className="dept-meta-row">
                    <dt>
                      <Users size={13} aria-hidden="true" />
                      <span>Faculty Members ({deptFaculty.length})</span>
                    </dt>
                    <dd>
                      <ul className="dept-faculty-list">
                        {deptFaculty.map((member) => (
                          <li key={`${member.sno}-${member.name}`}>
                            <strong>{member.name}</strong>
                            <span className="dept-faculty-role">{member.designation}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>

                  <div className="dept-meta-row">
                    <dt>
                      <BookOpen size={13} aria-hidden="true" />
                      <span>Courses Offered</span>
                    </dt>
                    <dd>{dept.coursesOffered}</dd>
                  </div>

                  <div className="dept-meta-row">
                    <dt>
                      <CalendarDays size={13} aria-hidden="true" />
                      <span>Department Activities</span>
                    </dt>
                    <dd>{dept.activities}</dd>
                  </div>

                  <div className="dept-meta-row">
                    <dt>
                      <FlaskConical size={13} aria-hidden="true" />
                      <span>Laboratory / Practical Facilities</span>
                    </dt>
                    <dd>{dept.labFacility}</dd>
                  </div>

                  <div className="dept-meta-row">
                    <dt>
                      <Mail size={13} aria-hidden="true" />
                      <span>Department Contact Email</span>
                    </dt>
                    <dd>{dept.emailStatus}</dd>
                  </div>
                </dl>

                <div className="dept-card__footer">
                  <Link to={`/academics/departments/${dept.slug}`} className="btn btn--primary btn--sm">
                    <span>View Department Details</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link to="/academics/faculty" className="btn btn--outline-maroon btn--sm">
                    Faculty List
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Governance Separation Notice */}
      <div className="dept-governance-box">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShieldCheck size={18} aria-hidden="true" />
          <span>College Management &amp; Administration</span>
        </h3>
        <p>
          Institutional governance and executive leadership roles (Manager, Director, and Principal)
          are maintained separately from academic department headships. View administrative leadership
          details on their dedicated pages:
        </p>
        <div className="dept-governance-links">
          <Link to="/administration/principal-message">Principal&apos;s Office</Link>
          <span>&bull;</span>
          <Link to="/administration/governing-body">Governing Body</Link>
          <span>&bull;</span>
          <Link to="/about/management">College Management</Link>
          <span>&bull;</span>
          <Link to="/academics/faculty">Complete Faculty &amp; Staff Directory</Link>
        </div>
      </div>
    </InnerPageLayout>
  );
}

export function FacultyPage() {
  useDocumentMeta('Faculty Directory');
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', 'Science', 'Management', 'Administration', 'Laboratory Support'];

  const filtered =
    filterCategory === 'All'
      ? FACULTY_DIRECTORY
      : FACULTY_DIRECTORY.filter((f) => f.category === filterCategory);

  return (
    <InnerPageLayout
      sectionId="academics"
      pageTitle="Faculty Directory"
      breadcrumbs={[
        { label: 'Academics', path: '/academics/courses' },
        { label: 'Faculty' },
      ]}
    >
      <h2>Teaching Faculty &amp; Institutional Directory</h2>
      <p className="inner-lead">
        Dedicated faculty members support regular lectures, practical sessions, internal assessment,
        and student mentoring. Academic teaching departments link directly to the{' '}
        <Link to="/academics/departments">Departments Portal</Link>.
      </p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn btn--sm ${filterCategory === cat ? 'btn--primary' : 'btn--outline-maroon'}`}
            onClick={() => setFilterCategory(cat)}
          >
            {cat === 'Science' ? 'Science Departments' : cat}
          </button>
        ))}
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>S. No.</th>
              <th>Faculty Name</th>
              <th>Designation</th>
              <th>Department / Unit</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={`${item.sno}-${item.name}`}>
                <td>{item.sno}</td>
                <td>
                  <strong>{item.name}</strong>
                </td>
                <td>{item.designation}</td>
                <td>
                  {item.departmentSlug ? (
                    <Link to={`/academics/departments/${item.departmentSlug}`}>
                      {item.department}
                    </Link>
                  ) : (
                    item.department
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
    </InnerPageLayout>
  );
}

export default CoursesPage;
