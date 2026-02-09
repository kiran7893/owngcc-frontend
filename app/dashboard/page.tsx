import student from "@/lib/data/student";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileCard } from "@/components/dashboard/profile-card";
import { AcademicCard } from "@/components/dashboard/academic-card";
import { Skills } from "@/components/dashboard/skills";
import { Projects } from "@/components/dashboard/projects";
import { Preferences } from "@/components/dashboard/preferences";

export default function DashboardPage() {
  const allSkills = [
    ...student.skills.technical,
    ...student.skills.professional,
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-1">
          <ProfileCard student={student} />
          <AcademicCard academic={student.academic} />
        </div>

        {/* Right column */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Skills &amp; Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <Skills skills={allSkills} summary={student.experienceSummary} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <Projects projects={student.projects} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Career Preferences</CardTitle>
            </CardHeader>
            <CardContent>
              <Preferences preferences={student.preferences} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
