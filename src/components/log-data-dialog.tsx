
"use client";

import { Bed, PlusCircle, Scale, HeartPulse, Activity, User } from "lucide-react";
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
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLanguage } from "@/contexts/language-context";
import { useAuth } from "@/contexts/auth-context";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, doc, updateDoc } from "firebase/firestore";

const formSchema = z.object({
  heartRate: z.union([z.number().min(0), z.nan()]).optional(),
  bloodPressure: z.string().optional(),
  sleep: z.union([z.number().min(0), z.nan()]).optional(),
  weight: z.union([z.number().min(0), z.nan()]).optional(),
  height: z.union([z.number().min(1), z.nan()]).optional(),
});

export function LogDataDialog() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const { user } = useAuth();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bloodPressure: "",
    }
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
        toast({
            variant: "destructive",
            title: "Lỗi",
            description: "Bạn phải đăng nhập để ghi dữ liệu.",
        });
        return;
    }

    const { height, ...healthMetrics } = values;

    if (height && !Number.isNaN(height)) {
      try {
        const userDocRef = doc(db, "users", user.uid);
        await updateDoc(userDocRef, { height });
      } catch (error) {
        console.error("Lỗi khi cập nhật chiều cao:", error);
        toast({
            variant: "destructive",
            title: "Lỗi",
            description: "Không thể cập nhật chiều cao của bạn. Vui lòng thử lại.",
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
                title: "Không có dữ liệu",
                description: "Vui lòng nhập ít nhất một giá trị để lưu.",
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
        console.error("Lỗi khi ghi dữ liệu:", error);
        toast({
            variant: "destructive",
            title: "Lỗi",
            description: "Không thể lưu dữ liệu của bạn. Vui lòng thử lại.",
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
                  <FormControl className="col-span-3">
                    <Input
                      type="number"
                      placeholder={t('log_data.placeholder.heartRate')}
                      {...field}
                      onChange={(event) =>
                        field.onChange(event.target.valueAsNumber)
                      }
                      value={Number.isNaN(field.value) ? "" : field.value ?? ""}
                    />
                  </FormControl>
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
                  <FormControl className="col-span-3">
                    <Input
                      type="text"
                      placeholder={t('log_data.placeholder.bloodPressure')}
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sleep"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right flex items-center gap-2 justify-end">
                    <Bed className="h-4 w-4" /> {t('log_data.sleep_label')}
                  </Label>
                  <FormControl className="col-span-3">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder={t('log_data.placeholder.sleep')}
                      {...field}
                      onChange={(event) =>
                        field.onChange(event.target.valueAsNumber)
                      }
                      value={Number.isNaN(field.value) ? "" : field.value ?? ""}
                    />
                  </FormControl>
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
                  <FormControl className="col-span-3">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder={t('log_data.placeholder.weight')}
                      {...field}
                      onChange={(event) =>
                        field.onChange(event.target.valueAsNumber)
                      }
                      value={Number.isNaN(field.value) ? "" : field.value ?? ""}
                    />
                  </FormControl>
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
                  <FormControl className="col-span-3">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder={t('log_data.placeholder.height')}
                      {...field}
                      onChange={(event) =>
                        field.onChange(event.target.valueAsNumber)
                      }
                      value={Number.isNaN(field.value) ? "" : field.value ?? ""}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">{t('log_data.save_button')}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
