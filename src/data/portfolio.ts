import type {
  AchievementItem,
  CertificationProvider,
  EducationItem,
  NavItem,
  ProfileConfig,
  ProjectItem,
  SkillCategory,
  StatMetric,
} from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE: ProfileConfig = {
  name: 'BHUMIKA',
  fullName: 'Bhumika',
  title: 'Computer Science Engineering Student | Software Developer | AI & Computer Vision Enthusiast',
  headline: 'Turning Ideas into Intelligent Digital Solutions.',
  introduction:
    'I am a motivated second-year Computer Science and Engineering student at REVA University with a strong interest in software development, artificial intelligence, machine learning, and computer vision. I enjoy building practical technology solutions and continuously improving my technical skills.',
  aboutParagraphs: [
    'As a second-year B.Tech Computer Science and Engineering student at REVA University (2026–2029), I focus on building a solid foundation in algorithms, software architecture, and applied machine intelligence.',
    'My technical interests span full-stack software development and computer vision—translating concepts in OpenCV, YOLOv8, MediaPipe, and modern web frameworks like React, TypeScript, and Node.js into practical, real-world systems.',
    'Through hands-on projects such as driver safety monitoring and municipal traffic vision analytics, I continually refine my problem-solving mindset and engineering discipline while exploring emerging technologies.',
  ],
  location: 'Koppal, Karnataka',
  email: 'bhumikan62365@gmail.com',
  phone: '+91 9483995206',
  githubUrl: 'https://github.com/bhumikan62365',
  // Editable LinkedIn URL: paste your actual profile link here when ready
  linkedinUrl: '',
  linkedinPlaceholder: 'https://www.linkedin.com/in/bhumika-profile-placeholder',
  profileImageUrl: '/src/assets/images/bhumika_profile_cropped.jpeg',
  profileImageAlt: 'Bhumika at REVA University',
  resumePdfPath: '/resume.pdf',
  resumeFileName: 'Bhumika_Resume.pdf',
};

