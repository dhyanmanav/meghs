export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  detailedDescription: string;
  tools: string[];
  role: string;
  date: string;
  link?: string;
  category: 'development' | 'featured';
}

export interface Skill {
  name: string;
  category: string;
}

export interface Education {
  institution: string;
  degree: string;
  grade: string;
  duration: string;
  location: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  link?: string;
}
