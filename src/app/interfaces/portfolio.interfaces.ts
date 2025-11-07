export interface Portfolio {
  profile: Profile;
  links: Link[];
  skills: SkillCategory[];
  projects: Project[];
  experience: Experience[];
  testimonials: Testimonial[];
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  website: string;
  avatar: string;
  summary: string;
}

export interface Link {
  label: string;
  url: string;
}

export interface SkillCategory {
  category: string;
  items: Skill[];
}

export interface Skill {
  name: string;
  level: number;
}

export interface Project {
  name: string;
  slug: string;
  description: string;
  year: number;
  url: string;
  repo: string;
  tech: string[];
  tags: string[];
  coverImage?: string; 
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  highlights: string[];
  tags: string[];
}

export interface Testimonial {
  author: string;
  role: string;
  quote: string;
}
