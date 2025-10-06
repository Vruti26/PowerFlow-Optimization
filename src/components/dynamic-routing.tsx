'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getAlternativeRouting, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { BrainCircuit, Loader, Lightbulb, DollarSign, DraftingCompass } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <BrainCircuit className="mr-2 h-4 w-4" />
          Suggest Alternative Routing
        </>
      )}
    </Button>
  );
}

export default function DynamicRouting() {
  const [state, formAction] = useFormState(getAlternativeRouting, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== 'Successfully generated suggestion.' && !state.errors) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Dynamic Routing AI</CardTitle>
        <CardDescription>
          Describe current grid conditions to get an AI-powered routing suggestion.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="gridConditions">Grid Conditions</Label>
            <Textarea
              id="gridConditions"
              name="gridConditions"
              placeholder="e.g., 'High demand downtown, low solar output due to clouds...'"
              rows={4}
              required
              aria-describedby="grid-conditions-error"
            />
            {state.errors?.gridConditions && (
              <p id="grid-conditions-error" className="text-sm font-medium text-destructive">
                {state.errors.gridConditions[0]}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
      {state.data && (
        <CardContent className="space-y-4 border-t pt-6 animate-in fade-in-50">
          <h3 className="text-lg font-semibold">AI Suggestion</h3>
          <div className="space-y-4">
             <div className="flex items-start gap-4">
              <div className="flex-shrink-0 pt-1">
                <DraftingCompass className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold">Suggested Routing</h4>
                <p className="text-sm text-muted-foreground">{state.data.suggestedRouting}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 pt-1">
                <Lightbulb className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold">Reasoning</h4>
                <p className="text-sm text-muted-foreground">{state.data.reasoning}</p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <div className="flex-shrink-0 pt-1">
                <DollarSign className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold">Estimated Savings</h4>
                <p className="text-sm text-muted-foreground">{state.data.estimatedCostSavings}</p>
              </div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
