"use client";

import type { SkillGapAnalysisOutput } from "@/ai/flows/skill-gap-analysis";
import type { Career } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BookOpen, CheckCircle, Sparkles, Target } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";

interface RoadmapProps {
  analysis: SkillGapAnalysisOutput;
  career: Career;
}

export default function Roadmap({ analysis, career }: RoadmapProps) {
  const { summary, missingSkills } = analysis;

  return (
    <ScrollArea className="h-full">
      <div className="space-y-6 animate-fade-in-up" style={{opacity: 0}}>
        <Card className="bg-primary/10">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline text-lg">AI Summary</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{summary}</p>
          </CardContent>
        </Card>

        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Your Roadmap to become a {career.name}
          </h3>
          <div className="relative flex flex-col gap-6 pl-6 before:absolute before:left-0 before:top-2 before:h-full before:w-px before:bg-border">
            {missingSkills.length === 0 ? (
                 <div className="relative flex items-center gap-4 animate-fade-in-up" style={{opacity: 0}}>
                    <span className="absolute left-[-24px] top-1.5 z-10 -translate-x-1/2">
                        <CheckCircle className="h-5 w-5 text-green-500 bg-background" />
                    </span>
                    <p className="text-green-400">You have all the required skills. Great job!</p>
                </div>
            ) : (
                missingSkills.map((skill, index) => (
                    <div key={skill} className="relative flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: `${index * 150}ms`, opacity: 0 }}>
                        <span className="absolute left-[-24px] top-1.5 z-10 -translate-x-1/2">
                            <BookOpen className="h-5 w-5 text-primary bg-background" />
                        </span>
                        <div>
                            <h4 className="font-semibold">{skill}</h4>
                            <p className="text-sm text-muted-foreground">
                            Focus on learning this skill to bridge the gap.
                            </p>
                        </div>
                    </div>
                ))
            )}
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}
