"use client";

import { useState } from "react";
import type { Student } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Upload } from "lucide-react";

interface ProfileCardProps {
  student: Student;
}

export function ProfileCard({ student }: ProfileCardProps) {
  const [preview, setPreview] = useState(student.photo || "");

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
  }

  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            {preview && <AvatarImage src={preview} alt={student.name} />}
            <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-lg font-medium">{student.name}</h3>
            <p className="text-sm text-muted-foreground">
              {student.academic.college}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Status:{" "}
              <span className="font-medium text-foreground">
                {student.status}
              </span>
            </p>
          </div>
        </div>
        <div className="mt-4">
          <Button variant="outline" size="sm" asChild>
            <label className="flex cursor-pointer items-center gap-2">
              <Upload className="h-4 w-4" />
              Upload photo
              <Input
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="hidden"
              />
            </label>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
