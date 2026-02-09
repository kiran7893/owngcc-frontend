import { z } from "zod";

// Step 1: Basic Professional Information
export const basicInfoSchema = z.object({
  name: z.string().min(1, "Full name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  contact: z.string().optional(),
  location: z.string().optional(),
});

export type BasicInfoValues = z.infer<typeof basicInfoSchema>;

// Step 2: Academic Background
export const academicSchema = z.object({
  college: z.string().min(1, "College name is required"),
  degree: z.string().min(1, "Please select a degree"),
  branch: z.string().optional(),
  gradYear: z
    .string()
    .min(1, "Graduation year is required")
    .regex(/^\d{4}$/, "Must be a valid 4-digit year"),
});

export type AcademicValues = z.infer<typeof academicSchema>;

// Step 3: Skills & Experience
export const skillsSchema = z.object({
  skills: z
    .object({
      technical: z.array(z.string()),
      professional: z.array(z.string()),
    })
    .refine(
      (skills) => skills.technical.length > 0 || skills.professional.length > 0,
      { message: "Add at least one skill" }
    ),
  experience: z
    .string()
    .max(500, "Experience summary must be under 500 characters")
    .optional(),
});

export type SkillsValues = z.infer<typeof skillsSchema>;

// Project form (used in Step 4)
export const projectSchema = z.object({
  title: z.string().min(1, "Project title is required"),
  description: z.string().min(1, "Project description is required"),
  tag: z.enum([
    "Personal",
    "Academic",
    "Internship",
    "Professional",
    "Freelance",
    "Research",
    "Case Study",
  ]),
  tech: z.array(z.string()),
  codeLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  liveLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

export type ProjectValues = z.infer<typeof projectSchema>;

// Step 5: Career Preferences
export const preferencesSchema = z.object({
  roleCategory: z.enum([
    "Technical",
    "Business & Operations",
    "Design & Creative",
    "Finance & HR",
    "Other",
  ]),
  roles: z
    .array(z.string())
    .min(1, "Select at least one preferred role")
    .max(3, "Select up to 3 roles"),
  employmentType: z.enum(["Internship", "Full-time", "Contract"]),
  workMode: z.enum(["Remote", "Hybrid", "Onsite"]),
  openToMultiple: z.boolean(),
  customRoles: z.string().optional(),
});

export type PreferencesValues = z.infer<typeof preferencesSchema>;
