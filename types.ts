export interface Skill {
  name: string;
  level: number; // 1-100
}

export interface SkillCategory {
  title: string;
  type: 'Batting' | 'Bowling' | 'All-Rounder';
  skills: string[];
}

export interface Job {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  techStack?: string[];
  logo?: string;
}

export interface Project {
  title: string;
  role: string;
  techStack: string[];
  description: string;
  impact: string;
  link?: string;
}

export interface Award {
  title: string;
  issuer: string;
  year: string;
}

export interface Education {
  degree: string;
  school: string;
  year: string;
}