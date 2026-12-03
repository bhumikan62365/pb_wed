export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface StatMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field?: string;
  institution: string;
  periodOrBoard: string;
  statusOrScore: string;
  highlight?: string;
}

export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'web'
  | 'frameworks'
  | 'databases'
  | 'ai-cv'
  | 'tools';

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  iconName: 'code' | 'globe' | 'layers' | 'database' | 'eye' | 'wrench';
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortCategory: string;
  description: string;
  technologies: string[];
  features: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export interface CertificateEntry {
  id: string;
  title: string;
  date?: string;
  credentialUrl?: string;
}

export interface CertificationProvider {
  id: string;
  organization: string;
  categoryTitle: string;
  summary: string;
  certificates: CertificateEntry[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Academic' | 'Extracurricular';
  metric: string;
  description: string;
}

export interface ProfileConfig {
  name: string;
  fullName: string;
  title: string;
  headline: string;
  introduction: string;
  aboutParagraphs: string[];
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  /**
   * Replace with your LinkedIn profile URL (e.g., "https://www.linkedin.com/in/your-handle")
   * Leave empty while using the editable placeholder state.
   */
  linkedinUrl: string;
  linkedinPlaceholder: string;
  profileImageUrl: string;
  profileImageAlt: string;
  resumePdfPath: string;
  resumeFileName: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}
