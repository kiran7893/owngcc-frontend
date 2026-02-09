export interface Academic {
  college: string;
  degree: string;
  branch?: string;
  graduationYear: number;
}

export interface Project {
  title: string;
  description: string;
  tag: "Personal" | "Academic" | "Internship" | "Professional" | "Freelance" | "Research" | "Case Study";
  tech: string[];
  codeLink?: string;
  liveLink?: string;
}

export interface Preferences {
  roles: string[];
  employmentType: "Internship" | "Full-time" | "Contract";
  workMode: "Remote" | "Hybrid" | "Onsite";
  roleCategory: "Technical" | "Business & Operations" | "Design & Creative" | "Finance & HR" | "Other";
  openToMultiple: boolean;
  customRoles?: string;
}

export interface Skills {
  technical: string[];
  professional: string[];
}

export interface Student {
  name: string;
  email: string;
  contact?: string;
  location?: string;
  photo: string;
  status: string;
  resumeName?: string;
  academic: Academic;
  skills: Skills;
  experienceSummary: string;
  projects: Project[];
  preferences: Preferences;
}

export interface OnboardingState {
  name: string;
  email: string;
  contact: string;
  location: string;
  college: string;
  degree: string;
  branch: string;
  gradYear: string;
  skills: Skills;
  skillType: "technical" | "professional";
  experience: string;
  projects: Project[];
  preferences: Preferences;
  resumeName?: string;
}
