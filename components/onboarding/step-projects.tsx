"use client";

import { useState } from "react";
import type { Project } from "@/lib/types";
import type { ProjectValues } from "@/lib/schemas/onboarding";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FolderOpen, Pencil, Trash2 } from "lucide-react";
import { ProjectForm } from "./project-form";

interface StepProjectsProps {
  projects: Project[];
  onUpdate: (projects: Project[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepProjects({ projects, onUpdate, onNext, onBack }: StepProjectsProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  function handleSave(values: ProjectValues) {
    const project: Project = { title: values.title, description: values.description, tag: values.tag, tech: values.tech, codeLink: values.codeLink || undefined, liveLink: values.liveLink || undefined };
    if (editIndex !== null) { const updated = [...projects]; updated[editIndex] = project; onUpdate(updated); }
    else onUpdate([...projects, project]);
    setFormOpen(false); setEditIndex(null);
  }

  const editingProject =
    editIndex !== null && projects[editIndex]
      ? { ...projects[editIndex], codeLink: projects[editIndex].codeLink ?? "", liveLink: projects[editIndex].liveLink ?? "" }
      : undefined;

  return (
    <div>
      <h4 className="font-semibold">Projects that showcase your skills</h4>
      <p className="mt-1 text-sm text-muted-foreground">Projects help recruiters evaluate real-world experience, not just resumes.</p>
      <div className="mt-4 space-y-3">
        {projects.length === 0 && !formOpen && (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <FolderOpen className="h-8 w-8 text-muted-foreground" />
              <p className="mt-2 font-medium">Showcase work that represents you</p>
              <p className="mt-1 text-sm text-muted-foreground">Academic, professional, or personal — all projects are valuable.</p>
              <Button className="mt-4" variant="outline" onClick={() => setFormOpen(true)}>Add your first project</Button>
            </CardContent>
          </Card>
        )}
        {projects.map((p, idx) => (
          <Card key={idx}>
            <CardContent className="flex items-start justify-between p-4">
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{p.title}</p>
                  <Badge variant="secondary" className="text-xs">{p.tag}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {p.tech.map((t, i) => (<Badge key={i} variant="outline" className="text-xs">{t}</Badge>))}
                </div>
              </div>
              <div className="ml-4 flex gap-1">
                <Button size="icon" variant="ghost" onClick={() => { setEditIndex(idx); setFormOpen(true); }}><Pencil className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => onUpdate(projects.filter((_, i) => i !== idx))}><Trash2 className="h-4 w-4" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {projects.length > 0 && !formOpen && (
          <div>
            <p className="text-sm text-muted-foreground">Even small or academic projects are valuable.</p>
            <Button className="mt-2" variant="outline" onClick={() => setFormOpen(true)}>Add project</Button>
          </div>
        )}
        {formOpen && <ProjectForm defaultValues={editingProject} isEditing={editIndex !== null} onSave={handleSave} onCancel={() => { setFormOpen(false); setEditIndex(null); }} />}
      </div>
      <div className="mt-6 flex justify-between">
        <Button type="button" variant="outline" onClick={onBack}>Back</Button>
        <Button type="button" onClick={onNext}>Next</Button>
      </div>
    </div>
  );
}
