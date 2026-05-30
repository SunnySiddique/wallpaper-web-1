export interface Project {
  id: string;
  title: string;
  location: string;
  category: 'residential' | 'hospitality' | 'commercial';
  imageUrl: string;
}

export interface Swatch {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  patternUrl: string; // Background design texture
  description: string;
  style: string;
  accentColor: string;
  vibe: string;
  keyFeatures: string[];
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  avatarUrl: string;
}
