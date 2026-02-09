import type { Student } from "@/lib/types";

const student: Student = {
  name: "Alex Johnson",
  email: "alex@greenfield.edu",
  photo: "",
  status: "Student",
  academic: {
    college: "Greenfield Institute of Technology",
    degree: "B.Sc. Computer Science",
    graduationYear: 2025,
  },
  skills: {
    technical: ["JavaScript", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    professional: ["Communication", "Problem Solving"],
  },
  experienceSummary:
    "3 months internship experience building internal tools and university projects focusing on frontend development and design systems.",
  projects: [
    {
      title: "CampusConnect",
      description:
        "A student portal for events and announcements with real-time updates.",
      tag: "Academic",
      tech: ["React", "Socket.io", "Tailwind CSS"],
      codeLink: "https://github.com",
      liveLink: "https://example.com",
    },
    {
      title: "Portfolio Builder",
      description:
        "A segmented portfolio generator for students to showcase projects and resumes.",
      tag: "Personal",
      tech: ["Next.js", "Node", "Prisma"],
      codeLink: "https://github.com",
      liveLink: "https://example.com",
    },
  ],
  preferences: {
    roles: ["Frontend Engineer"],
    employmentType: "Internship",
    workMode: "Remote",
    roleCategory: "Technical",
    openToMultiple: false,
  },
};

export default student;
