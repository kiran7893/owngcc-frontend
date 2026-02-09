import type { Academic } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AcademicCardProps {
  academic: Academic;
}

export function AcademicCard({ academic }: AcademicCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Academic Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div>
          <span className="text-muted-foreground">College:</span>{" "}
          {academic.college}
        </div>
        <div>
          <span className="text-muted-foreground">Degree:</span>{" "}
          {academic.degree}
        </div>
        <div>
          <span className="text-muted-foreground">Graduation:</span>{" "}
          {academic.graduationYear}
        </div>
      </CardContent>
    </Card>
  );
}
