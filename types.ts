
export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    portfolio: string;
    summary: string;
    profileImage?: string; // base64 string
  };
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  certifications: string[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link: string;
}

// Added 'EXECUTIVE_ELITE' to the allowed template types to fix the type error in constants.ts
export type TemplateType = 'ATS_STANDARD' | 'IVY_LEAGUE' | 'CREATIVE_MODERN' | 'TECH_MINIMAL' | 'EXECUTIVE_ELITE';

export interface TemplateConfig {
  id: TemplateType;
  name: string;
  description: string;
  accentColor: string;
  fontFamily: string;
}

export interface ATSAnalysis {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
}
