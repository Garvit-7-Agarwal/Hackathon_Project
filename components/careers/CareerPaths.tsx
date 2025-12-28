"use client";

import type { Career } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { BriefcaseBusiness, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface CareerPathsProps {
  careers: Career[];
  onSelectCareer: (career: Career) => void;
  selectedCareerId?: string;
  disabled: boolean;
}

export default function CareerPaths({
  careers,
  onSelectCareer,
  selectedCareerId,
  disabled
}: CareerPathsProps) {
  return (
    <div className="space-y-4">
      {careers.map((career, index) => (
        <Card
          key={career.id}
          onClick={() => !disabled && onSelectCareer(career)}
          className={cn(
            "cursor-pointer transition-all duration-300 hover:border-primary/80 hover:shadow-lg animate-fade-in-up",
            selectedCareerId === career.id ? "border-primary bg-primary/10" : "border-border",
            disabled ? 'opacity-50 cursor-not-allowed' : ''
          )}
          style={{ animationDelay: `${index * 100}ms`, opacity: 0 }}
        >
          <CardHeader>
            <div className="flex items-center gap-4">
                <BriefcaseBusiness className="w-8 h-8 text-primary" />
                <div>
                    <CardTitle className="font-headline">{career.name}</CardTitle>
                    <CardDescription className="mt-1">{career.description}</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {career.requiredSkills.slice(0, 4).map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
              {career.requiredSkills.length > 4 && (
                <Badge variant="outline">+{career.requiredSkills.length - 4} more</Badge>
              )}
            </div>
          </CardContent>
           <CardFooter className="flex justify-between text-sm text-muted-foreground">
              <span>Avg. Salary: {career.avgSalary}</span>
              <span className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4" /> {career.trend}
              </span>
           </CardFooter>
        </Card>
      ))}
    </div>
  );
}
