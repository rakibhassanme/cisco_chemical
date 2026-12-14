"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";

import { requestPasswordResetAction } from "../../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const ForgotPasswordView = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    try {
      const result = await requestPasswordResetAction({ email });
      if (result?.error) {
        toast.error(result.error);
        return;
      }
      setSent(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-slate-50 px-6 py-24 text-slate-900">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 shadow-lg shadow-slate-200">
            <Mail className="h-6 w-6 text-emerald-400" />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-black tracking-tight text-slate-950">
              Forgot password?
            </h1>
            <p className="text-sm font-semibold text-slate-500">
              We&apos;ll email you a secure link to choose a new password.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.04)] sm:p-10">
          {sent ? (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50">
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-lg font-black text-slate-950">
                  Check your inbox
                </h2>
                <p className="text-sm font-semibold leading-relaxed text-slate-500">
                  If an account exists for{" "}
                  <span className="text-slate-800">{email.trim()}</span>, a reset
                  link is on its way. The link expires in 30 minutes.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSent(false)}
                className="h-12 w-full rounded-xl border-slate-200 font-bold text-xs uppercase tracking-[0.15em] text-slate-700 hover:bg-slate-50"
              >
                Use a different email
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="ml-1 text-xs font-bold text-slate-500"
                >
                  Email address
                </label>
                <div className="group relative">
                  <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-emerald-500" />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@company.com"
                    className="h-13 rounded-xl border border-slate-200 bg-slate-50/30 pl-12 text-sm font-semibold text-slate-800 transition-all placeholder:text-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="group mt-2 flex h-13 w-full items-center justify-center gap-1.5 rounded-xl bg-slate-950 text-sm font-bold text-white shadow-md transition-all hover:bg-emerald-600 active:scale-98"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <span>Send reset link</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </form>
          )}

          <div className="mt-6 border-t border-slate-100 pt-6">
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 transition-colors hover:text-emerald-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to sign in
            </Link>
          </div>
        </div>

        <p className="text-center text-[10px] font-semibold tracking-wide text-slate-400">
          Cisco Chemical Inc • Industrial Grade Security Portal
        </p>
      </div>
    </div>
  );
};
