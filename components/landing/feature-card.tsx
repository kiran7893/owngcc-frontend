import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
}

export function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <Card className="text-center transition-all hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="flex flex-col items-center p-6">
        <h4 className="mt-2 font-semibold text-primary">{title}</h4>
        <p className="mt-3 text-sm text-muted-foreground">{description}</p>
        <div className="mt-4">
          <Star className="h-5 w-5 fill-brand-400 text-brand-400" />
        </div>
      </CardContent>
    </Card>
  );
}
