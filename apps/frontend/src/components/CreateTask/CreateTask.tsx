"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { ClipboardList, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useCreateTaskMutation } from "@/redux/queries/task.query";
import { toast } from "react-toastify";

interface TaskFormData {
  title: string;
  description: string;
  status: string;
}

const initialValues: TaskFormData = {
  title: "",
  description: "",
  status: "pending",
};

export const CreateTaskForm: React.FC = () => {
  const form = useForm<TaskFormData>({ defaultValues: initialValues });
  const [createTask, { isLoading }] = useCreateTaskMutation();

  const onSubmit = async (data: TaskFormData) => {
    try {
      const response = await createTask({ ...data, status: data.status || "pending" }).unwrap();
      if (response.statusCode === "0") {
        toast.success(response.message);
        form.reset(initialValues);
      } else {
        toast.error(response.message);
      }
    } catch {
      toast.error("We couldn’t create the task. Please try again.");
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ClipboardList className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Make progress
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Create a task</h1>
            <p className="mt-1 text-sm text-slate-500">Add the details now. You can update them any time.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                rules={{ required: "Give your task a name" }}
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-slate-800">Task name</FormLabel>
                    <FormControl>
                      <Input autoFocus placeholder="e.g. Prepare the project kickoff" className="h-11" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                rules={{ required: "Add a short description" }}
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-slate-800">Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Add context, next steps, or anything your team should know…" className="min-h-36 resize-y" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem className="space-y-2 sm:max-w-xs">
                    <FormLabel className="text-sm font-medium text-slate-800">Status</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11"><SelectValue placeholder="Choose a status" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="pending">To do</SelectItem>
                        <SelectItem value="progress">In progress</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={() => form.reset(initialValues)} disabled={isLoading}>
                  Clear form
                </Button>
                <Button type="submit" disabled={isLoading} className="min-w-36">
                  {isLoading ? "Creating…" : "Create task"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </main>
  );
};
