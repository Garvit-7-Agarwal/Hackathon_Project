import { LoaderCircle } from "lucide-react";

export default function LoadingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
      <LoaderCircle className="h-12 w-12 animate-spin mb-4 text-primary" />
      <h3 className="text-lg font-semibold text-foreground">
        Analyzing Your Future...
      </h3>
      <p className="max-w-xs">
        Our AI is crafting your personalized career roadmap. This may take a moment.
      </p>
    </div>
  );
}
