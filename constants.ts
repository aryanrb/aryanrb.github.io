import { SkillCategory, Job, Project, Award, Education } from './types';

export const HERO_CONTENT = {
  headline: "Architecting Scalable",
  subHeadline: "Digital Ecosystems with Precision & Performance.",
  role: "Full-Stack Software Engineer",
  location: "Kathmandu, Nepal",
};

export const BIO = "I am a Full-Stack Developer with 5 years of experience building high-performance web applications. My approach combines the strategic discipline of cricket with modern software engineering principles. I specialize in designing robust backend architectures, optimizing database performance, and creating intuitive frontend interfaces that scale.";

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Batting (Frontend)",
    type: "Batting",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML5/CSS3"],
  },
  {
    title: "Bowling (Backend)",
    type: "Bowling",
    skills: ["Node.js", "Express", "Go (Golang)", "REST APIs", "Auth & Security", "Microservices"],
  },
  {
    title: "All-Rounder",
    type: "All-Rounder",
    skills: ["PostgreSQL", "MongoDB", "Docker", "Git/GitHub", "Agile/Scrum", "CI/CD"],
  },
];

export const EXPERIENCE_DATA: Job[] = [
  {
    company: "Webpoint Solutions",
    role: "Software Developer",
    period: "Apr 2024 – Present",
    techStack: ["Go", "PostgreSQL", "Next.js"],
    highlights: [
      "Architected multi-service systems ensuring high availability.",
      "Developed comprehensive CMS solutions for dynamic content delivery.",
      "Engineered event management platforms handling real-time data.",
    ],
  },
  {
    company: "Swivt",
    role: "Node.js / Next.js Developer",
    period: "Dec 2023 – Apr 2024",
    highlights: [
      "Optimized backend services resulting in 40% faster response times.",
      "Built SEO-friendly Next.js applications improving search visibility.",
      "Integrated third-party payment gateways and logistics APIs.",
    ],
  },
  {
    company: "General Technology Pvt. Ltd.",
    role: "Team Lead | Full-Stack Developer",
    period: "Mar 2021 – Oct 2023",
    highlights: [
      "Built enterprise banking solutions for workflow & document management.",
      "Implemented secure LDAP authentication & RBAC for 500+ users.",
      "Automated SWIFT template generation for LC & BG banking processes.",
      "Led agile development cycles and managed production deployments.",
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "FinCore Banking Portal",
    role: "Lead Developer",
    techStack: ["React", "Node.js", "Oracle DB"],
    description: "A comprehensive internal portal for managing loan workflows and document verification.",
    impact: "Reduced loan processing time by 30% via automated document validation.",
  },
  {
    title: "EventHorizon CMS",
    role: "Full Stack Developer",
    techStack: ["Next.js", "Go", "PostgreSQL"],
    description: "A headless CMS designed for high-traffic event management websites.",
    impact: "Supported 50k+ concurrent users during peak ticket sales.",
  },
  {
    title: "SecureSwift",
    role: "Backend Engineer",
    techStack: ["Node.js", "Redis", "Docker"],
    description: "Middleware service for parsing and generating SWIFT banking messages.",
    impact: "Eliminated manual data entry errors for Letter of Credit applications.",
  },
];

export const AWARDS_DATA: Award[] = [
  {
    title: "Employee of the Year",
    issuer: "General Technology Pvt. Ltd.",
    year: "2022",
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    degree: "BSc (Hons) Computing",
    school: "Coventry University",
    year: "2017 – 2020",
  },
  {
    degree: "Higher Secondary Education",
    school: "National College of Computer Studies",
    year: "2015 – 2017",
  },
];

export const CONTACT_INFO = {
  phone: "+977-9860046024",
  email: "rajbhandari.aryanrb@gmail.com",
  github: "https://github.com/aryanrb",
  linkedin: "https://www.linkedin.com/in/rajbhandari-aryan/",
};