"use client";

import type { OnboardingState } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface StepReviewProps {
  state: OnboardingState;
  onBack: () => void;
  onFinish: () => void;
}

export function StepReview({ state, onBack, onFinish }: StepReviewProps) {
  const sections = [
    { title: "Profile", content: `${state.name || "—"} • ${state.college || "—"}` },
    { title: "Academic", content: `${state.degree || "—"}${state.branch ? ` • ${state.branch}` : ""} • ${state.gradYear || "—"}` },
    { title: "Skills", content: [(state.skills.technical || []).join(", "), (state.skills.professional || []).join(", ")].filter(Boolean).join(" • ") || "—" },
    { title: "Projects", content: `${state.projects.length} project(s)` },
    { title: "Preferences", content: `${state.preferences.roles.join(", ") || "—"} • ${state.preferences.employmentType} • ${state.preferences.workMode}` },
  ];

  return (
    <div>
      <h4 className="font-semibold">You&apos;re all set!</h4>
      <p className="mt-1 text-sm text-muted-foreground">Your profile is ready to be discovered by hiring partners on OwnGCC.</p>
      <div className="mt-4 space-y-3">
        {sections.map((s) => (
          <Card key={s.title} className="bg-muted/50">
            <CardContent className="p-4">
              <p className="font-medium">{s.title}</p>
              <p className="text-sm text-muted-foreground">{s.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">Your information is only visible to verified recruiters on OwnGCC.</p>
      <div className="mt-6 flex justify-between">
        <Button type="button" variant="outline" onClick={onBack}>Back</Button>
        <Button type="button" onClick={onFinish}>Go to Dashboard</Button>
      </div>
    </div>
  );
}
