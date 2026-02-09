import { Badge } from "@/components/ui/badge";

interface SkillsProps {
  skills: string[];
  summary: string;
}

export function Skills({ skills, summary }: SkillsProps) {
  return (
    <div className="mt-3">
      <p className="text-sm text-muted-foreground">{summary}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Badge key={skill} variant="secondary">
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  );
}
