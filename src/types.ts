export type PageView = 'home' | 'chat' | 'projects' | 'skills' | 'experience' | 'resume' | 'contact';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  tags: string[];
  category: 'AI' | 'Web' | 'Python' | 'React' | 'FastAPI';
  iconName: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  imageBg: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  experience: string;
  iconName?: string;
}

export interface SkillCategory {
  category: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  type: 'education' | 'achievement' | 'certification';
  description: string;
  highlights: string[];
}

export interface ApiResponse {
  status?: string;
  application?: string;
  developer?: string;
  response?: string;
}

