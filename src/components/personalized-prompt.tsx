
"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language-context";
import { useState } from "react";
import { suggestMenu, MenuSuggestionInput } from "@/ai/flows/menu-suggestion-flow";
import { Skeleton } from "./ui/skeleton";

type PersonalizedPromptProps = {
  bmi: number;
  gender: string | null;
  weight: number;
  height: number | null;
};

export default function PersonalizedPrompt({ bmi, gender, weight, height }: PersonalizedPromptProps) {
  const { t } = useLanguage();
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getWeightGoal = () => {
    if (!height || bmi === 0) return 'maintain';
    if (bmi < 18.5) return 'gain';
    if (bmi >= 25) return 'loss';
    return 'maintain';
  }

  const handleGeneratePrompt = async () => {
    if (!gender || !height) {
      // Maybe show a toast message to complete profile
      console.error("Gender or height is not available.");
      return;
    }

    setLoading(true);
    setSuggestion(null);

    try {
      const input: MenuSuggestionInput = {
        bmi,
        gender,
        weight,
        height,
        goal: getWeightGoal(),
      };
      const response = await suggestMenu(input);
      setSuggestion(response.suggestion);
    } catch (error) {
      console.error("Error generating suggestion:", error);
      // Optionally, show an error toast to the user
    } finally {
      setLoading(false);
    }
  };

  const isButtonDisabled = loading || !gender || !height;

  return (
    <Card className="bg-accent/20 border-accent">
      <CardHeader className="flex-row items-center gap-2 space-y-0">
        <Sparkles className="h-5 w-5 text-accent-foreground" />
        <h3 className="font-semibold text-accent-foreground">{t('motivation.title')}</h3>
      </CardHeader>
      <CardContent className="min-h-[80px]">
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-[80%]" />
            <Skeleton className="h-4 w-[90%]" />
            <Skeleton className="h-4 w-[70%]" />
          </div>
        ) : (
          <p className="text-sm text-accent-foreground/80 whitespace-pre-wrap">
            {suggestion ?? t('motivation.prompt')}
          </p>
        )}
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" className="ml-auto bg-background/50" onClick={handleGeneratePrompt} disabled={isButtonDisabled}>
          {loading ? t('motivation.loading_button') : t('motivation.button')}
        </Button>
      </CardFooter>
    </Card>
  );
}
