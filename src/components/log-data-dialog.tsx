"use client";

import { Bed, Footprints, GlassWater, PlusCircle, Scale } from "lucide-react";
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

const formSchema = z.object({
  steps: z.union([z.number().min(0), z.nan()]).optional(),
  water: z.union([z.number().min(0), z.nan()]).optional(),
  sleep: z.union([z.number().min(0), z.nan()]).optional(),
  weight: z.union([z.number().min(0), z.nan()]).optional(),
});

export function LogDataDialog() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Data Logged",
      description: "Your health metrics have been updated.",
    });
    setOpen(false);
    form.reset();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Log Data
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Log Your Daily Health Data</DialogTitle>
          <DialogDescription>
            Enter your values for today. Any left blank won&apos;t be saved.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="steps"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right flex items-center gap-2 justify-end">
                    <Footprints className="h-4 w-4" /> Steps
                  </Label>
                  <FormControl className="col-span-3">
                    <Input
                      type="number"
                      placeholder="e.g. 10000"
                      {...field}
                      onChange={(event) =>
                        field.onChange(event.target.valueAsNumber)
                      }
                      value={field.value ?? ""}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="water"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right flex items-center gap-2 justify-end">
                    <GlassWater className="h-4 w-4" /> Water (L)
                  </Label>
                  <FormControl className="col-span-3">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g. 2.5"
                      {...field}
                      onChange={(event) =>
                        field.onChange(event.target.valueAsNumber)
                      }
                      value={field.value ?? ""}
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
                    <Bed className="h-4 w-4" /> Sleep (h)
                  </Label>
                  <FormControl className="col-span-3">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g. 8"
                      {...field}
                      onChange={(event) =>
                        field.onChange(event.target.valueAsNumber)
                      }
                      value={field.value ?? ""}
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
                    <Scale className="h-4 w-4" /> Weight (kg)
                  </Label>
                  <FormControl className="col-span-3">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g. 68.5"
                      {...field}
                      onChange={(event) =>
                        field.onChange(event.target.valueAsNumber)
                      }
                      value={field.value ?? ""}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Save Log</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
