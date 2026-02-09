import { z } from "zod";

export const signupSchema = z
  .object({
    name: z.string().min(1, "Full name is required"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    college: z.string().optional(),
    field: z.string().optional(),
    graduationYear: z
      .string()
      .optional()
      .refine(
        (val) => !val || /^\d{4}$/.test(val),
        "Graduation year must be 4 digits"
      ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupFormValues = z.infer<typeof signupSchema>;
