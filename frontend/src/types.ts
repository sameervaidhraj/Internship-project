export type PortfolioProfile = {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  summary: string;
};

export type Stat = { label: string; value: number };
export type SkillGroup = { category: string; items: string[] };
export type ExperienceItem = { role: string; company: string; duration: string; points: string[] };

export type Project = {
  _id?: string;
  title: string;
  description: string;
  technologies: string[];
  githubLink?: string;
  liveLink?: string;
  image?: string;
  category?: string;
  featured?: boolean;
  createdAt?: string;
};

export type Certification = {
  _id?: string;
  title: string;
  issuer: string;
  issueDate: string;
  certificateImage?: string;
  credentialURL?: string;
};

export type Testimonial = {
  _id?: string;
  name: string;
  designation?: string;
  company?: string;
  feedback: string;
  image?: string;
};

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type PortfolioPayload = {
  profile: PortfolioProfile;
  stats: Stat[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
};
