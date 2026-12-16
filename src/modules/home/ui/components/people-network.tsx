"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRight, FlaskConical, HardHat, ShieldCheck } from "lucide-react";

const disciplines = [
  {
    title: "R&D & Analytical Labs",
    desc: "GC-MS purity verification & custom polymer synthesis",
    icon: FlaskConical,
  },
  {
    title: "Plant & Process Engineering",
    desc: "cGMP reactors & automated batch control",
    icon: HardHat,
  },
  {
    title: "QA & Regulatory Compliance",
    desc: "ISO 9001, REACH & SDS documentation per lot",
    icon: ShieldCheck,
  },
];

export const PeopleNetwork: React.FC = () => {
  return (
    <section className="relative isolate overflow-hidden border-y border-slate-200/80 bg-[#F2F2F2] text-slate-900">
      {/* Desktop: crisp full-height orbit illustration on the right */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <Image
          src="/images/hero-banner-2.webp"
          alt="Cisco Chemical global team of chemists, engineers, and quality specialists"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#F2F2F2_0%,#F2F2F2_32%,rgba(242,242,242,0.88)_43%,transparent_58%)]" />
      </div>

      <div className="mx-auto max-w-[1720px] px-4 py-12 sm:px-6 sm:py-16 lg:px-12 lg:py-24">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700 shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Our People &amp; Innovation Network
          </span>

          <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Driven by chemists, engineers &amp; safety specialists.
          </h2>

          <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Behind every batch and Certificate of Analysis is a connected global
            team of research scientists, plant operators, and regulatory experts
            committed to consistent quality.
          </p>

          <div className="mt-6 space-y-3">
            {disciplines.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white/85 p-3 shadow-2xs backdrop-blur-sm"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-900 sm:text-sm">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0B3B2C] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-950/10 transition-all hover:bg-[#082E22] active:scale-[0.98]"
            >
              About Our Team
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/careers"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-300 hover:text-emerald-800"
            >
              Explore Careers
            </Link>
          </div>
        </div>

        {/* Mobile / Tablet: full crisp image */}
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F2F2F2] shadow-sm lg:hidden">
          <Image
            src="/images/hero-banner-2.webp"
            alt="Cisco Chemical global team of chemists, engineers, and quality specialists"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-right"
          />
        </div>
      </div>
    </section>
  );
};
