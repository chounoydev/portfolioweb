"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Section } from "@/components/common/Section";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10).max(500),
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1000));
    console.log(data);
    toast.success("Message sent!");
    form.reset();
  };

  const input =
    "w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <Section className="min-h-screen py-16 px-4">
      {/* HEADER */}
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-black dark:text-white">
          Contact Us
        </h1>
        <p className="mt-3 text-sm max-w-xl mx-auto text-gray-600 dark:text-gray-300">
          Fill out the form and I’ll get back to you within 24 hours.
        </p>
      </div>

      {/* CONTAINER */}
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-900/80 backdrop-blur">
        
        {/* LEFT PANEL */}
        <div className="bg-[#0b2a4a] text-white p-10 flex flex-col justify-between">
          <div className="space-y-5">
            <h2 className="text-2xl font-semibold">Contact Me</h2>
            <p className="text-sm text-gray-300">
              Have a project in mind? Send me a message and let’s work together.
            </p>

            <div>
              <p className="text-xs text-gray-400">PHONE</p>
              <p className="text-lg">+63 915 606 1483</p>
            </div>

            <div>
              <p className="text-xs text-gray-400">EMAIL</p>
              <p className="text-sm">johndegamo45@email.com</p>
            </div>
          </div>

          {/* DECOR */}
          <div className="flex gap-4 mt-10">
            <div className="w-20 h-20 bg-blue-500/30 rounded-full" />
            <div className="w-32 h-32 bg-green-400/30 rounded-full" />
          </div>
        </div>

        {/* RIGHT FORM */}
        <form onSubmit={form.handleSubmit(onSubmit)} className="p-8 space-y-4">
          {/* NAME */}
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <div>
                <label className="text-sm text-black dark:text-white">Name</label>
                <input {...field} placeholder="John Doe" className={input} />
                {fieldState.error && (
                  <p className="text-xs text-red-500">{fieldState.error.message}</p>
                )}
              </div>
            )}
          />

          {/* EMAIL */}
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <div>
                <label className="text-sm text-black dark:text-white">Email</label>
                <input
                  {...field}
                  type="email"
                  placeholder="john@example.com"
                  className={input}
                />
                {fieldState.error && (
                  <p className="text-xs text-red-500">{fieldState.error.message}</p>
                )}
              </div>
            )}
          />

          {/* SUBJECT */}
          <Controller
            name="subject"
            control={form.control}
            render={({ field, fieldState }) => (
              <div>
                <label className="text-sm text-black dark:text-white">Subject</label>
                <input {...field} placeholder="Project Inquiry" className={input} />
                {fieldState.error && (
                  <p className="text-xs text-red-500">{fieldState.error.message}</p>
                )}
              </div>
            )}
          />

          {/* MESSAGE */}
          <Controller
            name="message"
            control={form.control}
            render={({ field, fieldState }) => (
              <div>
                <label className="text-sm text-black dark:text-white">Message</label>
                <div className="relative">
                  <textarea
                    {...field}
                    rows={5}
                    placeholder="Tell me about your project..."
                    className={input + " resize-none"}
                  />
                  <span className="absolute bottom-2 right-3 text-xs text-gray-500 dark:text-gray-400">
                    {field.value.length}/500
                  </span>
                </div>
                {fieldState.error && (
                  <p className="text-xs text-red-500">{fieldState.error.message}</p>
                )}
              </div>
            )}
          />

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="w-full bg-blue-600 text-white py-2.5 rounded-md hover:bg-blue-700 flex items-center justify-center gap-2"
          >
            <Send className="h-4 w-4" />
            {form.formState.isSubmitting ? "Sending..." : "Submit"}
          </button>
        </form>
      </div>
    </Section>
  );
}