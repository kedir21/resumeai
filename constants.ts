
import { ResumeData, TemplateConfig } from './types.ts';

export const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    phone: '+1 (555) 012-3456',
    location: 'New York, NY',
    linkedin: 'linkedin.com/in/arivera',
    portfolio: 'arivera.dev',
    summary: 'Data-driven Product Manager with 5+ years of experience in scaling SaaS platforms. Expert in agile methodologies, user-centric design, and cross-functional leadership.',
    profileImage: ''
  },
  experience: [
    {
      id: '1',
      company: 'TechFlow Systems',
      position: 'Senior Product Manager',
      location: 'San Francisco, CA',
      startDate: '2021-03',
      endDate: '',
      current: true,
      highlights: [
        'Led a cross-functional team of 15 to launch a new analytics dashboard, increasing user retention by 24%',
        'Managed product roadmap for high-traffic mobile application serving 2M+ monthly active users',
        'Optimized onboarding flow resulting in a 15% reduction in customer churn within the first 30 days'
      ]
    }
  ],
  education: [
    {
      id: '1',
      school: 'Stanford University',
      degree: 'B.S. in Computer Science',
      location: 'Stanford, CA',
      startDate: '2015-09',
      endDate: '2019-06',
      gpa: '3.9'
    }
  ],
  skills: ['Product Management', 'Agile/Scrum', 'Python', 'SQL', 'A/B Testing', 'User Research'],
  projects: [
    {
      id: '1',
      name: 'OpenSource Analytics',
      description: 'A privacy-focused web analytics tool built with React and Node.js.',
      link: 'github.com/arivera/analytics'
    }
  ],
  certifications: ['Certified Scrum Master (CSM)', 'Google Data Analytics Professional Certificate']
};

export const TEMPLATES: TemplateConfig[] = [
  {
    id: 'ATS_STANDARD',
    name: 'Standard ATS',
    description: 'Highly optimized for corporate recruiters and applicant tracking systems.',
    accentColor: '#1e293b',
    fontFamily: "'Inter', sans-serif"
  },
  {
    id: 'IVY_LEAGUE',
    name: 'Academic / Ivy League',
    description: 'Traditional serif layout preferred by top universities and law/finance firms.',
    accentColor: '#450a0a',
    fontFamily: "'Playfair Display', serif"
  },
  {
    id: 'CREATIVE_MODERN',
    name: 'Modern Creative',
    description: 'Two-column layout with visual flair for design and marketing roles.',
    accentColor: '#4f46e5',
    fontFamily: "'Inter', sans-serif"
  },
  {
    id: 'TECH_MINIMAL',
    name: 'Tech Minimalist',
    description: 'Clean, monospace accents perfect for developers and data scientists.',
    accentColor: '#0f172a',
    fontFamily: "'JetBrains Mono', monospace"
  },
  {
    id: 'EXECUTIVE_ELITE',
    name: 'Executive Elite',
    description: 'Sophisticated layout for leadership roles with a subtle professional photo.',
    accentColor: '#1e3a8a',
    fontFamily: "'Inter', sans-serif"
  }
];
