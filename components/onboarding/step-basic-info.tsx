"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { basicInfoSchema, type BasicInfoValues } from "@/lib/schemas/onboarding";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";

interface StepBasicInfoProps {
  defaultValues: BasicInfoValues;
  onNext: (values: BasicInfoValues) => void;
  onResumeChange?: (name: string) => void;
  resumeName?: string;
}

export function StepBasicInfo({ defaultValues, onNext, onResumeChange, resumeName }: StepBasicInfoProps) {
  const form = useForm<BasicInfoValues>({ resolver: zodResolver(basicInfoSchema), defaultValues });

  return (
    <div>
      <h4 className="font-semibold">Basic Professional Information</h4>
      <p className="mt-1 text-sm text-muted-foreground">This helps recruiters recognize and contact you — it takes less than a minute.</p>
      <div className="mt-4">
        <Label htmlFor="resume-upload">Resume (optional)</Label>
        <div className="mt-2 flex items-center gap-3">
          <Input id="resume-upload" type="file" accept=".pdf,.doc,.docx" className="max-w-xs" onChange={(e) => { const f = e.target.files?.[0]; if (f && onResumeChange) onResumeChange(f.name); }} />
          <span className="text-sm text-muted-foreground">{resumeName || "Upload a PDF or DOC — optional"}</span>
        </div>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onNext)} className="mt-4 grid gap-3">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Full name" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="you@college.edu" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="contact" render={({ field }) => (
            <FormItem><FormLabel>Contact Number</FormLabel><FormControl><Input placeholder="+91 98765 43210" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="location" render={({ field }) => (
            <FormItem><FormLabel>Current Location (City &amp; Country)</FormLabel><FormControl><Input placeholder="Bengaluru, India" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <div className="flex justify-end pt-2"><Button type="submit">Next</Button></div>
        </form>
      </Form>
    </div>
  );
}
