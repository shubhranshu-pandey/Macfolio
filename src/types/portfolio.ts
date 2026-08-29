// Re-export from config for convenience
export type {
  Experience,
  Project,
  SkillCategory,
  SocialLinks,
  Profile,
  PortfolioConfig,
} from '@/config/portfolio';

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export type ContactFormStatus = 'idle' | 'loading' | 'success' | 'error';
