/**
 * Central institutional configuration and editable placeholders.
 * IMPORTANT: Unverified institutional specifics (principal name,
 * faculty roster, exact courses/fee figures, and accreditation status)
 * are intentionally marked as clearly identifiable placeholders until verified by college authorities.
 */
export const COLLEGE_INFO = {
  hindiName: 'जमुना देवी फूल कुँवरि बालिका महाविद्यालय',
  englishName: 'Jamuna Devi Phool Kunwari Balika Mahavidyalaya',
  englishUpper: 'JAMUNA DEVI PHOOL KUNWARI BALIKA MAHAVIDYALAYA',
  institutionType: {
    en: "Girls' Degree College",
    hi: 'बालिका महाविद्यालय (स्नातक स्तर)',
  },
  address: {
    en: 'Umesh Nagar, Gram Chak Hanuman, Unnao, Uttar Pradesh – 209869',
    hi: 'उमेश नगर, ग्राम चक हनुमान, उन्नाव, उत्तर प्रदेश – 209869',
  },
  affiliation: {
    universityEnglish: 'Chhatrapati Shahu Ji Maharaj University, Kanpur',
    universityHindi: 'छत्रपति शाहू जी महाराज विश्वविद्यालय, कानपुर',
    verificationNote:
      'Affiliated to Chhatrapati Shahu Ji Maharaj University, Kanpur (verify affiliation order & college code before publishing).',
    collegeCodePlaceholder: '[College Code — Verify with Official CSJMU Affiliation Letter]',
  },
  establishedYear: '2023',
  aisheCode: '[AISHE Code — To Be Updated]',
  ugcStatus: '[UGC 2(f) / 12(B) Recognition Status — To Be Verified & Updated]',
  naacGrade: '[NAAC Accreditation Status / Grade — To Be Verified & Updated]',
  contact: {
    phonePrimary: '6386507660',
    phoneOffice: '6386507660',
    emailOfficial: 'jfgmahavidyalay@gmail.com',
    emailPrincipal: '[Principal Office Email — To Be Updated]',
    officeHours: '[Office Hours — e.g., Monday to Saturday, Working Hours To Be Confirmed]',
    mapQuery: 'Gram Chak Hanuman, Ganjmuradabad, Unnao, Uttar Pradesh 209869',
  },
  principal: {
    name: "[Principal's Name — To Be Updated]",
    designation: 'Principal (कार्यवाहक / प्राचार्य — पद एवं नाम सत्यापन के उपरांत अद्यतन करें)',
    qualification: '[Academic Qualifications — To Be Updated]',
    messageParagraphs: [
      'Higher education plays a decisive role in empowering young women with intellectual confidence, ethical values, and self-reliance. At Jamuna Devi Phool Kunwari Balika Mahavidyalaya, our primary commitment is to provide a safe, disciplined, and supportive academic environment for girl students in Unnao and surrounding rural and semi-urban areas.',
      'Guided by the curriculum framework and academic standards of Chhatrapati Shahu Ji Maharaj University, Kanpur, the institution focuses on classroom regularity, foundational subject competence, character formation, and active participation in co-curricular learning.',
      'I warmly welcome prospective students and parents to engage with our faculty and administration as we work together toward meaningful academic growth and responsible citizenship.',
    ],
  },
  director: {
    name: "[Director's Name — To Be Updated]",
    designation: 'Director',
    qualification: '[Academic / Administrative Credentials — To Be Updated]',
    quote:
      'Sustainable institutional growth rests upon academic integrity, visionary leadership, and an unwavering dedication to empowering students.',
    messageParagraphs: [
      'At Jamuna Devi Phool Kunwari Balika Mahavidyalaya, our institutional vision is rooted in expanding purposeful, quality higher education for young women in Unnao district. We strive to build an academic culture where clarity of purpose, disciplined teaching, and continuous improvement guide every academic initiative.',
      'With rapid changes in higher education, we remain focused on strengthening academic excellence, encouraging scientific and analytical inquiry, and nurturing holistic student empowerment so our graduates grow into confident, ethical, and capable contributors to society.',
      'As the college progresses in partnership with Chhatrapati Shahu Ji Maharaj University, Kanpur norms, we remain committed to steady institutional growth grounded in enduring educational values and student-centered mentoring.',
    ],
  },
  manager: {
    name: "[Manager's Name — To Be Updated]",
    designation: 'Manager',
    qualification: '[Institutional Management Role — To Be Updated]',
    quote:
      'Providing dignified higher education opportunities for daughters of our region is our foremost responsibility and shared commitment.',
    messageParagraphs: [
      'Jamuna Devi Phool Kunwari Balika Mahavidyalaya was established with the heartfelt aim of creating dependable, safe, and accessible degree-level educational opportunities for girls in Umesh Nagar, Gram Chak Hanuman, and neighboring communities of Unnao.',
      'Through thoughtful institutional management, our ongoing priority is holistic college development—steadily strengthening classrooms, library resources, laboratory infrastructure, and academic support systems while ensuring a welcoming campus atmosphere focused on student welfare.',
      'On behalf of the college management, I assure students and parents of our continued dedication to transparent administration, disciplined campus standards, and an enduring commitment to quality education.',
    ],
  },
  socialLinks: [
    { name: 'Facebook', url: null, placeholderLabel: '[Official Facebook Page — Not Configured]' },
    { name: 'X (Twitter)', url: null, placeholderLabel: '[Official X Handle — Not Configured]' },
    { name: 'YouTube', url: null, placeholderLabel: '[Official YouTube Channel — Not Configured]' },
  ],
};

