"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const DEGREE_BRANCHES: Record<string, string[]> = {
  "Bachelor of Technology (B.Tech)": ["Computer Science & Engineering","Information Technology","Artificial Intelligence & Machine Learning","Data Science","Electronics & Communication Engineering","Electrical Engineering","Mechanical Engineering","Civil Engineering","Chemical Engineering"],
  "Bachelor of Engineering (B.E.)": ["Computer Engineering","Electronics Engineering","Electrical Engineering","Mechanical Engineering","Civil Engineering","Instrumentation Engineering"],
  "Master of Technology (M.Tech)": ["Computer Science & Engineering","Artificial Intelligence","Data Science","Software Engineering","Cyber Security","VLSI Design","Power Systems","Structural Engineering"],
  "Master of Engineering (M.E.)": ["Computer Engineering","Electronics & Communication","Electrical Systems","Mechanical Systems","Civil Engineering"],
  "Bachelor of Science (B.Sc)": ["Computer Science","Information Technology","Data Science","Mathematics","Physics","Chemistry","Statistics"],
  "Master of Science (M.Sc)": ["Computer Science","Data Science","Artificial Intelligence","Mathematics","Physics","Chemistry","Statistics"],
  "Bachelor of Computer Applications (BCA)": ["Computer Applications","Software Development","Cloud Computing","Data Analytics"],
  "Master of Computer Applications (MCA)": ["Software Engineering","Data Science","Artificial Intelligence","Cyber Security","Cloud Computing"],
  "Bachelor of Business Administration (BBA)": ["Marketing","Finance","Human Resource Management","International Business","Entrepreneurship"],
  "Master of Business Administration (MBA)": ["Marketing","Finance","Human Resources","Operations Management","Business Analytics","Information Systems","International Business"],
  "Bachelor of Commerce (B.Com)": ["Accounting","Finance","Banking & Insurance","Taxation","Business Economics"],
  "Master of Commerce (M.Com)": ["Accounting","Finance","Banking","Taxation","Business Management"],
  "Bachelor of Arts (B.A.)": ["Economics","Political Science","Psychology","Sociology","English Literature","History"],
  "Master of Arts (M.A.)": ["Economics","Psychology","Political Science","Sociology","English"],
  "Bachelor of Design (B.Des)": ["UI/UX Design","Graphic Design","Product Design","Industrial Design","Interaction Design"],
  "Master of Design (M.Des)": ["UI/UX Design","Product Design","Industrial Design","Interaction Design"],
  "Bachelor of Fine Arts (BFA)": ["Graphic Design","Visual Arts","Animation","Photography"],
  "Bachelor of Laws (LLB)": ["Corporate Law","Criminal Law","Intellectual Property Law","International Law"],
  Diploma: ["Computer Engineering","Mechanical Engineering","Electrical Engineering","Civil Engineering","Information Technology"],
  "Integrated Program": ["Integrated B.Tech + M.Tech","Integrated BBA + MBA","Integrated B.Com + M.Com","Integrated B.A + LLB"],
};

interface BranchSelectorProps {
  degree: string;
  value: string;
  onChange: (value: string) => void;
}

export function BranchSelector({ degree, value, onChange }: BranchSelectorProps) {
  const options = DEGREE_BRANCHES[degree] || [];
  if (options.length === 0) {
    return (
      <Select disabled>
        <SelectTrigger>
          <SelectValue placeholder="Select a degree first" />
        </SelectTrigger>
        <SelectContent />
      </Select>
    );
  }

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder="Select specialization (optional)" />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
