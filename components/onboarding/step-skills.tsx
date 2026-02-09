"use client";

import { useState, type KeyboardEvent } from "react";
import type { Skills } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { X } from "lucide-react";

function getSuggestedSkills(degree: string): string[] {
  const d = (degree || "").toLowerCase();
  if (d.includes("computer") || d.includes("cs") || d.includes("engineering")) return ["React", "TypeScript", "Node.js", "SQL", "Git"];
  if (d.includes("data") || d.includes("analytics")) return ["Python", "SQL", "Pandas", "Tableau", "R"];
  return ["Communication", "Problem Solving", "Excel", "JavaScript"];
}

const PROFESSIONAL_SUGGESTIONS = ["Communication","Problem Solving","Sales & Negotiation","Client Handling","HR Operations","Digital Marketing"];

interface StepSkillsProps {
  skills: Skills;
  experience: string;
  degree: string;
  onUpdate: (skills: Skills, experience: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepSkills({ skills, experience, degree, onUpdate, onNext, onBack }: StepSkillsProps) {
  const [skillType, setSkillType] = useState<"technical" | "professional">("technical");
  const [localExperience, setLocalExperience] = useState(experience);

  function addSkill(skill: string) {
    if (!skill) return;
    const current = skills[skillType] || [];
    if (current.includes(skill)) return;
    onUpdate({ ...skills, [skillType]: [...current, skill] }, localExperience);
  }

  function removeSkill(skill: string, type: "technical" | "professional") {
    onUpdate({ ...skills, [type]: (skills[type] || []).filter((s) => s !== skill) }, localExperience);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      const val = e.currentTarget.value.trim();
      if (val) { addSkill(val); e.currentTarget.value = ""; }
    }
  }

  const hasSkills = (skills.technical?.length || 0) + (skills.professional?.length || 0) > 0;

  function handleNext() { onUpdate(skills, localExperience); onNext(); }

  return (
    <div>
      <h4 className="font-semibold">Skills, tools &amp; real-world experience</h4>
      <p className="mt-1 text-sm text-muted-foreground">Practical skills and real-world exposure matter more than job titles.</p>
      <div className="mt-4 space-y-4">
        <div>
          <Label>Skill type</Label>
          <Tabs value={skillType} onValueChange={(v) => setSkillType(v as "technical" | "professional")} className="mt-2">
            <TabsList><TabsTrigger value="technical">Technical</TabsTrigger><TabsTrigger value="professional">Professional</TabsTrigger></TabsList>
          </Tabs>
        </div>
        <div>
          <Label>Add skills</Label>
          <Input className="mt-1" placeholder={skillType === "technical" ? "e.g., React, Python, SQL" : "e.g., Communication, Sales"} onKeyDown={handleKeyDown} />
        </div>
        <div className="flex flex-wrap gap-2">
          {(skills.technical || []).map((sk) => (
            <Badge key={`t-${sk}`} variant="secondary" className="gap-1 pr-1">{sk}
              <button type="button" aria-label={`Remove ${sk}`} onClick={() => removeSkill(sk, "technical")} className="ml-1 rounded-full p-0.5 hover:bg-muted"><X className="h-3 w-3" /></button>
            </Badge>
          ))}
          {(skills.professional || []).map((sk) => (
            <Badge key={`p-${sk}`} variant="outline" className="gap-1 pr-1">{sk}
              <button type="button" aria-label={`Remove ${sk}`} onClick={() => removeSkill(sk, "professional")} className="ml-1 rounded-full p-0.5 hover:bg-muted"><X className="h-3 w-3" /></button>
            </Badge>
          ))}
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Suggested technical skills</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {getSuggestedSkills(degree).map((sug) => (
              <Button key={sug} type="button" variant="secondary" size="sm" onClick={() => { setSkillType("technical"); addSkill(sug); }}>{sug}</Button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Suggested professional skills</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {PROFESSIONAL_SUGGESTIONS.map((sug) => (
              <Button key={sug} type="button" variant="secondary" size="sm" onClick={() => {
                setSkillType("professional");
                if (!skills.professional?.includes(sug)) onUpdate({ ...skills, professional: [...(skills.professional || []), sug] }, localExperience);
              }}>{sug}</Button>
            ))}
          </div>
        </div>
        <div>
          <Label>Experience summary</Label>
          <p className="text-xs text-muted-foreground">Briefly describe what you&apos;ve worked on. Recruiters prefer concise summaries.</p>
          <Textarea className="mt-2" maxLength={500} placeholder="Briefly describe your experience in 2-3 lines" value={localExperience} onChange={(e) => setLocalExperience(e.target.value)} />
          <p className="mt-1 text-xs text-muted-foreground">{localExperience.length}/500</p>
        </div>
      </div>
      <div className="mt-6 flex justify-between">
        <Button type="button" variant="outline" onClick={onBack}>Back</Button>
        <Button type="button" onClick={handleNext} disabled={!hasSkills}>Next</Button>
      </div>
    </div>
  );
}
