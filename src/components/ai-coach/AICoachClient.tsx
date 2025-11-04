// This component is no longer used by the new AI Coach page UI.
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateRecommendations, RecommendationState } from '@/app/ai-coach/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState: RecommendationState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

export function AICoachClient() {
  const [state, formAction] = useFormState(generateRecommendations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid gap-6">
      <form action={formAction}>
        <Card>
          <CardHeader>
            <CardTitle>Learner Profile</CardTitle>
            <CardDescription>
              Provide details about your learning journey so our AI can create a
              tailored plan for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="certificationGoals">Certification Goals</Label>
              <Textarea
                id="certificationGoals"
                name="certificationGoals"
                placeholder="e.g., 'Pass the PMP exam within 6 months', 'Become a certified AWS Solutions Architect'."
              />
              {state.errors?.certificationGoals && (
                <p className="text-sm text-destructive">{state.errors.certificationGoals[0]}</p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="skillSet">Current Skill Set</Label>
              <Textarea
                id="skillSet"
                name="skillSet"
                placeholder="e.g., 'Proficient in Python and SQL', 'Basic understanding of project management principles'."
              />
              {state.errors?.skillSet && (
                <p className="text-sm text-destructive">{state.errors.skillSet[0]}</p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="performanceMetrics">Performance Metrics</Label>
              <Textarea
                id="performanceMetrics"
                name="performanceMetrics"
                placeholder="e.g., 'Average grade of 80% in practice exams', 'Struggling with data structure concepts'."
              />
              {state.errors?.performanceMetrics && (
                <p className="text-sm text-destructive">{state.errors.performanceMetrics[0]}</p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="previousActivity">Previous Activity</Label>
              <Textarea
                id="previousActivity"
                name="previousActivity"
                placeholder="e.g., 'Completed 'Intro to Project Management' course', 'Watched videos on Agile methodologies'."
              />
              {state.errors?.previousActivity && (
                <p className="text-sm text-destructive">{state.errors.previousActivity[0]}</p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>

      {state.learningPath && (
        <Card>
          <CardHeader>
            <CardTitle>Your Personalized Learning Path</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                {state.learningPath.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
