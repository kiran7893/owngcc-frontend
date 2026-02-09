import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
  imageSrc: string;
  rating: number;
}

export function TestimonialCard({
  name,
  role,
  quote,
  imageSrc,
  rating,
}: TestimonialCardProps) {
  return (
    <Card className="text-center transition-all hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="flex flex-col items-center p-6">
        <Image
          src={imageSrc}
          alt={name}
          width={96}
          height={96}
          className="rounded-full object-cover shadow-md"
        />
        <div className="mt-4 text-lg font-medium">{name}</div>
        <div className="text-sm text-primary">{role}</div>
        <p className="mt-4 text-sm text-muted-foreground">
          &ldquo;{quote}&rdquo;
        </p>
        <div className="mt-4 flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < rating
                  ? "fill-brand-400 text-brand-400"
                  : "fill-muted text-muted"
              }`}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
