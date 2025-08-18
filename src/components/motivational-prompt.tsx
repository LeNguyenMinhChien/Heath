
"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language-context";

export default function MotivationalPrompt() {
  const { t } = useLanguage();
  return (
    <Card className="bg-accent/20 border-accent">
      <CardHeader className="flex-row items-center gap-2 space-y-0">
        <Sparkles className="h-5 w-5 text-accent-foreground" />
        <h3 className="font-semibold text-accent-foreground">{t('motivation.title')}</h3>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-accent-foreground/80">
          {t('motivation.prompt')}
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" className="ml-auto bg-background/50">
          {t('motivation.button')}
        </Button>
      </CardFooter>
    </Card>
  );
}
