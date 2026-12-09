export const RESUME_PDF_PATH = '/resume/Varun_Sai_Resume.pdf';

export const PERSONAL_INFO = {
  name: 'Varun Sai',
  initials: 'VS',
  headline:
    'Computer Science and Engineering Undergraduate | SAP Certified Back-End Developer – ABAP Cloud',
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, India',
  degree: 'B.Tech Computer Science and Engineering',
  college: 'Guru Nanak Institute of Technology',
  graduationYear: '2027',
  email: 'varunsaithopula@gmil.com',
  phones: [
    { display: '+91 9063451809', href: 'tel:+919063451809' },
    { display: '+91 7793962071', href: 'tel:+917793962071' },
  ],
  githubUrl: 'https://github.com/varunsaithopula-commits',
  linkedinUrl: 'https://linkedin.com/in/varun-sai-1429a2335',
  languages: ['English (Professional Proficiency)', 'Telugu (Native)'],
  intro: [
    'I am a Computer Science and Engineering undergraduate specializing in SAP ABAP and ABAP Cloud development. I have hands-on experience building enterprise-oriented applications using SAP RAP, CDS Views, EML, ABAP SQL, Object-Oriented ABAP, and Clean Core principles.',
    'I am interested in building scalable, modern SAP applications and seeking entry-level opportunities as an SAP ABAP / ABAP Cloud Developer.',
  ],
};