export const HERO_STATS: StatMetric[] = [
  {
    id: 'cgpa',
    value: '9.6 CGPA',
    label: 'B.Tech First Year',
    detail: 'REVA University · CSE',
  },
  {
    id: 'class-xii',
    value: '94%',
    label: 'Class XII',
    detail: 'KSVK PU College · State Board',
  },
  {
    id: 'class-x',
    value: '92%',
    label: 'Class X',
    detail: 'Bhoruka English Medium School',
  },
  {
    id: 'projects',
    value: '3',
    label: 'Featured Technical Projects',
    detail: 'Web · AI · Computer Vision',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'REVA University',
    periodOrBoard: '2026–2029 · Second Year',
    statusOrScore: '9.6 CGPA (First Year)',
    highlight: 'Focused on software engineering, data structures, AI, and computer vision systems.',
  },
  {
    id: 'class-12',
    degree: 'Class XII',
    institution: 'KSVK PU College',
    periodOrBoard: 'State Board',
    statusOrScore: '94%',
    highlight: 'Completed pre-university studies with distinction in core science and mathematics.',
  },
  {
    id: 'class-10',
    degree: 'Class X',
    institution: 'Bhoruka English Medium School',
    periodOrBoard: 'State Board',
    statusOrScore: '92%',
    highlight: 'Built strong analytical fundamentals alongside active participation in NCC.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'code',
    skills: ['C', 'C++', 'Python'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    iconName: 'globe',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks and Backend',
    iconName: 'layers',
    skills: ['React.js', 'TypeScript', 'Node.js', 'Express.js'],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconName: 'database',
    skills: ['MySQL', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'ai-cv',
    title: 'AI and Computer Vision',
    iconName: 'eye',
    skills: ['OpenCV', 'YOLOv8', 'MediaPipe', 'ByteTrack', 'Machine Learning'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    iconName: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'driver-behaviour-anomaly-detection',
    title: 'Driver Behaviour Anomaly Detection Using Deep Learning',
    shortCategory: 'Computer Vision & Safety AI',
    description:
      'Developed a computer vision-based driver monitoring solution to identify fatigue, distraction, and unsafe driving behaviour.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'YOLOv8', 'Random Forest', 'SVM'],
    features: [
      'Facial landmark analysis',
      'Eye Aspect Ratio (EAR) calculation',
      'Mouth Aspect Ratio (MAR) calculation',
      'Gaze estimation',
      'YOLOv8-based distracting object detection',
      'Behaviour classification',
      'Driver safety alert mechanisms',
    ],
    imageUrl: '/src/assets/images/project_driver_monitoring_1796294480013.jpg',
    imageAlt: 'Driver Behaviour Anomaly Detection facial landmark and gaze tracking preview',
    // Editable per-project repository and demo URLs
    githubUrl: 'https://github.com/bhumikan62365',
    liveDemoUrl: '',
  },
  {
    id: 'trafficmind-ai',
    title: 'TrafficMind AI – Municipal Vision Ops',
    shortCategory: 'Full-Stack AI & Municipal Analytics',
    description:
      'An AI-powered municipal traffic monitoring and analytics platform designed to improve traffic management through computer vision and intelligent analysis.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'YOLOv8', 'ByteTrack', 'Gemini API'],
    features: [
      'Vehicle detection and classification',
      'Vehicle tracking',
      'Automated vehicle counting',
      'Traffic density analysis',
      'Congestion forecasting',
      'Incident verification',
      'Gemini-powered conversational assistant for traffic insights and report generation',
    ],
    imageUrl: '/src/assets/images/project_trafficmind_ai_1796294481249.jpg',
    imageAlt: 'TrafficMind AI municipal traffic monitoring and vehicle tracking preview',
    // Editable per-project repository and demo URLs
    githubUrl: 'https://github.com/bhumikan62365',
    liveDemoUrl: '',
  },
  {
    id: 'library-hub',
    title: 'Library Hub – Smart Campus Library Platform',
    shortCategory: 'Web Application & Book Recommendations',
    description:
      'A responsive digital library platform that helps students discover books, get personalized recommendations, and manage their reading activity.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    features: [
      'Search and filter books by title, author, subject, and category',
      'Personalized recommendations based on interests and learning goals',
      'Reading shelves, progress tracking, and reading challenges',
      'Reading community and library catalog administration',
    ],
    imageUrl: '/src/assets/images/project_library_hub_logo.svg',
    imageAlt: 'BOOKVERSE logo for the Library Hub smart campus library platform',
    githubUrl: 'https://github.com/bhumikan62365/lib_hub',
    liveDemoUrl: 'https://libraryhub-six-beta.vercel.app/',
  },
];

/**
 * Editable certifications data structure.
 * Add individual certificate objects inside any provider's `certificates` array
 * (or add new provider entries) as you earn or upload credentials.
 */
export const CERTIFICATIONS: CertificationProvider[] = [
  {
    id: 'ibm',
    organization: 'IBM',
    categoryTitle: 'Technical Certifications',
    summary: 'Technical certifications and foundational training modules completed through IBM learning tracks.',
    certificates: [],
  },
  {
    id: 'wadhwani',
    organization: 'Wadhwani Foundation',
    categoryTitle: 'Learning Certifications',
    summary: 'Structured employability, professional readiness, and technical learning certifications.',
    certificates: [],
  },
  {
    id: 'udemy',
    organization: 'Udemy',
    categoryTitle: 'Technical Courses and Certifications',
    summary: 'Self-paced technical coursework and hands-on programming certifications.',
    certificates: [],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-btech',
    title: 'Secured 9.6 CGPA in B.Tech first year.',
    category: 'Academic',
    metric: '9.6 CGPA',
    description: 'Maintained top academic standing during the first year of Computer Science and Engineering at REVA University.',
  },
  {
    id: 'ach-class-12',
    title: 'Achieved 94% in Class XII.',
    category: 'Academic',
    metric: '94%',
    description: 'Completed Class XII State Board examinations at KSVK PU College with distinction.',
  },
  {
    id: 'ach-class-10',
    title: 'Achieved 92% in Class X.',
    category: 'Academic',
    metric: '92%',
    description: 'Graduated Class X State Board examinations at Bhoruka English Medium School with strong academic consistency.',
  },
  {
    id: 'ach-ncc',
    title: 'NCC Cadet – Participated in National Cadet Corps activities.',
    category: 'Extracurricular',
    metric: 'NCC Cadet',
    description: 'Actively participated in National Cadet Corps drills, discipline training, and institutional service activities.',
  },
];
