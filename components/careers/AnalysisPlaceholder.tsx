import { Compass } from "lucide-react";

interface AnalysisPlaceholderProps {
    hasSkills: boolean;
}

export default function AnalysisPlaceholder({ hasSkills }: AnalysisPlaceholderProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
      <Compass className="h-16 w-16 mb-4 text-primary/30" />
      <h3 className="text-lg font-semibold text-foreground mb-2">
        Ready to Navigate Your Career?
      </h3>
      <p className="max-w-xs">
        {hasSkills 
            ? "Now, select a career path from the list to generate your personalized roadmap."
            : "Start by entering your skills and let our AI guide you to your future."
        }
      </p>
    </div>
  );
}
