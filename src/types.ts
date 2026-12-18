export type Theme = "dark" | "light";
export type Language = "pt" | "en" | "es";

export interface ProjectDetail {
  id: string;
  status: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  tags: string[];
  image?: string;
}

export interface AboutTab {
  id: string;
  label: string;
  title: string;
  paragraphs: string[];
  tags: string[];
}

export interface QualificationItem {
  title: string;
  description: string;
  year: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  initials: string;
  category: "colleague" | "student";
}