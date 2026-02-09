"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { academicSchema, type AcademicValues } from "@/lib/schemas/onboarding";
import { GraduationCap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BranchSelector } from "./branch-selector";

const DEGREES = [
  "Bachelor of Technology (B.Tech)","Bachelor of Engineering (B.E.)","Master of Technology (M.Tech)","Master of Engineering (M.E.)",
  "Bachelor of Science (B.Sc)","Master of Science (M.Sc)","Bachelor of Computer Applications (BCA)","Master of Computer Applications (MCA)",
  "Bachelor of Business Administration (BBA)","Master of Business Administration (MBA)","Bachelor of Commerce (B.Com)","Master of Commerce (M.Com)",
  "Bachelor of Arts (B.A.)","Master of Arts (M.A.)","Bachelor of Design (B.Des)","Master of Design (M.Des)",
  "Bachelor of Fine Arts (BFA)","Bachelor of Laws (LLB)","Diploma","Integrated Program",
];

interface StepAcademicProps {
  defaultValues: AcademicValues;
  onNext: (values: AcademicValues) => void;
  onBack: () => void;
}

export function StepAcademic({ defaultValues, onNext, onBack }: StepAcademicProps) {
  const form = useForm<AcademicValues>({ resolver: zodResolver(academicSchema), defaultValues });
  const watchDegree = form.watch("degree");

  return (
    <div>
      <h4 className="font-semibold">Academic background</h4>
      <p className="mt-1 text-sm text-muted-foreground">Helps recruiters understand your educational foundation — it takes less than a minute.</p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onNext)} className="mt-4 space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <FormField control={form.control} name="college" render={({ field }) => (
              <FormItem><FormLabel>College name</FormLabel><FormControl><Input placeholder="College name" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="degree" render={({ field }) => (
              <FormItem><FormLabel>Degree</FormLabel>
                <Select onValueChange={(val) => { field.onChange(val); form.setValue("branch", ""); }} value={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select degree" /></SelectTrigger></FormControl>
                  <SelectContent>{DEGREES.map((d) => (<SelectItem key={d} value={d}>{d}</SelectItem>))}</SelectContent>
                </Select>
                <FormDescription>Select the degree you are currently pursuing or have completed.</FormDescription><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="gradYear" render={({ field }) => (
              <FormItem><FormLabel>Graduation year</FormLabel><FormControl><Input placeholder="2025" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
          </div>
          <FormField control={form.control} name="branch" render={({ field }) => (
            <FormItem><FormLabel>Specialization / Branch</FormLabel><FormControl>
              <BranchSelector degree={watchDegree} value={field.value || ""} onChange={field.onChange} />
            </FormControl><FormDescription>Choose the branch that best matches your study focus.</FormDescription><FormMessage /></FormItem>
          )} />
          <Badge variant="secondary" className="gap-2"><GraduationCap className="h-3.5 w-3.5" />Verified Academic Info</Badge>
          <div className="flex justify-between pt-2">
            <Button type="button" variant="outline" onClick={onBack}>Back</Button>
            <Button type="submit">Next</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
