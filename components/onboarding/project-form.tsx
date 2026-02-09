"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectSchema, type ProjectValues } from "@/lib/schemas/onboarding";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PROJECT_TAGS = ["Personal","Academic","Internship","Professional","Freelance","Research","Case Study"] as const;

interface ProjectFormProps {
  defaultValues?: ProjectValues;
  isEditing?: boolean;
  onSave: (values: ProjectValues) => void;
  onCancel: () => void;
}

export function ProjectForm({ defaultValues, isEditing, onSave, onCancel }: ProjectFormProps) {
  const form = useForm<ProjectValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: defaultValues ?? { title: "", description: "", tag: "Personal", tech: [], codeLink: "", liveLink: "" },
  });

  return (
    <Card>
      <CardHeader><CardTitle className="text-base">{isEditing ? "Edit project" : "Add project"}</CardTitle></CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)} className="space-y-3">
            <FormField control={form.control} name="title" render={({ field }) => (
              <FormItem><FormLabel>Project title</FormLabel><FormControl><Input placeholder="e.g., College ERP System" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="description" render={({ field }) => (
              <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="Goal, your role, outcome" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="tag" render={({ field }) => (
              <FormItem><FormLabel>Project type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                  <SelectContent>{PROJECT_TAGS.map((tag) => (<SelectItem key={tag} value={tag}>{tag}</SelectItem>))}</SelectContent>
                </Select><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="tech" render={({ field }) => (
              <FormItem><FormLabel>Tools / Tech (comma separated)</FormLabel><FormControl>
                <Input placeholder="e.g., React, Python, Excel" value={field.value.join(", ")} onChange={(e) => field.onChange(e.target.value.split(",").map((t) => t.trim()).filter(Boolean))} />
              </FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="codeLink" render={({ field }) => (
              <FormItem><FormLabel>Code link (optional)</FormLabel><FormControl><Input placeholder="https://github.com/..." {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="liveLink" render={({ field }) => (
              <FormItem><FormLabel>Live link (optional)</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <div className="flex gap-2 pt-2">
              <Button type="submit">Save project</Button>
              <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
