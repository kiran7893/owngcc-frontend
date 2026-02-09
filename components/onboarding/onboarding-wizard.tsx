"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { OnboardingState, Project, Preferences, Skills } from "@/lib/types";
import type { BasicInfoValues, AcademicValues } from "@/lib/schemas/onboarding";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StepBasicInfo } from "./step-basic-info";
import { StepAcademic } from "./step-academic";
import { StepSkills } from "./step-skills";
import { StepProjects } from "./step-projects";
import { StepPreferences } from "./step-preferences";
import { StepReview } from "./step-review";

const TOTAL_STEPS = 6;

const initialState: OnboardingState = {
  name: "", email: "", contact: "", location: "",
  college: "", degree: "", branch: "", gradYear: "",
  skills: { technical: [], professional: [] }, skillType: "technical",
  experience: "", projects: [],
  preferences: { roles: [], employmentType: "Internship", workMode: "Remote", roleCategory: "Technical", openToMultiple: false },
};

export function OnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [state, setState] = useState<OnboardingState>(initialState);

  const remaining = Math.max(0, TOTAL_STEPS - step);
  const progress = Math.round(((step - 1) / (TOTAL_STEPS - 1)) * 100);

  function next() { setStep((s) => Math.min(TOTAL_STEPS, s + 1)); }
  function back() { setStep((s) => Math.max(1, s - 1)); }

  function handleBasicInfo(values: BasicInfoValues) { setState((s) => ({ ...s, ...values })); next(); }
  function handleAcademic(values: AcademicValues) { setState((s) => ({ ...s, ...values })); next(); }
  function handleSkillsUpdate(skills: Skills, experience: string) { setState((s) => ({ ...s, skills, experience })); }
  function handleProjectsUpdate(projects: Project[]) { setState((s) => ({ ...s, projects })); }
  function handlePreferencesUpdate(preferences: Preferences) { setState((s) => ({ ...s, preferences })); }

  function handleFinish() {
    localStorage.setItem("ogg_profile", JSON.stringify(state));
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-[85vh] items-center justify-center py-8">
      <Card className="w-[90vw] max-w-4xl">
        <CardContent className="p-6">
          <div className="mb-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Onboarding — Step {step} / {TOTAL_STEPS}</h3>
              <span className="text-sm text-muted-foreground">Take your time — you can edit later</span>
            </div>
            <div className="mt-3">
              <Progress value={progress} className="h-2" />
              <p className="mt-2 text-sm text-muted-foreground">
                {remaining > 0 ? `Almost there — ${remaining} more step${remaining > 1 ? "s" : ""} to go` : "One last step — you're almost done!"}
              </p>
            </div>
          </div>
          <div className="mt-6">
            {step === 1 && <StepBasicInfo defaultValues={{ name: state.name, email: state.email, contact: state.contact, location: state.location }} onNext={handleBasicInfo} onResumeChange={(name) => setState((s) => ({ ...s, resumeName: name }))} resumeName={state.resumeName} />}
            {step === 2 && <StepAcademic defaultValues={{ college: state.college, degree: state.degree, branch: state.branch, gradYear: state.gradYear }} onNext={handleAcademic} onBack={back} />}
            {step === 3 && <StepSkills skills={state.skills} experience={state.experience} degree={state.degree} onUpdate={handleSkillsUpdate} onNext={next} onBack={back} />}
            {step === 4 && <StepProjects projects={state.projects} onUpdate={handleProjectsUpdate} onNext={next} onBack={back} />}
            {step === 5 && <StepPreferences preferences={state.preferences} onUpdate={handlePreferencesUpdate} onNext={next} onBack={back} />}
            {step === 6 && <StepReview state={state} onBack={back} onFinish={handleFinish} />}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">Your information is only visible to verified recruiters on OwnGCC.</p>
        </CardContent>
      </Card>
    </div>
  );
}
