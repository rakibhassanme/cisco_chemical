"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
} from "lucide-react";

import { resetPasswordAction } from "../../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ResetPasswordViewProps {
  token: string;
}

export const ResetPasswordView = ({ token }: ResetPasswordViewProps) => {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }
    if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
      toast.error("Password must contain at least one letter and one number");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      const result = await resetPasswordAction({ token, password });
      if (result?.error) {
        toast.error(result.error);
        return;
      }

      setIsDone(true);
      toast.success("Password updated", {
        description: "You can now sign in with your new password.",
      });
      setTimeout(() => router.push("/sign-in"), 1400);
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
            <KeyRound className="h-6 w-6 text-emerald-400" />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-black tracking-tight text-slate-950">
              Choose a new password
            </h1>
            <p className="text-sm font-semibold text-slate-500">
              Make it at least 8 characters, with a letter and a number.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.04)] sm:p-10">
          {!token ? (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
                <AlertCircle className="h-6 w-6 text-red-500" />
              </div>
              <div className="space-y-2">
                <h2 className="text-lg font-black text-slate-950">
                  Invalid reset link
                </h2>
                <p className="text-sm font-semibold leading-relaxed text-slate-500">
                  This link is missing its reset token. Request a fresh email to
                  continue.
                </p>
              </div>
              <Link href="/forgot-password" className="block">
                <Button className="h-12 w-full rounded-xl bg-slate-950 font-bold text-xs uppercase tracking-[0.15em] text-white hover:bg-emerald-600">
                  Request a new link
                </Button>
              </Link>
            </div>
          ) : isDone ? (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50">
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-lg font-black text-slate-950">
                  Password updated
                </h2>
                <p className="text-sm font-semibold leading-relaxed text-slate-500">
                  Redirecting you to sign in…
                </p>
              </div>
              <Link
                href="/sign-in"
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-700"
              >
                Go to sign in now
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="ml-1 text-xs font-bold text-slate-500"
                >
                  New password
                </label>
                <div className="group relative">
                  <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-emerald-500" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="••••••••"
                    className="h-13 rounded-xl border border-slate-200 bg-slate-50/30 pl-12 pr-12 text-sm font-semibold text-slate-800 transition-all placeholder:text-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-emerald-500/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:text-slate-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="confirm-password"
                  className="ml-1 text-xs font-bold text-slate-500"
                >
                  Confirm new password
                </label>
                <div className="group relative">
                  <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-emerald-500" />
                  <Input
                    id="confirm-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="••••••••"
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
                    <span>Update password</span>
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
