"use client";

import { useState } from "react";
import type { Preferences as PreferencesType } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const ROLE_OPTIONS = [
  "Frontend Engineer",
  "Fullstack Engineer",
  "Data Analyst",
  "UI/UX Designer",
];
const EMPLOYMENT_TYPES = ["Internship", "Full-time", "Contract"] as const;
const WORK_MODES = ["Remote", "Hybrid", "Onsite"] as const;

interface PreferencesProps {
  preferences: PreferencesType;
}

export function Preferences({ preferences }: PreferencesProps) {
  const [roles, setRoles] = useState<string[]>(preferences.roles || []);
  const [type, setType] = useState(preferences.employmentType || "Full-time");
  const [mode, setMode] = useState(preferences.workMode || "Remote");

  function toggleRole(role: string) {
    if (roles.includes(role)) setRoles(roles.filter((r) => r !== role));
    else setRoles([...roles, role]);
  }

  return (
    <div className="mt-3 space-y-4">
      <div>
        <Label>Preferred roles</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          {ROLE_OPTIONS.map((r) => (
            <Button
              key={r}
              type="button"
              variant={roles.includes(r) ? "default" : "secondary"}
              size="sm"
              onClick={() => toggleRole(r)}
            >
              {r}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <Label>Employment type</Label>
        <div className="mt-2 flex gap-2">
          {EMPLOYMENT_TYPES.map((t) => (
            <Button
              key={t}
              type="button"
              variant={type === t ? "default" : "outline"}
              size="sm"
              onClick={() => setType(t)}
            >
              {t}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <Label>Work mode</Label>
        <div className="mt-2 flex gap-2">
          {WORK_MODES.map((m) => (
            <Button
              key={m}
              type="button"
              variant={mode === m ? "default" : "outline"}
              size="sm"
              onClick={() => setMode(m)}
            >
              {m}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