/**
 * Academic programs:
 * Only verified/referenced affiliation context is included; exact approved streams,
 * subject combinations, and seat intake are explicitly marked for administrative verification.
 */
export const ACADEMIC_PROGRAMS = [
  {
    id: 'bsc',
    degree: 'Bachelor of Science (B.Sc.)',
    hindiTitle: 'विज्ञान स्नातक (बी.एससी.)',
    duration: '[Duration per NEP-2020 / CSJMU Norms — Verify]',
    affiliationStatus: 'Listed under CSJMU Kanpur Affiliation (Verify Approved Subjects & Intake)',
    subjectsPlaceholder:
      '[Approved Science Subject Combinations (e.g., Physics, Chemistry, Mathematics / Zoology, Botany) — Verify from CSJMU Affiliation Order]',
    eligibilityPlaceholder: '[10+2 Science Stream Eligibility per CSJMU Norms — To Be Verified]',
  },
  {
    id: 'additional-programs',
    degree: '[Additional Degree Programs — To Be Confirmed]',
    hindiTitle: '[अन्य पाठ्यक्रम — सत्यापन उपरांत अद्यतन]',
    duration: '[As Approved by CSJMU / State Govt.]',
    affiliationStatus: 'Editable Placeholder — Add only officially approved programs (e.g., B.A. / B.Com. if affiliated)',
    subjectsPlaceholder:
      '[Do not publish unverified courses. Add verified courses and seat matrix from the official university recognition letter.]',
    eligibilityPlaceholder: '[To Be Updated per Verified Course Regulations]',
  },
];

export const IMPORTANT_PORTALS = [
  {
    title: 'Chhatrapati Shahu Ji Maharaj University (CSJMU), Kanpur',
    subtitle: 'Affiliating University Official Portal',
    url: 'https://csjmu.ac.in',
  },
  {
    title: 'CSJMU Results & Examination Portal',
    subtitle: 'University Results, Examination Forms & Schemes',
    url: 'https://csjmu.ac.in/results/',
  },
  {
    title: 'University Grants Commission (UGC)',
    subtitle: 'Higher Education Regulatory Body of India',
    url: 'https://www.ugc.gov.in',
  },
  {
    title: 'UP Scholarship & Fee Reimbursement Portal',
    subtitle: 'Government of Uttar Pradesh Student Scholarship',
    url: 'https://scholarship.up.gov.in',
  },
  {
    title: 'National Scholarship Portal (NSP)',
    subtitle: 'Central & State Scholarship Schemes',
    url: 'https://scholarships.gov.in',
  },
  {
    title: 'Department of Higher Education, Govt. of UP',
    subtitle: 'Uttar Pradesh Higher Education Directorate',
    url: 'https://uphed.gov.in',
  },
  {
    title: 'SWAYAM / National Digital Library of India',
    subtitle: 'Free Online Academic Courses & E-Resources',
    url: 'https://swayam.gov.in',
  },
];

export const FACILITIES_OVERVIEW = [
  {
    id: 'library',
    title: 'Central Library & Reading Room',
    hindiTitle: 'केंद्रीय पुस्तकालय एवं वाचनालय',
    path: '/facilities/library',
    summary:
      'Dedicated academic reference section, textbooks aligned to CSJMU syllabus, quiet reading tables, and periodicals support. [Exact book & journal count to be verified]',
  },
  {
    id: 'laboratories',
    title: 'Science Laboratories',
    hindiTitle: 'विज्ञान प्रयोगशालाएं',
    path: '/facilities/laboratories',
    summary:
      'Equipped practical laboratory spaces designed for undergraduate curriculum experiments under faculty supervision. [Specific lab inventory & capacities to be updated]',
  },
  {
    id: 'classrooms',
    title: 'Ventilated Classrooms & Lecture Halls',
    hindiTitle: 'सुव्यवस्थित कक्षाएं एवं व्याख्यान कक्ष',
    path: '/facilities/classrooms',
    summary:
      'Spacious, well-lit classrooms suited for focused lecture delivery, tutorials, and student seminars. [Classroom count & audio-visual specs to be updated]',
  },
  {
    id: 'sports',
    title: 'Sports & Co-Curricular Grounds',
    hindiTitle: 'खेलकूद एवं सह-पाठ्यक्रम गतिविधियां',
    path: '/facilities/sports',
    summary:
      'Encouraging physical fitness, indoor games, and outdoor recreational activities for holistic development of girl students. [Sports inventory to be verified]',
  },
];
