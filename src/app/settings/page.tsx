
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language-context";

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto max-w-2xl p-4 sm:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>{t('settings.title')}</CardTitle>
          <CardDescription>{t('settings.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <p>{t('settings.content')}</p>
        </CardContent>
      </Card>
    </div>
  );
}
