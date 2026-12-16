import heroCampus1 from '../assets/hero-campus-1.svg';
import heroCampus3 from '../assets/hero-campus-3.svg';
import galleryEvent from '../assets/gallery-event.svg';

/**
 * Single source of truth for Teaching Faculty, Academic Support, and Administration entries
 * visible in the Faculty Directory, integrated directly with Academic Departments.
 *
 * NOTE: Management & Administration officers (Manager, Director, Principal) are kept
 * separate from academic department headships per institutional governance rules.
 */
export const FACULTY_DIRECTORY = [
  {
    sno: 1,
    name: 'Mr. Neeraj Kumar Tripathi',
    designation: 'Manager',
    department: 'Management',
    category: 'Management',
    departmentSlug: null,
    isAcademicFaculty: false,
  },
  {
    sno: 2,
    name: 'Mr. Umashankar',
    designation: 'Director',
    department: 'Administration',
    category: 'Administration',
    departmentSlug: null,
    isAcademicFaculty: false,
  },
  {
    sno: 3,
    name: 'Dr. Alok Kumar',
    designation: 'Principal',
    department: 'Administration',
    category: 'Administration',
    departmentSlug: null,
    isAcademicFaculty: false,
  },
  {
    sno: 4,
    name: 'Dr. Alok Kumar',
    designation: 'Assistant Professor',
    department: 'Department of Chemistry',
    category: 'Science',
    departmentSlug: 'chemistry',
    isAcademicFaculty: true,
  },
  {
    sno: 5,
    name: 'Mr. Mo. Mohsin',
    designation: 'Assistant Professor',
    department: 'Department of Chemistry',
    category: 'Science',
    departmentSlug: 'chemistry',
    isAcademicFaculty: true,
  },
  {
    sno: 6,
    name: 'Dr. Sohit Kumar',
    designation: 'Assistant Professor',
    department: 'Department of Physics',
    category: 'Science',
    departmentSlug: 'physics',
    isAcademicFaculty: true,
  },
  {
    sno: 7,
    name: 'Dr. Vivek Kumar Yadav',
    designation: 'Assistant Professor',
    department: 'Department of Botany',
    category: 'Science',
    departmentSlug: 'botany',
    isAcademicFaculty: true,
  },
  {
    sno: 8,
    name: 'Mr. Mukesh Kumar',
    designation: 'Assistant Professor',
    department: 'Department of Mathematics',
    category: 'Science',
    departmentSlug: 'mathematics',
    isAcademicFaculty: true,
  },
  {
    sno: 9,
    name: 'Miss Pinki Rani',
    designation: 'Assistant Professor',
    department: 'Department of Zoology',
    category: 'Science',
    departmentSlug: 'zoology',
    isAcademicFaculty: true,
  },
  {
    sno: 10,
    name: 'Mr. Jitendra Kumar',
    designation: 'Mentor',
    department: 'Lab Assistant',
    category: 'Laboratory Support',
    departmentSlug: null,
    isAcademicFaculty: false,
  },
];

/**
 * Academic Departments derived strictly from verified subject entries in Faculty Directory.
 * Unverified operational details (HOD assignments, exact labs, achievements, department email,
 * and approved course seat intake) display transparent administrative verification statuses
 * rather than invented facts.
 */
