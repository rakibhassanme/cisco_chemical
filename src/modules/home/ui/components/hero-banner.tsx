"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronRight, FlaskConical } from "lucide-react";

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
          className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm sm:gap-2.5 sm:px-4"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-slate-500 sm:text-[10px] sm:tracking-[0.22em]">
            ISO 9001 · REACH · cGMP certified
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.65, delay: 0.06, ease: easeOut }}
          className="mt-5 text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.04em] text-slate-950 xs:text-[2.6rem] sm:mt-7 sm:text-[3.6rem] sm:leading-[0.98] sm:tracking-[-0.045em] lg:text-[4rem]"
        >
          Precision chemistry
          <br />
          <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-700 bg-clip-text text-transparent">
            for global industry.
          </span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.22, ease: easeOut }}
          className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-3"
        >
          <Link
            href="/products"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:bg-emerald-700 hover:shadow-emerald-600/30 active:scale-[0.98] sm:px-7 sm:py-3.5"
          >
            Browse the catalogue
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href="/quick-order"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 hover:text-slate-950 active:scale-[0.98] sm:px-7 sm:py-3.5"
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
          className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:mt-8 sm:gap-x-7"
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

      {/* ── Bottom: chemical manufacturing batch sheet, flush with the section edge ── */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.32, ease: easeOut }}
        className="relative mx-auto mt-auto w-full max-w-[1180px] px-4 pt-8 sm:px-8 sm:pt-12"
      >
        <div className="relative">
          {/* Batch manufacturing dossier */}
          <div className="relative overflow-hidden rounded-t-[22px] border border-slate-200/90 border-b-0 bg-white shadow-[0_-18px_50px_-12px_rgba(15,23,42,0.14)] sm:rounded-t-[26px] sm:shadow-[0_-24px_70px_-12px_rgba(15,23,42,0.18)]">
            <BatchManufacturingMock />

            {/* Subtle dissolve at the very bottom edge */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#F6F7F5]/90 to-transparent sm:h-7" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

/* ───────────────────────────────────────────────────────────── */

const processParams = [
  { label: "Reactor Temp", value: "82.4 °C", spec: "80–85 °C", pct: 68 },
  { label: "Vessel Pressure", value: "2.14 bar", spec: "2.0–2.4 bar", pct: 54 },
  { label: "Moisture (KF)", value: "0.018%", spec: "≤ 0.05%", pct: 36 },
];

const batchStages = [
  { name: "Raw Material Assay", meta: "Passed", status: "done" as const },
  { name: "Catalytic Synthesis", meta: "4h 12m", status: "done" as const },
  { name: "Filtration & GC Assay", meta: "99.98%", status: "active" as const },
  { name: "Drum Filling & COA", meta: "Queued", status: "pending" as const },
];

function BatchManufacturingMock() {
  return (
    <div className="flex h-full flex-col">
      {/* Batch Record Header */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/80 px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-emerald-600/10 text-emerald-700">
            <FlaskConical className="h-3 w-3" />
          </span>
          <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-700">
            BMR-2026-0418
          </span>
          <span className="hidden text-[10px] text-slate-400 sm:inline">
            · Reactor R-04 · 4,500 L Vessel
          </span>
        </div>

        <div className="hidden items-center gap-2 rounded-md border border-slate-200/90 bg-white px-2.5 py-0.5 md:flex">
          <span className="font-mono text-[9.5px] font-medium text-slate-600">
            (C₃H₄O₂)ₙ
          </span>
          <span className="text-slate-300">|</span>
          <span className="font-mono text-[9.5px] text-slate-400">
            CAS 9003-01-4
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          In Production
        </span>
      </div>

      {/* Body */}
      <div className="grid flex-1 grid-cols-1 gap-3 overflow-hidden p-3 sm:grid-cols-12 sm:gap-4 sm:p-5">
        {/* Col 1: Active Formulation & Molecular Spec */}
        <div className="col-span-1 flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5 sm:col-span-4 sm:p-4">
          <div className="flex items-center gap-3.5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-b from-emerald-50 to-white sm:h-16 sm:w-16">
              <Image
                src="/images/hero-molecular.png"
                alt="Molecular structure of Polyacrylic Acid Dispersion"
                fill
                sizes="64px"
                className="object-contain p-1.5"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Active Formulation
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                Polyacrylic Dispersion
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                Grade: Industrial / cGMP
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-200/70 pt-3 sm:grid-cols-2">
            <div>
              <p className="text-[9px] uppercase tracking-wider text-slate-400">
                Target Yield
              </p>
              <p className="font-mono text-[11px] font-semibold text-slate-800 sm:text-xs">
                99.4% · 4.2 t
              </p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-wider text-slate-400">
                Viscosity
              </p>
              <p className="font-mono text-[11px] font-semibold text-slate-800 sm:text-xs">
                410 cP
              </p>
            </div>
            <div className="sm:hidden">
              <p className="text-[9px] uppercase tracking-wider text-slate-400">
                GC Assay
              </p>
              <p className="font-mono text-[11px] font-semibold text-emerald-700">
                99.98%
              </p>
            </div>
          </div>
        </div>

        {/* Col 2: Reactor Process Telemetry */}
        <div className="col-span-1 flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5 sm:col-span-4 sm:p-4">
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Process Control
            </p>
            <span className="font-mono text-[9px] font-medium text-emerald-700">
              All parameters in spec
            </span>
          </div>

          <div className="mt-2.5 space-y-2.5">
            {processParams.map((param) => (
              <div key={param.label}>
                <div className="flex items-baseline justify-between text-[10px]">
                  <span className="font-medium text-slate-600">
                    {param.label}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[9px] text-slate-400">
                      {param.spec}
                    </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {param.value}
                    </span>
                  </div>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${param.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Col 3: Batch Manufacturing & QA Stages */}
        <div className="col-span-1 hidden flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 sm:col-span-4 sm:flex">
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Synthesis &amp; QA Pipeline
            </p>
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-700">
              Step 3 / 4
            </span>
          </div>

          <div className="mt-2 space-y-2">
            {batchStages.map((stage) => (
              <div
                key={stage.name}
                className="flex items-center justify-between gap-2 text-[10.5px]"
              >
                <div className="flex min-w-0 items-center gap-2">
                  {stage.status === "done" && (
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                  )}
                  {stage.status === "active" && (
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                      <span className="h-2 w-2 rounded-full bg-emerald-600 ring-2 ring-emerald-500/20" />
                    </span>
                  )}
                  {stage.status === "pending" && (
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    </span>
                  )}
                  <span
                    className={
                      stage.status === "pending"
                        ? "truncate text-slate-400"
                        : "truncate font-medium text-slate-700"
                    }
                  >
                    {stage.name}
                  </span>
                </div>
                <span
                  className={
                    stage.status === "active"
                      ? "shrink-0 font-mono text-[10px] font-semibold text-emerald-700"
                      : "shrink-0 font-mono text-[10px] text-slate-400"
                  }
                >
                  {stage.meta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom plant telemetry strip */}
      <div className="shrink-0 border-t border-slate-200/80 bg-white px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-5 overflow-hidden">
          <StatusDot label="Cleanroom Class 8 · Plant 02" />
          <StatusDot label="GC Assay 99.98% verified" />
          <StatusDot label="UN 3082 · SDS Rev. 4.2" muted />
        </div>
      </div>
    </div>
  );
}

function StatusDot({ label, muted }: { label: string; muted?: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 text-[9px] font-medium text-slate-400">
      <span
        className={
          muted
            ? "h-1 w-1 rounded-full bg-slate-300"
            : "h-1 w-1 rounded-full bg-emerald-500"
        }
      />
      {label}
    </span>
  );
}

export default HeroBanner;
