"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Leaf, ShieldCheck, Users, Zap } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

const easeOut = [0.16, 1, 0.3, 1] as const;

export const HeroBanner: React.FC = () => {
  return (
    <section className="relative isolate flex min-h-screen min-h-[100svh] flex-col justify-center overflow-hidden bg-[#F7FBF9] text-slate-900">
      {/* ── Desktop: crisp plant photo on right 68% (left edge tucked cleanly under the curve) ── */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block">
        <div className="absolute bottom-0 right-0 top-0 w-[68%]">
          <Image
            src="/images/hero-plant.webp"
            alt="Cisco Chemical industrial manufacturing plant"
            fill
            priority
            unoptimized
            sizes="68vw"
            className="object-cover object-center"
          />
        </div>

        {/* Clean solid left curve (no translucent blobs over the plant) */}
        <svg
          viewBox="0 0 1440 680"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroCurveMain" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#F6FBF9" />
              <stop offset="100%" stopColor="#ECF7F2" />
            </linearGradient>
          </defs>
          {/* Thin crisp mint curve border */}
          <path
            d="M 0 0 L 835 0 C 705 190, 675 440, 540 680 L 0 680 Z"
            fill="#D8F1E6"
          />
          {/* Solid crisp white-mint left panel */}
          <path
            d="M 0 0 L 815 0 C 685 190, 655 440, 520 680 L 0 680 Z"
            fill="url(#heroCurveMain)"
          />
        </svg>
      </div>

      {/* ── Main Content Container (aligned with Navbar & ProductGrid) ── */}
      <div className="mx-auto w-full max-w-[1720px] px-4 pb-10 pt-24 sm:px-6 sm:pb-14 sm:pt-28 lg:px-12 lg:py-28">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          {/* Left Editorial Copy */}
          <div className="max-w-xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.45, ease: easeOut }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              <span className="text-[11px] font-semibold tracking-wide text-slate-700">
                Global Chemical Solutions
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-[11px] font-medium text-slate-500">
                Since 1995
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.55, delay: 0.06, ease: easeOut }}
              className="mt-5 text-[2.3rem] font-bold leading-[1.06] tracking-[-0.03em] text-slate-950 xs:text-[2.65rem] sm:text-[3.4rem] lg:text-[3.85rem]"
            >
              Precision chemistry
              <br />
              for a{" "}
              <span className="text-emerald-600">sustainable</span>{" "}
              future.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.55, delay: 0.12, ease: easeOut }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base"
            >
              Innovative chemical solutions for industries worldwide — safely,
              efficiently and responsibly.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.55, delay: 0.18, ease: easeOut }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B2C] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/15 transition-all hover:bg-[#082E22] active:scale-[0.98]"
              >
                Browse Products
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/quick-order"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/95 px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:border-emerald-300 hover:bg-white active:scale-[0.98]"
              >
                <Zap className="h-4 w-4 text-emerald-600" />
                Quick Order
              </Link>
            </motion.div>

            {/* Trust Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.55, delay: 0.24, ease: easeOut }}
              className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-200/80 pt-6 sm:gap-6"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950 sm:text-base">500+</p>
                  <p className="text-[10.5px] leading-tight text-slate-500">Happy Clients</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs">
                  <Globe className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950 sm:text-base">50+</p>
                  <p className="text-[10.5px] leading-tight text-slate-500">Countries Served</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950 sm:text-base">99.9%</p>
                  <p className="text-[10.5px] leading-tight text-slate-500">Quality Assured</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Floating Eco-Friendly Pill (Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: easeOut }}
            className="hidden lg:block lg:pt-4"
          >
            <Link
              href="/about"
              className="group flex items-center gap-3 rounded-2xl border border-white/80 bg-white/85 p-3 pr-4 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-all hover:bg-white"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-700">
                <Leaf className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Greener Tomorrow
                </p>
                <p className="text-[10px] text-slate-500">
                  Eco-Friendly Solutions
                </p>
              </div>
              <span className="ml-2 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
