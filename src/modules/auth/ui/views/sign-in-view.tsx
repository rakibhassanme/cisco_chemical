"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Loader2, Mail, Lock, ArrowRight, ShieldCheck, ArrowLeft } from "lucide-react";

import { signInAction } from "../../actions";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const signInSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export const SignInView = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignInFormValues) => {
    setIsLoading(true);
    try {
      const result = await signInAction(data);
      if (result?.success) {
        toast.success("Login Successful", {
          description: "Welcome back to Cisco Chemical.",
        });
        router.push(callbackUrl);
      } else {
        toast.error("Authentication Failed", {
          description:
            result?.error || "Invalid email or password. Please try again.",
        });
      }
    } catch {
      toast.error("An error occurred", {
        description: "Something went wrong. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F6F7F5] text-slate-900 flex flex-col items-center justify-center p-6 sm:p-10 relative">
      <Link
        href="/"
        className="absolute top-6 left-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-emerald-700 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to home
      </Link>

      <div className="w-full max-w-md space-y-7">
        {/* Logo & Title */}
        <div className="flex flex-col items-center text-center space-y-3.5">
          <div className="w-13 h-13 bg-[#0B3B2C] rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-950/15">
            <ShieldCheck className="w-6 h-6 text-emerald-300" />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-slate-950 tracking-tight">
              Sign In
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Access your secure chemical catalog &amp; orders
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.06)] p-7 sm:p-9">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold text-slate-600 ml-1">
                      Email Address
                    </FormLabel>
                    <FormControl>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                        <Input
                          placeholder="mail@company.com"
                          className="pl-11 h-12 rounded-xl border border-slate-200 bg-slate-50/40 focus:bg-white focus:ring-emerald-500/15 focus:border-emerald-600 transition-all font-medium text-slate-900 text-sm placeholder:text-slate-400"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-[11px] font-medium text-red-500 ml-1" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between ml-1">
                      <FormLabel className="text-xs font-semibold text-slate-600">
                        Password
                      </FormLabel>
                      <Link
                        href="/forgot-password"
                        className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
                      >
                        Forgot?
                      </Link>
                    </div>
                    <FormControl>
                      <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                        <Input
                          type="password"
                          placeholder="••••••••"
                          className="pl-11 h-12 rounded-xl border border-slate-200 bg-slate-50/40 focus:bg-white focus:ring-emerald-500/15 focus:border-emerald-600 transition-all font-medium text-slate-900 text-sm placeholder:text-slate-400"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-[11px] font-medium text-red-500 ml-1" />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full h-12 bg-[#0B3B2C] hover:bg-[#082E22] text-white font-semibold text-sm rounded-xl transition-all shadow-md active:scale-[0.99] group flex items-center justify-center gap-2 mt-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </Form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100" />
            </div>
            <div className="relative flex justify-center text-[10px]">
              <span className="px-3 bg-white text-slate-400 font-semibold tracking-wider uppercase">
                New Partner
              </span>
            </div>
          </div>

          <Link href="/sign-up" className="block w-full">
            <Button
              variant="outline"
              className="w-full h-12 rounded-xl border-slate-200 hover:border-slate-300 bg-transparent text-slate-800 font-semibold text-xs uppercase tracking-[0.14em] transition-all hover:bg-slate-50"
            >
              Create Account
            </Button>
          </Link>
        </div>

        <p className="text-center text-[11px] text-slate-400 font-medium tracking-wide">
          Cisco Chemical Inc • Industrial Grade Security Portal
        </p>
      </div>
    </div>
  );
};
