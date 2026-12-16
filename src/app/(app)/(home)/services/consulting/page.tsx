"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileCheck2,
  Shield,
  Users,
} from "lucide-react";

const consultingServices = [
  {
    title: "Regulatory Compliance",
    desc: "REACH, TSCA, GHS, and regional chemical framework assessments with clear compliance roadmaps.",
    icon: Shield,
    points: [
      "SDS & GHS classification authoring",
      "REACH / TSCA registration support",
      "Hazmat transport & storage audits",
    ],
  },
  {
    title: "Technical Advisory",
    desc: "Process optimization, safety audits, and technical due diligence for industrial formulations and acquisitions.",
    icon: Users,
    points: [
      "Yield & purity troubleshooting",
      "Raw material qualification & sourcing",
      "Lab-to-plant scale-up review",
    ],
  },
  {
    title: "Project Management",
    desc: "End-to-end execution for chemical facility upgrades, capacity expansions, and new product launches.",
    icon: Calendar,
    points: [
      "cGMP & ISO 9001 readiness",
      "Vendor & toll-manufacturing oversight",
      "Commissioning & QA validation",
    ],
  },
];

export default function ConsultingPage() {
  return (
    <div className="min-h-screen bg-[#F6F7F5] text-slate-900 pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-emerald-700 shadow-2xs">
            <FileCheck2 className="h-3.5 w-3.5" />
            Advisory &amp; Compliance
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-slate-950">
            Chemical Consulting
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Technical, regulatory, and operational consulting for chemical
            procurement, compliance, and process optimization.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {consultingServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-emerald-200 hover:shadow-[0_18px_40px_-15px_rgba(15,23,42,0.12)]"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-950 mb-2.5">
                    {service.title}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.desc}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-12 rounded-3xl border border-emerald-900/10 bg-[#0B3B2C] px-6 py-8 sm:px-10 sm:py-10 text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Speak With A Specialist
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
              Need regulatory or process guidance for your next batch?
            </h3>
            <p className="mt-2 text-sm text-emerald-100/80">
              Connect with our chemical engineers and compliance leads for a
              tailored project assessment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B3B2C] shadow-sm transition-all hover:bg-emerald-50"
            >
              Schedule Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Browse Catalogue
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
