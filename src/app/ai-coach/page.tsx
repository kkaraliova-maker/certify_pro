import { AICoachClient } from "@/components/ai-coach/AICoachClient";
import { BrainCircuit } from "lucide-react";

export default function AiCoachPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center gap-4">
        <BrainCircuit className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          AI Certification Coach
        </h1>
      </div>
      <p className="text-muted-foreground">
        Get personalized learning path recommendations based on your performance, goals, and skills.
      </p>
      <AICoachClient />
    </div>
  );
}
