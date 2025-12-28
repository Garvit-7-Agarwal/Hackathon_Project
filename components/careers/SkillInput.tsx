"use client";

import React, { useState } from "react";
import { X, Sparkles, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface SkillInputProps {
  onSkillsSubmit: (skills: string[]) => void;
  isPending: boolean;
}

export default function SkillInput({ onSkillsSubmit, isPending }: SkillInputProps) {
  const [skills, setSkills] = useState<string[]>(['Python', 'JavaScript', 'SQL']);
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && inputValue.trim()) {
      event.preventDefault();
      addSkill(inputValue.trim());
    }
  };

  const addSkill = (skill: string) => {
    if (skill && !skills.includes(skill)) {
      setSkills([...skills, skill]);
      setInputValue("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSkillsSubmit(skills);
  }

  return (
    <Card className="shadow-lg border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline">Your Skills</CardTitle>
        <CardDescription>
          Enter your current skills. Press Enter to add a skill.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="w-full p-2 border rounded-lg flex flex-wrap items-center gap-2 bg-background">
            {skills.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-1 bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="rounded-full hover:bg-muted"
                  aria-label={`Remove ${skill}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
            <Input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g., React"
              className="flex-grow bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto"
            />
          </div>
          <Button type="submit" className="w-full" disabled={isPending || skills.length === 0}>
            {isPending ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <Sparkles />
            )}
            <span>
              {isPending ? "Analyzing..." : "Analyze Career Paths"}
            </span>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
