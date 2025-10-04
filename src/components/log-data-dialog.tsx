
"use client";

import { PlusCircle, Scale, HeartPulse, Activity, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import React, { useState } from "react";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLanguage } from "@/contexts/language-context";
import { useAuth } from "@/contexts/auth-context";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, doc, setDoc } from "firebase/firestore";

const bloodPressureRegex = /^\d{2,3}\/\d{2,3}$/;

export function LogDataDialog() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const { user } = useAuth();

  const formSchema = z.object({
    heartRate: z.union([
      z.number().min(40, { message: t('validation.heartRate_min') }).max(180, { message: t('validation.heartRate_max') }),
      z.nan()
    ]).optional(),
    bloodPressure: z.string()
      .optional()
      .refine((val) => val === '' || val === undefined || bloodPressureRegex.test(val), {
        message: t('validation.bloodPressure_format'),
      })
      .refine((val) => {
        if (!val) return true;
        const [systolic, diastolic] = val.split('/').map(Number);
        return systolic >= 70 && systolic <= 190 && diastolic >= 40 && diastolic <= 100;
      }, {
        message: t('validation.bloodPressure_range'),
      }),
    weight: z.union([
      z.number().min(20, { message: t('validation.weight_min') }).max(300, { message: t('validation.weight_max') }),
      z.nan()
    ]).optional(),
    height: z.union([
      z.number().min(50, { message: t('validation.height_min') }).max(250, { message: t('validation.height_max') }),
      z.nan()
    ]).optional(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      heartRate: NaN,
      bloodPressure: "",
      weight: NaN,
      height: NaN,
    }
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
        toast({
            variant: "destructive",
            title: t('log_data.toast.error_title'),
            description: t('log_data.toast.auth_error'),
        });
        return;
    }

    const { height, ...healthMetrics } = values;

    if (height && !Number.isNaN(height)) {
      try {
        const userDocRef = doc(db, "users", user.uid);
        await setDoc(userDocRef, { height }, { merge: true });
      } catch (error) {
        console.error(t('log_data.toast.height_update_error'), error);
        toast({
            variant: "destructive",
            title: t('log_data.toast.error_title'),
            description: t('log_data.toast.height_update_fail'),
        });
        return;
      }
    }

    const dataToSave: { [key: string]: any } = {
        userId: user.uid,
        createdAt: serverTimestamp(),
    };

    let hasData = false;
    for (const key in healthMetrics) {
        if (Object.prototype.hasOwnProperty.call(healthMetrics, key)) {
            const value = healthMetrics[key as keyof typeof healthMetrics];
            if (value !== undefined && value !== "" && !Number.isNaN(value)) {
                dataToSave[key] = value;
                hasData = true;
            }
        }
    }

    if (!hasData) {
        if (height && !Number.isNaN(height)) {
             toast({
                title: t('log_data.toast.height_updated_title'),
                description: t('log_data.toast.height_updated_description'),
            });
            setOpen(false);
            form.reset();
        } else {
            toast({
                variant: "destructive",
                title: t('log_data.toast.no_data_title'),
                description: t('log_data.toast.no_data_description'),
            });
        }
        return;
    }

    try {
        await addDoc(collection(db, "health-metrics"), dataToSave);
        toast({
            title: t('log_data.toast.title'),
            description: t('log_data.toast.description'),
        });
        setOpen(false);
        form.reset();
    } catch (error) {
        console.error(t('log_data.toast.log_error'), error);
        toast({
            variant: "destructive",
            title: t('log_data.toast.error_title'),
            description: t('log_data.toast.log_fail'),
        });
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> {t('log_data.button')}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('log_data.title')}</DialogTitle>
          <DialogDescription>
            {t('log_data.description')}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="heartRate"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right flex items-center gap-2 justify-end">
                    <HeartPulse className="h-4 w-4" /> {t('log_data.heartRate_label')}
                  </Label>
                  <div className="col-span-3">
                    <FormControl>
                      <Input
                        type="number"
                        placeholder={t('log_data.placeholder.heartRate')}
                        {...field}
                        onChange={(event) =>
                          field.onChange(event.target.valueAsNumber)
                        }
                        value={Number.isNaN(field.value) ? "" : field.value}
                      />
                    </FormControl>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="bloodPressure"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right flex items-center gap-2 justify-end">
                    <Activity className="h-4 w-4" /> {t('log_data.bloodPressure_label')}
                  </Label>
                   <div className="col-span-3">
                    <FormControl>
                      <Input
                        type="text"
                        placeholder={t('log_data.placeholder.bloodPressure')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="weight"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right flex items-center gap-2 justify-end">
                    <Scale className="h-4 w-4" /> {t('log_data.weight_label')}
                  </Label>
                  <div className="col-span-3">
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder={t('log_data.placeholder.weight')}
                        {...field}
                        onChange={(event) =>
                          field.onChange(event.target.valueAsNumber)
                        }
                        value={Number.isNaN(field.value) ? "" : field.value}
                      />
                    </FormControl>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="height"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right flex items-center gap-2 justify-end">
                    <User className="h-4 w-4" /> {t('log_data.height_label')}
                  </Label>
                  <div className="col-span-3">
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder={t('log_data.placeholder.height')}
                        {...field}
                        onChange={(event) =>
                          field.onChange(event.target.valueAsNumber)
                        }
                        value={Number.isNaN(field.value) ? "" : field.value}
                      />
                    </FormControl>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={form.formState.isSubmitting}>{t('log_data.save_button')}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
