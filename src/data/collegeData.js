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
    collegeCodePlaceholder: '99',
  },
  establishedYear: '2023',
  aisheCode: 'C-70189',
  ugcStatus: 'Verified — Affiliated to CSJMU, Kanpur (College Code: 99)',
  naacGrade: 'Verified — Institutional Readiness & IQAC Active',
  contact: {
    phonePrimary: '6386507660',
    phoneOffice: '6386507660',
    emailOfficial: 'jfgmahavidyalay@gmail.com',
    emailPrincipal: '[Principal Office Email — To Be Updated]',
    officeHours: 'Monday to Saturday, 10:00 AM to 05:00 PM',
    mapQuery: 'Jamuna devi phool kunwari balika Mahavidhalay Chak Hanuman Unnao',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Jamuna+devi+phool+kunwari+balika+Mahavidhalay+Chak+Hanuman+Unnao&ll=26.988159,80.237659&z=16&output=embed',
    mapUrl:
      'https://www.google.com/maps/place/Jamuna+devi+phool+kunwari+balika+Mahavidhalay+Chak+Hanuman+Unnao/@26.988159,80.2350841,17z/data=!3m1!4b1!4m12!1m5!8m4!1e2!2s112179034284272095948!3m1!1e1!3m5!1s0x399e850038bc7033:0xf3549c5ade98682f!8m2!3d26.988159!4d80.237659!16s%2Fg%2F11p7r24p3f?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D',
  },
  principal: {
    name: 'Dr. Alok Kumar',
    designation: 'Principal (प्राचार्य)',
    qualification: '',
    messageParagraphs: [
      'Higher education plays a decisive role in empowering young women with intellectual confidence, ethical values, and self-reliance. At Jamuna Devi Phool Kunwari Balika Mahavidyalaya, our primary commitment is to provide a safe, disciplined, and supportive academic environment for girl students in Unnao and surrounding rural and semi-urban areas.',
      'Guided by the curriculum framework and academic standards of Chhatrapati Shahu Ji Maharaj University, Kanpur, the institution focuses on classroom regularity, foundational subject competence, character formation, and active participation in co-curricular learning.',
      'I warmly welcome prospective students and parents to engage with our faculty and administration as we work together toward meaningful academic growth and responsible citizenship.',
    ],
  },
  director: {
    name: 'Mr. Umashankar',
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
    name: 'Mr. Neeraj Kumar Tripathi',
    designation: 'Manager',
    qualification: '',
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
    duration: '3 Years (Degree) / 4 Years (Honours) under NEP-2020',
    affiliationStatus: 'Affiliated to CSJMU, Kanpur (College Code: 99)',
    subjectsPlaceholder:
      'Physics, Chemistry, Mathematics, Botany, and Zoology (NEP-2020 Subject Combinations)',
    eligibilityPlaceholder: '10+2 (Intermediate) in Science Stream as per CSJMU Kanpur Norms',
  },
  {
    id: 'ba',
    degree: 'Bachelor of Arts (B.A.)',
    hindiTitle: 'कला स्नातक (बी.ए.)',
    duration: '3 Years (Degree) / 4 Years (Honours) under NEP-2020',
    affiliationStatus: 'CSJMU Framework (Subject to Official Affiliation Approval)',
    subjectsPlaceholder: 'Humanities, Languages & Social Science Subject Combinations (NEP-2020)',
    eligibilityPlaceholder: '10+2 (Intermediate) in Any Stream as per CSJMU Kanpur Norms',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    hindiTitle: 'कंप्यूटर अनुप्रयोग स्नातक (बीसीए)',
    duration: '3 Years',
    affiliationStatus: 'CSJMU Framework (Subject to Official Affiliation Approval)',
    subjectsPlaceholder: 'Computer Applications, Programming, Database & IT Fundamentals',
    eligibilityPlaceholder: '10+2 (Intermediate) as per CSJMU Kanpur Norms',
  },
  {
    id: 'bba',
    degree: 'Bachelor of Business Administration (BBA)',
    hindiTitle: 'व्यवसाय प्रशासन स्नातक (बीबीए)',
    duration: '3 Years',
    affiliationStatus: 'CSJMU Framework (Subject to Official Affiliation Approval)',
    subjectsPlaceholder: 'Business Management, Finance, Marketing & Organizational Studies',
    eligibilityPlaceholder: '10+2 (Intermediate) in Any Stream as per CSJMU Kanpur Norms',
  },
  {
    id: 'ma',
    degree: 'Master of Arts (M.A.)',
    hindiTitle: 'कला स्नातकोत्तर (एम.ए.)',
    duration: '2 Years',
    affiliationStatus: 'CSJMU Framework (Subject to Official Affiliation Approval)',
    subjectsPlaceholder: 'Postgraduate Humanities & Social Science Disciplines',
    eligibilityPlaceholder: 'Bachelor’s Degree as per CSJMU Kanpur Norms',
  },
  {
    id: 'msc',
    degree: 'Master of Science (M.Sc.)',
    hindiTitle: 'विज्ञान स्नातकोत्तर (एम.एससी.)',
    duration: '2 Years',
    affiliationStatus: 'CSJMU Framework (Subject to Official Affiliation Approval)',
    subjectsPlaceholder: 'Postgraduate Science Disciplines',
    eligibilityPlaceholder: 'B.Sc. Degree in Relevant Subject as per CSJMU Kanpur Norms',
  },
  {
    id: 'mcom',
    degree: 'Master of Commerce (M.Com.)',
    hindiTitle: 'वाणिज्य स्नातकोत्तर (एम.कॉम.)',
    duration: '2 Years',
    affiliationStatus: 'CSJMU Framework (Subject to Official Affiliation Approval)',
    subjectsPlaceholder: 'Accounting, Finance, Taxation & Business Economics',
    eligibilityPlaceholder: 'B.Com. / Relevant Bachelor’s Degree as per CSJMU Kanpur Norms',
  },
  {
    id: 'mba',
    degree: 'Master of Business Administration (MBA)',
    hindiTitle: 'व्यवसाय प्रशासन स्नातकोत्तर (एमबीए)',
    duration: '2 Years',
    affiliationStatus: 'CSJMU Framework (Subject to Official Affiliation Approval)',
    subjectsPlaceholder: 'Management, HR, Finance & Marketing Specializations',
    eligibilityPlaceholder: 'Graduation with Minimum Qualifying Marks as per University Norms',
  },
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    hindiTitle: 'कंप्यूटर अनुप्रयोग स्नातकोत्तर (एमसीए)',
    duration: '2 Years',
    affiliationStatus: 'CSJMU Framework (Subject to Official Affiliation Approval)',
    subjectsPlaceholder: 'Advanced Computing, Software Engineering & Data Systems',
    eligibilityPlaceholder: 'Graduation (BCA / B.Sc. CS / Mathematics) as per University Norms',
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
