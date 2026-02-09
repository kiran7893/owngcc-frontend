"use client";

import { useState } from "react";
import type { Preferences } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Zap } from "lucide-react";

const ROLE_CATEGORIES = ["Technical","Business & Operations","Design & Creative","Finance & HR","Other"] as const;

const CATEGORY_ROLES: Record<string, string[]> = {
  Technical: ["Frontend Engineer","Backend Engineer","Full Stack Developer","Data Analyst","DevOps Engineer","QA Engineer","SDE Intern"],
  "Business & Operations": ["Business Analyst","Operations Executive","Sales Executive","Business Development Associate","Customer Success Associate","Operations Intern"],
  "Design & Creative": ["UI/UX Designer","Graphic Designer","Product Designer","Content Creator","Social Media Manager"],
  "Finance & HR": ["HR Executive","Talent Acquisition Intern","HR Operations","Finance Analyst","Accounts Executive"],
};

const JOB_TYPES = ["Internship", "Full-time", "Contract"] as const;
const WORK_MODES = ["Remote", "Hybrid", "Onsite"] as const;

interface StepPreferencesProps {
  preferences: Preferences;
  onUpdate: (preferences: Preferences) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepPreferences({ preferences, onUpdate, onNext, onBack }: StepPreferencesProps) {
  const [customRoleCategory, setCustomRoleCategory] = useState("");

  function toggleRole(role: string) {
    const roles = preferences.roles || [];
    if (roles.includes(role)) onUpdate({ ...preferences, roles: roles.filter((r) => r !== role) });
    else if (roles.length < 3) onUpdate({ ...preferences, roles: [...roles, role] });
  }

  const availableRoles = preferences.roleCategory === "Other" ? [] : CATEGORY_ROLES[preferences.roleCategory] || [];
  const hasSelection =
    preferences.roles.length > 0 ||
    (preferences.roleCategory === "Other" && !!preferences.customRoles?.trim());

  return (
    <div>
      <h4 className="font-semibold">Your career preferences</h4>
      <p className="mt-1 text-sm text-muted-foreground">This helps OwnGCC match you with the right opportunities faster.</p>
      <div className="mt-4 space-y-5">
        <div>
          <Label>Role category</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {ROLE_CATEGORIES.map((cat) => (
              <Button key={cat} type="button" variant={preferences.roleCategory === cat ? "default" : "secondary"} size="sm"
                onClick={() => { onUpdate({ ...preferences, roleCategory: cat, roles: [] }); if (cat !== "Other") setCustomRoleCategory(""); }}>{cat}</Button>
            ))}
          </div>
          {preferences.roleCategory === "Other" && (
            <div className="mt-2">
              <Input placeholder="Specify role category (e.g., Sustainability, Legal)" value={customRoleCategory} onChange={(e) => setCustomRoleCategory(e.target.value)} />
              <p className="mt-1 text-xs text-muted-foreground">This custom category will guide suggested roles.</p>
            </div>
          )}
        </div>
        <div>
          <Label>Preferred roles</Label>
          <p className="text-xs text-muted-foreground">Select up to 3 roles that best describe what you want to work on.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {availableRoles.map((role) => (
              <Button key={role} type="button" variant={preferences.roles.includes(role) ? "default" : "secondary"} size="sm" onClick={() => toggleRole(role)}>{role}</Button>
            ))}
            {preferences.roleCategory === "Other" && (
              <Input placeholder="Add preferred role (free text)" value={preferences.customRoles || ""} onChange={(e) => onUpdate({ ...preferences, customRoles: e.target.value })} />
            )}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Checkbox id="openToMultiple" checked={preferences.openToMultiple} onCheckedChange={(checked) => onUpdate({ ...preferences, openToMultiple: checked === true })} />
            <label htmlFor="openToMultiple" className="text-sm">I&apos;m open to multiple roles based on opportunities</label>
          </div>
        </div>
        <div>
          <Label>Job type</Label>
          <p className="text-xs text-muted-foreground">You can change this anytime as your goals evolve.</p>
          <div className="mt-2 flex gap-2">
            {JOB_TYPES.map((t) => (<Button key={t} type="button" variant={preferences.employmentType === t ? "default" : "secondary"} size="sm" onClick={() => onUpdate({ ...preferences, employmentType: t })}>{t}</Button>))}
          </div>
        </div>
        <div>
          <Label>Work mode</Label>
          <p className="text-xs text-muted-foreground">Choose the work environment you&apos;re most comfortable with.</p>
          <div className="mt-2 flex gap-2">
            {WORK_MODES.map((m) => (<Button key={m} type="button" variant={preferences.workMode === m ? "default" : "secondary"} size="sm" onClick={() => onUpdate({ ...preferences, workMode: m })}>{m}</Button>))}
          </div>
        </div>
        <Badge variant="secondary" className="gap-2"><Zap className="h-3.5 w-3.5" />Used for smart role matching</Badge>
        <p className="text-sm text-muted-foreground">
          <strong>Summary:</strong> {preferences.roleCategory} &bull; {preferences.roles.join(", ") || "No specific roles selected"} &bull; {preferences.employmentType} &bull; {preferences.workMode}
          {preferences.openToMultiple ? " • Open to multiple roles" : ""}
        </p>
      </div>
      <div className="mt-6 flex justify-between">
        <Button type="button" variant="outline" onClick={onBack}>Back</Button>
        <Button type="button" onClick={onNext} disabled={!hasSelection}>Next</Button>
      </div>
    </div>
  );
}
