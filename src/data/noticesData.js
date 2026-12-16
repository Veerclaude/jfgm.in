/**
 * Editable Notices & Circulars Registry.
 * Each notice links to a valid, downloadable editable PDF template stored under /public/notices/.
 * Replace both the metadata and PDF files with official signed college circulars before launch.
 */
export const NOTICES = [
  {
    id: 'notice-adm-01',
    title: 'Admission Enquiry & Registration Guidelines [Editable Notice Placeholder]',
    category: 'Admissions',
    date: '[Date — To Be Updated]',
    refNo: '[Ref: JDPBM/ADM/01 — Placeholder]',
    summary:
      'Prospective girl students seeking admission under CSJMU Kanpur guidelines are advised to verify official dates, eligibility, and required documents at the College Office.',
    pdfUrl: '/notices/admission-notice-template.pdf',
    isNew: true,
  },
  {
    id: 'notice-exam-01',
    title: 'University Examination Form & Timetable Circular [Editable Notice Placeholder]',
    category: 'Examinations',
    date: '[Date — To Be Updated]',
    refNo: '[Ref: JDPBM/EXAM/01 — Placeholder]',
    summary:
      'Instructions for regular students regarding semester/annual examination form submission, verification schedule, and CSJMU Kanpur guidelines.',
    pdfUrl: '/notices/examination-update-template.pdf',
    isNew: true,
  },
  {
    id: 'notice-univ-01',
    title: 'CSJMU Kanpur Academic & NEP-2020 Notification Reference [Editable Placeholder]',
    category: 'University Updates',
    date: '[Date — To Be Updated]',
    refNo: '[Ref: CSJMU/CIR/01 — Placeholder]',
    summary:
      'Reference placeholder for circulars issued by Chhatrapati Shahu Ji Maharaj University, Kanpur applicable to affiliated degree colleges.',
    pdfUrl: '/notices/csjmu-circular-template.pdf',
    isNew: false,
  },
  {
    id: 'notice-sch-01',
    title: 'UP Scholarship & Document Verification Notice [Editable Notice Placeholder]',
    category: 'Admissions',
    date: '[Date — To Be Updated]',
    refNo: '[Ref: JDPBM/SCH/01 — Placeholder]',
    summary:
      'Schedule and document checklist placeholder for Uttar Pradesh Scholarship / National Scholarship Portal (NSP) verification at the college desk.',
    pdfUrl: '/notices/scholarship-notice-template.pdf',
    isNew: false,
  },
];
