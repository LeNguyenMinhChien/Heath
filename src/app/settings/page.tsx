
"use client";

import { BellRing, Moon, Palette, Shield, Trash2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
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
        <CardContent className="space-y-8">
          {/* Appearance Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Palette className="h-5 w-5" />
              {t('settings.appearance.title')}
            </h3>
            <div className="space-y-4 rounded-md border p-4">
              <div className="flex items-center justify-between">
                <label htmlFor="theme" className="flex flex-col gap-1">
                  <span className="font-medium">{t('settings.appearance.theme.title')}</span>
                  <span className="text-sm text-muted-foreground">{t('settings.appearance.theme.description')}</span>
                </label>
                <Button variant="outline" size="icon" id="theme">
                    <Moon className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <BellRing className="h-5 w-5" />
              {t('settings.notifications.title')}
            </h3>
            <div className="space-y-4 rounded-md border p-4">
              <div className="flex items-center justify-between">
                <label htmlFor="goal-reminders" className="flex flex-col gap-1">
                  <span className="font-medium">{t('settings.notifications.reminders.title')}</span>
                  <span className="text-sm text-muted-foreground">{t('settings.notifications.reminders.description')}</span>
                </label>
                <Switch id="goal-reminders" />
              </div>
              <Separator />
               <div className="flex items-center justify-between">
                <label htmlFor="weekly-summary" className="flex flex-col gap-1">
                  <span className="font-medium">{t('settings.notifications.summary.title')}</span>
                  <span className="text-sm text-muted-foreground">{t('settings.notifications.summary.description')}</span>
                </label>
                <Switch id="weekly-summary" defaultChecked />
              </div>
            </div>
          </div>

          {/* Account Section */}
          <div className="space-y-4">
             <h3 className="flex items-center gap-2 text-lg font-semibold">
              <User className="h-5 w-5" />
              {t('settings.account.title')}
            </h3>
            <div className="space-y-4 rounded-md border p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">{t('settings.account.password.title')}</p>
                        <p className="text-sm text-muted-foreground">{t('settings.account.password.description')}</p>
                    </div>
                    <Button variant="outline">{t('settings.account.password.button')}</Button>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                     <div>
                        <p className="font-medium text-destructive">{t('settings.account.delete.title')}</p>
                        <p className="text-sm text-muted-foreground">{t('settings.account.delete.description')}</p>
                    </div>
                    <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        {t('settings.account.delete.button')}
                    </Button>
                </div>
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
