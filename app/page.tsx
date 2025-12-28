"use client";

import React, { useState, useTransition } from "react";
import type { SkillGapAnalysisOutput } from "@/ai/flows/skill-gap-analysis";
import type { Career } from "@/lib/data";
import { CAREER_PATHS } from "@/lib/data";
import { performSkillGapAnalysis } from "@/app/actions";

import Header from "@/components/layout/Header";
import SkillInput from "@/components/careers/SkillInput";
import CareerPaths from "@/components/careers/CareerPaths";
import AnalysisPlaceholder from "@/components/careers/AnalysisPlaceholder";
import LoadingAnimation from "@/components/careers/LoadingAnimation";
import Roadmap from "@/components/careers/Roadmap";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [userSkills, setUserSkills] = useState<string[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [analysis, setAnalysis] = useState<SkillGapAnalysisOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSkillsSubmit = (skills: string[]) => {
    setUserSkills(skills);
    setSelectedCareer(null);
    setAnalysis(null);
    toast({
      title: "Skills Updated!",
      description: "Select a career path to see your analysis.",
    });
  };

  const handleSelectCareer = (career: Career) => {
    if (userSkills.length === 0) {
      toast({
        variant: "destructive",
        title: "No Skills Entered",
        description: "Please enter your skills before analyzing a career path.",
      });
      return;
    }
    setSelectedCareer(career);
    setAnalysis(null);

    startTransition(async () => {
      try {
        const result = await performSkillGapAnalysis({
          userSkills,
          careerPathSkills: career.requiredSkills,
          careerPathName: career.name,
        });
        setAnalysis(result);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description:
            "There was an error generating your career roadmap. Please try again.",
        });
        setSelectedCareer(null);
      }
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4 font-headline">
            Find Your Future Career Path
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Enter your skills and let our AI engine recommend and analyze career
            paths for you.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <SkillInput onSkillsSubmit={handleSkillsSubmit} isPending={isPending} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8 xl:gap-12">
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-foreground font-headline">
              1. Select a Career Path
            </h2>
            <CareerPaths
              careers={CAREER_PATHS}
              onSelectCareer={handleSelectCareer}
              selectedCareerId={selectedCareer?.id}
              disabled={isPending}
            />
          </div>
          <div className="flex flex-col gap-6 mt-12 lg:mt-0">
            <h2 className="text-2xl font-bold text-foreground font-headline">
              2. Your Personalized Roadmap
            </h2>
            <Card className="min-h-[400px] flex-grow">
              <CardContent className="p-6 h-full">
                {isPending ? (
                  <LoadingAnimation />
                ) : analysis && selectedCareer ? (
                  <Roadmap analysis={analysis} career={selectedCareer} />
                ) : (
                  <AnalysisPlaceholder hasSkills={userSkills.length > 0} />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