export const ACADEMIC_DEPARTMENTS = [
  {
    slug: 'chemistry',
    name: 'Department of Chemistry',
    hindiName: 'रसायन विज्ञान विभाग',
    subject: 'Chemistry',
    iconKey: 'chemistry',
    overview:
      'Supports undergraduate instruction and practical laboratory learning in chemical sciences under the curriculum framework of Chhatrapati Shahu Ji Maharaj University, Kanpur.',
    about:
      'The Department of Chemistry focuses on building clear conceptual foundations in core chemical principles alongside supervised practical experimentation for undergraduate students. Exact sanctioned subject combinations, laboratory capacity, and formal departmental records are subject to verification against official university affiliation documents.',
    vision:
      'To foster disciplined scientific thinking, safe laboratory practice, and conceptual clarity in chemistry among undergraduate girl students.',
    objectives: [
      'Deliver regular undergraduate classroom instruction aligned with CSJMU Kanpur syllabus.',
      'Guide students through foundational qualitative and quantitative practical experiments.',
      'Encourage analytical accuracy, laboratory safety awareness, and consistent academic assessment.',
    ],
    hodStatus: 'Administrative Verification Pending (No HOD officially notified in public records)',
    coursesOffered:
      'Bachelor of Science (B.Sc.) — Subject combination & sanctioned intake pending verification against official CSJMU affiliation records.',
    coursesDetails: [
      {
        label: 'Programme Association',
        value: 'Undergraduate Science (B.Sc.) under CSJMU Kanpur framework (verify exact subject groups with College Office)',
      },
      {
        label: 'Curriculum Standard',
        value: 'As prescribed by Chhatrapati Shahu Ji Maharaj University, Kanpur (NEP-2020 / University Norms — Verify)',
      },
    ],
    labFacility:
      'Science Practical Laboratory Support (Detailed chemistry apparatus inventory, titration benches, and safety records pending office verification).',
    activities:
      'Regular classroom tutorials and curriculum-based practical sessions (Departmental workshops, seminars, and event calendar pending official publication).',
    achievementsStatus:
      'Pending Official Verification — Departmental milestones and student achievements will be published after administrative confirmation.',
    emailStatus: 'Dedicated department email not published (General College Office: jfgmahavidyalay@gmail.com)',
    gallery: [
      {
        title: 'Chemistry Practical Space (Representative Illustration)',
        caption: 'Pending official department photograph — replace with verified Chemistry Lab photo.',
        image: heroCampus3,
      },
      {
        title: 'Academic Block (Representative Illustration)',
        caption: 'Pending official classroom photograph — replace with verified campus photo.',
        image: heroCampus1,
      },
    ],
  },
  {
    slug: 'physics',
    name: 'Department of Physics',
    hindiName: 'भौतिक विज्ञान विभाग',
    subject: 'Physics',
    iconKey: 'physics',
    overview:
      'Provides undergraduate teaching in foundational physical principles, mechanics, optics, and experimental observation aligned with CSJMU Kanpur norms.',
    about:
      'The Department of Physics guides students through theoretical problem-solving and practical measurement skills required at the undergraduate degree level. Official department approval letters, lab apparatus counts, and HOD designation await administrative confirmation.',
    vision:
      'To cultivate quantitative reasoning, experimental curiosity, and scientific discipline in the physical sciences.',
    objectives: [
      'Teach foundational undergraduate physics topics with clarity and mathematical rigor.',
      'Develop systematic measurement, observation, and data-recording habits during practicals.',
      'Support internal evaluation and university examination readiness as per CSJMU guidelines.',
    ],
    hodStatus: 'Administrative Verification Pending (No HOD officially notified in public records)',
    coursesOffered:
      'Bachelor of Science (B.Sc.) — Subject combination & sanctioned intake pending verification against official CSJMU affiliation records.',
    coursesDetails: [
      {
        label: 'Programme Association',
        value: 'Undergraduate Science (B.Sc.) under CSJMU Kanpur framework (verify exact subject groups with College Office)',
      },
      {
        label: 'Curriculum Standard',
        value: 'As prescribed by Chhatrapati Shahu Ji Maharaj University, Kanpur',
      },
    ],
    labFacility:
      'Physics Practical Support (Dedicated optical/electrical apparatus list and batch capacity pending administrative verification).',
    activities:
      'Classroom problem-solving sessions and curriculum practical work (Seminars and science day records pending official update).',
    achievementsStatus:
      'Pending Official Verification — Verified department achievements and student outcomes will be added upon office approval.',
    emailStatus: 'Dedicated department email not published (General College Office: jfgmahavidyalay@gmail.com)',
    gallery: [
      {
        title: 'Physics & Science Laboratory (Representative Illustration)',
        caption: 'Pending official department photograph — replace with verified Physics Lab photo.',
        image: heroCampus3,
      },
      {
        title: 'Academic Seminar Hall (Representative Illustration)',
        caption: 'Pending official activity photograph — replace with verified department photo.',
        image: galleryEvent,
      },
    ],
  },
  {
    slug: 'botany',
    name: 'Department of Botany',
    hindiName: 'वनस्पति विज्ञान विभाग',
    subject: 'Botany',
    iconKey: 'botany',
    overview:
      'Focuses on undergraduate study of plant sciences, morphology, taxonomy, and biological observation under the university syllabus framework.',
    about:
      'The Department of Botany introduces undergraduate students to plant diversity, cellular biology, and practical microscopy/specimen study. Exact laboratory collections, herbarium details, and HOD notifications are awaiting formal verification.',
    vision:
      'To promote scientific appreciation of plant biology, environmental stewardship, and disciplined biological inquiry.',
    objectives: [
      'Deliver structured lectures covering undergraduate botany papers prescribed by CSJMU Kanpur.',
      'Train students in accurate specimen observation, slide preparation, and practical recordkeeping.',
      'Encourage awareness of local flora and environmental conservation.',
    ],
    hodStatus: 'Administrative Verification Pending (No HOD officially notified in public records)',
    coursesOffered:
      'Bachelor of Science (B.Sc.) — Subject combination & sanctioned intake pending verification against official CSJMU affiliation records.',
    coursesDetails: [
      {
        label: 'Programme Association',
        value: 'Undergraduate Science (B.Sc.) under CSJMU Kanpur framework (verify exact subject groups with College Office)',
      },
      {
        label: 'Curriculum Standard',
        value: 'As prescribed by Chhatrapati Shahu Ji Maharaj University, Kanpur',
      },
    ],
    labFacility:
      'Botany Practical Support (Microscopy equipment, specimen collection, and lab capacity pending administrative verification).',
    activities:
      'Syllabus-aligned practical sessions and classroom evaluations (Field study and seminar schedule pending official confirmation).',
    achievementsStatus:
      'Pending Official Verification — Verified departmental achievements will be published once confirmed by college administration.',
    emailStatus: 'Dedicated department email not published (General College Office: jfgmahavidyalay@gmail.com)',
    gallery: [
      {
        title: 'Biology / Botany Practical Space (Representative Illustration)',
        caption: 'Pending official department photograph — replace with verified Botany Lab photo.',
        image: heroCampus3,
      },
      {
        title: 'Campus Grounds (Representative Illustration)',
        caption: 'Pending official campus photograph — replace with verified photo.',
        image: heroCampus1,
      },
    ],
  },
  {
    slug: 'mathematics',
    name: 'Department of Mathematics',
    hindiName: 'गणित विभाग',
    subject: 'Mathematics',
    iconKey: 'mathematics',
    overview:
      'Supports undergraduate instruction in pure and applied mathematics, logical reasoning, and analytical problem-solving aligned with university standards.',
    about:
      'The Department of Mathematics provides structured classroom lectures and problem-solving guidance across undergraduate mathematics courses. Official course combinations, computing/tutorial resources, and HOD assignment are pending administrative verification.',
    vision:
      'To strengthen analytical precision, logical reasoning, and quantitative confidence among undergraduate learners.',
    objectives: [
      'Build strong foundational mastery across calculus, algebra, and differential analysis per CSJMU syllabus.',
      'Encourage structured problem-solving practice through regular tutorials and internal assessments.',
      'Prepare students for higher academic pursuits and competitive quantitative examinations.',
    ],
    hodStatus: 'Administrative Verification Pending (No HOD officially notified in public records)',
    coursesOffered:
      'Bachelor of Science (B.Sc.) — Subject combination & sanctioned intake pending verification against official CSJMU affiliation records.',
    coursesDetails: [
      {
        label: 'Programme Association',
        value: 'Undergraduate Science (B.Sc.) under CSJMU Kanpur framework (verify exact subject groups with College Office)',
      },
      {
        label: 'Curriculum Standard',
        value: 'As prescribed by Chhatrapati Shahu Ji Maharaj University, Kanpur',
      },
    ],
    labFacility:
      'Tutorial & Computational Support (Practical / computing laboratory specifications pending administrative verification, where applicable).',
    activities:
      'Regular problem-solving classes and internal test reviews (Mathematics quizzes and workshop dates pending official publication).',
    achievementsStatus:
      'Pending Official Verification — Verified departmental achievements and student distinctions will be added upon confirmation.',
    emailStatus: 'Dedicated department email not published (General College Office: jfgmahavidyalay@gmail.com)',
    gallery: [
      {
        title: 'Academic Building (Representative Illustration)',
        caption: 'Pending official department photograph — replace with verified classroom photo.',
        image: heroCampus1,
      },
      {
        title: 'Academic Seminar Stage (Representative Illustration)',
        caption: 'Pending official event photograph — replace with verified photo.',
        image: galleryEvent,
      },
    ],
  },
  {
    slug: 'zoology',
    name: 'Department of Zoology',
    hindiName: 'प्राणि विज्ञान विभाग',
    subject: 'Zoology',
    iconKey: 'zoology',
    overview:
      'Provides undergraduate study in animal biology, physiology, cellular organization, and practical microscopy aligned with CSJMU Kanpur curricula.',
    about:
      'The Department of Zoology focuses on structured biological instruction and practical lab observation for undergraduate science students. Exact laboratory specifications, specimen/model inventories, and formal HOD status await verification against official institutional records.',
    vision:
      'To foster clear understanding of biological sciences, scientific ethics, and structured laboratory observation.',
    objectives: [
      'Deliver comprehensive undergraduate instruction aligned with CSJMU Kanpur zoology curriculum.',
      'Guide practical observation, microscopic study, and structured biological documentation.',
      'Support regular internal evaluations and academic mentoring for students.',
    ],
    hodStatus: 'Administrative Verification Pending (No HOD officially notified in public records)',
    coursesOffered:
      'Bachelor of Science (B.Sc.) — Subject combination & sanctioned intake pending verification against official CSJMU affiliation records.',
    coursesDetails: [
      {
        label: 'Programme Association',
        value: 'Undergraduate Science (B.Sc.) under CSJMU Kanpur framework (verify exact subject groups with College Office)',
      },
      {
        label: 'Curriculum Standard',
        value: 'As prescribed by Chhatrapati Shahu Ji Maharaj University, Kanpur',
      },
    ],
    labFacility:
      'Zoology Practical Support (Laboratory specimens, microscopy stations, and equipment inventory pending administrative verification).',
    activities:
      'Classroom instruction and syllabus-aligned practical batches (Departmental seminars and student activities pending official update).',
    achievementsStatus:
      'Pending Official Verification — Verified department achievements will be published after administrative review.',
    emailStatus: 'Dedicated department email not published (General College Office: jfgmahavidyalay@gmail.com)',
    gallery: [
      {
        title: 'Zoology & Science Laboratory (Representative Illustration)',
        caption: 'Pending official department photograph — replace with verified Zoology Lab photo.',
        image: heroCampus3,
      },
      {
        title: 'Campus Academic Hall (Representative Illustration)',
        caption: 'Pending official department photograph — replace with verified photo.',
        image: galleryEvent,
      },
    ],
  },
];

export function getDepartmentBySlug(slug) {
  return ACADEMIC_DEPARTMENTS.find((dept) => dept.slug === slug) || null;
}

export function getDepartmentFaculty(slug) {
  return FACULTY_DIRECTORY.filter(
    (member) => member.isAcademicFaculty && member.departmentSlug === slug
  );
}

export function getAllAcademicFacultyNames() {
  return Array.from(
    new Set(
      FACULTY_DIRECTORY.filter((member) => member.isAcademicFaculty).map(
        (member) => member.name
      )
    )
  );
}
