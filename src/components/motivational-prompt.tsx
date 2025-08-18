import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function MotivationalPrompt() {
  return (
    <Card className="bg-accent/20 border-accent">
      <CardHeader className="flex-row items-center gap-2 space-y-0">
        <Sparkles className="h-5 w-5 text-accent-foreground" />
        <h3 className="font-semibold text-accent-foreground">Personalized Prompt</h3>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-accent-foreground/80">
          You&apos;re doing great with your steps this week! Just a little more to hit your water goal for today. Keep it up!
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" className="ml-auto bg-background/50">
          Generate New Prompt
        </Button>
      </CardFooter>
    </Card>
  );
}
