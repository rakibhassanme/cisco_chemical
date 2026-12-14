"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

const easeOut = [0.16, 1, 0.3, 1] as const;

const trust = [
  "ISO 9001:2015",
  "REACH registered",
  "cGMP facilities",
  "99.98% avg. assay",
];

export const HeroBanner: React.FC = () => {
  return (
    <section className="relative isolate flex min-h-screen min-h-[100svh] flex-col overflow-hidden bg-[#F6F7F5] text-slate-900">
      {/* ── Background: fine grid, soft glow, top hairline ── */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(16,185,129,0.10),transparent_65%)]" />
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-400/[0.07] blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_45%,transparent_100%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-600/25 to-transparent" />
      </div>

      {/* ── Top: centered editorial copy ── */}
      <div className="relative mx-auto max-w-3xl px-5 pt-24 text-center sm:px-6 sm:pt-32 lg:pt-36">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.55, ease: easeOut }}
          className="inline-flex items-center gap-2.5 rounded-full border border-slate-900/10 bg-white/70 px-4 py-1.5 shadow-sm backdrop-blur-sm"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            ISO 9001 · REACH · cGMP certified
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.65, delay: 0.06, ease: easeOut }}
          className="mt-7 text-[2.6rem] font-semibold leading-[0.98] tracking-[-0.045em] text-slate-950 xs:text-[2.95rem] sm:text-[3.6rem] lg:text-[4rem]"
        >
          Precision chemistry
          <br />
          <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-700 bg-clip-text text-transparent">
            for global industry.
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.14, ease: easeOut }}
          className="mx-auto mt-6 max-w-lg text-[15px] font-normal leading-relaxed text-slate-600 sm:text-base"
        >
          Certified specialty compounds, solvents and custom formulations —
          synthesized to batch-level precision, documented end-to-end, and
          delivered to manufacturers in 42 countries.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.22, ease: easeOut }}
          className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
        >
          <Link
            href="/products"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:bg-emerald-700 hover:shadow-emerald-600/30 active:scale-[0.98]"
          >
            Browse the catalogue
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href="/quick-order"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 hover:text-slate-950 active:scale-[0.98]"
          >
            Request a quote
            <ChevronRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.3, ease: easeOut }}
          className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-x-5 gap-y-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-7"
        >
          {trust.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-[10px] sm:tracking-[0.18em]"
            >
              <span className="h-1 w-1 shrink-0 rounded-full bg-emerald-500/70" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Bottom: product console mock, sliced by the section edge ── */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.32, ease: easeOut }}
        className="relative mx-auto mt-auto w-full max-w-[1180px] px-4 pt-10 sm:px-8 sm:pt-12"
      >
        <div className="relative">
          {/* Cut-off console */}
          <div className="relative h-[240px] overflow-hidden rounded-t-[26px] border border-slate-200/90 border-b-0 bg-white shadow-[0_-24px_70px_-12px_rgba(15,23,42,0.18)] sm:h-[clamp(280px,40vh,380px)] lg:h-[clamp(280px,32vh,360px)]">
            <ConsoleMock />

            {/* Soft dissolve into the section edge */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F6F7F5] via-[#F6F7F5]/80 to-transparent" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

/* ───────────────────────────────────────────────────────────── */

function ConsoleMock() {
  return (
    <div className="flex h-full flex-col">
      {/* Chrome bar */}
      <div className="flex shrink-0 items-center gap-3 border-b border-slate-200/80 bg-slate-50/80 px-4 py-2.5 sm:px-5">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
        </div>
        <div className="mx-auto flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="font-mono text-[9px] tracking-wide text-slate-400">
            console.ciscochemical.com/supply
          </span>
        </div>
        <span className="hidden rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-700 sm:inline">
          Live
        </span>
      </div>

      {/* Body */}
      <div className="grid flex-1 grid-cols-1 gap-3 overflow-hidden p-3 sm:grid-cols-12 sm:gap-4 sm:p-5">
        {/* Product */}
        <div className="col-span-1 flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 sm:col-span-5">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-b from-emerald-50 to-white sm:h-20 sm:w-20">
            <Image
              src="/images/hero-molecular.png"
              alt="Molecular render of Custom Polymer Blend"
              fill
              sizes="80px"
              className="object-contain p-1.5"
            />
          </div>
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Product · CX-2291
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-slate-900 sm:text-[15px]">
              Custom Polymer Blend
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[9px] text-slate-500">
                CAS 9003-01-4
              </span>
              <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-700">
                In stock
              </span>
            </div>
          </div>
        </div>

        {/* Assay */}
        <div className="col-span-1 hidden items-center gap-5 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 sm:col-span-4 sm:flex">
          <PurityGauge />
          <div className="min-w-0 space-y-2.5">
            <MiniStat label="Moisture" value="0.02%" />
            <MiniStat label="Heavy metals" value="&lt; 5 ppm" />
            <MiniStat label="Lot size" value="2.4 t" />
          </div>
        </div>

        {/* Order */}
        <div className="col-span-1 hidden flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 sm:col-span-3 sm:flex">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Bulk quote
              </p>
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-700">
                Approved
              </span>
            </div>
            <p className="mt-2 font-mono text-lg font-semibold text-slate-900">
              $2,136,000
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-slate-400">
              2,400 kg × $890.00
            </p>
          </div>
          <Sparkline />
        </div>
      </div>

      {/* Status strip */}
      <div className="shrink-0 border-t border-slate-200/80 bg-white px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-5 overflow-hidden">
          <StatusDot label="Synthesis stable" />
          <StatusDot label="QA released" />
          <StatusDot label="Dock 04 · Rotterdam" muted />
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="text-[10px] text-slate-400">{label}</span>
      <span className="font-mono text-[10px] font-medium text-slate-600">
        {value}
      </span>
    </div>
  );
}

function PurityGauge() {
  return (
    <div className="relative h-16 w-16 shrink-0">
      <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
        <circle
          cx="32"
          cy="32"
          r="26"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="5"
        />
        <circle
          cx="32"
          cy="32"
          r="26"
          fill="none"
          stroke="#10b981"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="163.4"
          strokeDashoffset="10"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-[11px] font-semibold leading-none text-slate-900">
          99.98
        </span>
        <span className="mt-0.5 text-[7px] uppercase tracking-widest text-slate-400">
          purity
        </span>
      </div>
    </div>
  );
}

function Sparkline() {
  const bars = [38, 52, 44, 66, 58, 74, 62, 86, 71, 94, 88, 100];
  return (
    <div className="mt-3 flex h-10 items-end gap-1">
      {bars.map((h, i) => (
        <span
          key={i}
          className="flex-1 rounded-sm bg-emerald-500/20 last:bg-emerald-500"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

function StatusDot({ label, muted }: { label: string; muted?: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 text-[9px] font-medium text-slate-400">
      <span
        className={
          muted ? "h-1 w-1 rounded-full bg-slate-300" : "h-1 w-1 rounded-full bg-emerald-500"
        }
      />
      {label}
    </span>
  );
}

export default HeroBanner;