export const HERO_DATA = {
  badge: 'SAP Certified – ABAP Cloud',
  heading: 'Enterprise SAP Cloud. Built for scale.',
  supportingText:
    'Building clean, cloud-ready enterprise applications with SAP ABAP, RAP, CDS Views, and modern SAP technologies.',
  highlights: [
    'B.Tech CSE – 2027',
    'SAP Certified ABAP Cloud Developer',
    'Hyderabad, India',
  ],
  specHeader: 'TECHNICAL SPECIFICATION',
  specStatus: 'Clean Core · Cloud-Ready',
  specs: [
    {
      label: 'CERTIFICATION',
      value: 'ABAP Cloud',
      detail: 'SAP Certified Back-End Developer',
      meta: 'Issued Oct 2026 – Oct 2027',
      accent: true,
    },
    {
      label: 'ARCHITECTURE',
      value: 'SAP RAP',
      detail: 'RESTful Application Programming',
      meta: 'Transactional · Managed',
      accent: true,
    },
    {
      label: 'TECHNOLOGIES',
      value: 'CDS · EML · OData',
      detail: 'ABAP SQL · OOP ABAP',
      meta: 'Clean Core Principles',
      accent: false,
    },
    {
      label: 'DEGREE',
      value: 'B.Tech CSE',
      detail: 'Guru Nanak Institute of Technology',
      meta: '2023–2027 · Hyderabad',
      accent: false,
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Projects', href: '#projects' },
  { label: 'Technical Skills', href: '#skills' },
  { label: 'Certifications', href: '#credentials' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS = [
  {
    id: 'smart-procurement',
    featured: true,
    badge: 'Featured · SAP RAP',
    category: 'SAP ABAP RAP · CDS · EML',
    title: 'Smart Procurement System',
    shortSummary:
      'Purchase requisition management prototype built end-to-end using SAP RAP, CDS View Entities, EML, OData V4/V2, and Fiori Elements.',
    description:
      'Developed an end-to-end Smart Procurement System prototype using SAP RAP to streamline purchase requisition management across supplier master data, headers, and requisition line items.',
    technologies: [
      'SAP ABAP RAP',
      'CDS Views',
      'EML',
      'SAP ADT',
      'OData V4/V2',
      'Fiori Elements',
    ],
    architectureFlow: [
      'Database Tables',
      'CDS View Entities',
      'RAP Behavior & EML',
      'OData V4/V2 Binding',
      'Fiori Elements Preview',
    ],
    highlights: [
      'Developed an end-to-end Smart Procurement System prototype using SAP RAP to streamline purchase requisition management.',
      'Designed relational database tables for supplier master data, purchase requisition headers, and requisition line items.',
      'Built CDS View Entities with associations and annotations.',
      'Implemented transactional business logic, validations, and determinations using RAP Behavior Definitions and EML.',
      'Configured and published OData V4/V2 RAP Service Bindings.',
      'Verified CRUD operations and UI behavior using SAP Fiori Elements Preview.',
    ],
    repoUrl: null,
    screenshots: [],
  },
  {
    id: 'student-management-cloud',
    featured: false,
    badge: 'ABAP Cloud · Clean Core',
    category: 'ABAP Cloud · ABAP SQL · OOP',
    title: 'Student Management System',
    shortSummary:
      'Cloud-ready SAP ABAP Cloud CRUD application built in package ZSTUDENT_MNGMT_SYSTEM with ZSM_STUDENT and modern ABAP SQL.',
    description:
      'Built a cloud-ready SAP ABAP Cloud application in custom package ZSTUDENT_MNGMT_SYSTEM following Clean Core guidelines and Object-Oriented ABAP practices.',
    technologies: [
      'ABAP Cloud',
      'ABAP SQL',
      'Object-Oriented ABAP',
      'SAP ADT',
      'Clean Core',
    ],
    architectureFlow: [
      'ZSTUDENT_MNGMT_SYSTEM',
      'ZSM_STUDENT Table',
      'OOP ABAP Classes',
      'Modern ABAP SQL',
      'Clean Core Compliant',
    ],
    highlights: [
      'Built a cloud-ready SAP ABAP Cloud application in package ZSTUDENT_MNGMT_SYSTEM.',
      'Designed and activated the ZSM_STUDENT database table.',
      'Implemented CRUD operations and data retrieval using modern ABAP SQL.',
      'Followed Clean Core guidelines and Object-Oriented ABAP practices.',
    ],
    repoUrl: null,
    screenshots: [],
  },
  {
    id: 'student-academic-core',
    featured: false,
    badge: 'Core ABAP · DDIC',
    category: 'Core ABAP · DDIC · ALV Reports',
    title: 'Student Information & Academic Management',
    shortSummary:
      'Core ABAP academic tracking system featuring custom DDIC tables, views, search helps, ALV reports, and modular function groups.',
    description:
      'Developed a student information and academic tracking application using Core ABAP, custom Data Dictionary objects, interactive reporting, and modular function groups.',
    technologies: [
      'Core ABAP',
      'ABAP Data Dictionary',
      'DDIC',
      'ALV Reports',
      'Function Groups',
    ],
    architectureFlow: [
      'DDIC Tables & Views',
      'Search Helps',
      'Function Groups',
      'Interactive ALV Reports',
    ],
    highlights: [
      'Developed a student information and academic tracking application using Core ABAP.',
      'Created custom database tables, views, and search helps using ABAP Data Dictionary.',
      'Built interactive reports and modular function groups.',
      'Implemented grade calculations, attendance tracking, and student record lookups.',
    ],
    repoUrl: null,
    screenshots: [],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'sap',
    title: 'SAP Technologies',
    eyebrow: 'Primary Specialization',
    description:
      'Enterprise back-end engineering across ABAP Cloud, RESTful Application Programming, data modeling, and Clean Core architecture.',
    featured: true,
    primarySkills: [
      'SAP ABAP',
      'ABAP Cloud',
      'SAP RAP',
      'CDS Views',
      'EML',
    ],
    skills: [
      'SAP ABAP',
      'ABAP Cloud',
      'SAP RAP',
      'CDS Views',
      'EML',
      'ABAP SQL',
      'Object-Oriented ABAP',
      'Clean Core Principles',
      'OData Services',
      'SAP Fiori Elements',
      'Debugging',
    ],
  },
  {
    id: 'programming-web',
    title: 'Programming and Web Technologies',
    eyebrow: 'Application & API Layer',
    description:
      'General-purpose programming, RESTful APIs, and modern frontend interfaces.',
    featured: false,
    primarySkills: [],
    skills: [
      'Python',
      'JavaScript',
      'HTML5',
      'CSS3',
      'React.js',
      'Node.js',
      'Express.js',
      'Tailwind CSS',
      'REST APIs',
    ],
  },
  {
    id: 'databases-tools',
    title: 'Databases and Tools',
    eyebrow: 'Persistence & Workflow',
    description:
      'Relational and document databases alongside SAP and modern development tooling.',
    featured: false,
    primarySkills: [],
    skills: [
      'SQL',
      'MySQL',
      'MongoDB',
      'SAP ADT',
      'Eclipse',
      'VS Code',
      'Git',
      'GitHub',
      'Postman',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'sap-abap-cloud',
    featured: true,
    title: 'SAP Certified – Back-End Developer – ABAP Cloud',
    provider: 'SAP',
    issued: 'Issued Oct 2026 – Expires Oct 2027',
    focus: 'ABAP Cloud · SAP RAP · CDS Views · Clean Core · OData',
    badgeLabel: 'Verified SAP Certification',
    verificationUrl:
      'https://www.credly.com/badges/af353577-6857-41cb-ba1c-4867149b87e3/public_url',
    verificationSource: 'Credly Verification',
  },
  {
    id: 'sap-basic-abap',
    featured: false,
    title: 'Learning Basic ABAP Programming',
    provider: 'SAP Learning',
    issued: 'Sep 2026',
    focus: 'ABAP · ABAP SQL · OOP ABAP · RAP · EML · Debugging',
    badgeLabel: 'Verified Record',
    verificationUrl:
      'https://badger.learning.sap.com/verify/xysek-hosot-magih-rytyd-demif',
    verificationSource: 'SAP Learning Verification',
  },
  {
    id: 'unstop-python',
    featured: false,
    title: 'Certificate of Completion – Python Basics',
    provider: 'Unstop',
    issued: 'Jun 2026',
    focus: 'Python Fundamentals & Problem Solving',
    badgeLabel: 'Verified Certificate',
    verificationUrl:
      'https://unstop.com/certificate-preview/ba8ca167-65db-49e7-812c-77df27859044',
    verificationSource: 'Unstop Verification',
  },
  {
    id: 'skillsoft-python',
    featured: false,
    title: 'Python Concurrent Programming: Multiprocessing in Python',
    provider: 'Skillsoft',
    issued: 'Aug 2025',
    focus: 'Concurrent Execution & Multiprocessing',
    badgeLabel: 'Digital Badge',
    verificationUrl:
      'https://skillsoft.digitalbadges.skillsoft.com/9ea04377-8a18-49d4-96a6-dbe3f2e0da74#acc.gK8bl7iy',
    verificationSource: 'Skillsoft Verification',
  },
];

export const EDUCATION = [
  {
    id: 'btech-cse',
    period: '2023–2027',
    current: true,
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'Guru Nanak Institute of Technology',
    location: 'Hyderabad, Telangana',
    scoreOrStatus: 'Expected Graduation: 2027',
  },
  {
    id: 'class-xii',
    period: '2023',
    current: false,
    degree: 'Class XII – Intermediate',
    institution: 'Telangana State Board of Intermediate Education',
    location: 'Telangana, India',
    scoreOrStatus: 'Score: 76.3%',
  },
  {
    id: 'class-x',
    period: '2021',
    current: false,
    degree: 'Class X – Secondary School Certificate',
    institution: 'Board of Secondary Education, Telangana',
    location: 'Telangana, India',
    scoreOrStatus: 'Score: 100%',
  },
];
