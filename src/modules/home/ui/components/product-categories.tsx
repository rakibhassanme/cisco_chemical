"use client";

import Link from "next/link";
import React from "react";
import {
  ArrowRight,
  Droplet,
  FlaskConical,
  Hexagon,
  Share2,
} from "lucide-react";

const categories = [
  {
    name: "Industrial Chemicals",
    href: "/products?q=Industrial%20Chemicals",
    icon: FlaskConical,
  },
  {
    name: "Specialty Chemicals",
    href: "/products?q=Specialty%20Chemicals",
    icon: Share2,
  },
  {
    name: "Solvents",
    href: "/products?q=Solvents",
    icon: Droplet,
  },
  {
    name: "Basic Chemicals",
    href: "/products?q=Basic%20Chemicals",
    icon: Hexagon,
  },
];

export const ProductCategories: React.FC = () => {
  return (
    <section id="categories" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1720px] px-4 sm:px-6 lg:px-12">
        {/* Header row */}
        <div className="mb-5 flex items-center justify-between gap-4 sm:mb-7">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Our Product Categories
          </h2>
          <Link
            href="/products"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 transition-colors hover:text-emerald-700 sm:text-sm"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        {/* Responsive 2x2 on mobile, 4-col on desktop */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={cat.href}
                className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-[#F8FAFB] px-4 py-6 text-center transition-all duration-200 hover:border-emerald-200 hover:bg-white hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.12)] active:scale-[0.99] sm:px-6 sm:py-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 transition-transform duration-200 group-hover:scale-105 group-hover:bg-emerald-500/15 sm:h-14 sm:w-14">
                  <Icon className="h-5 w-5 stroke-[1.75] sm:h-6 sm:w-6" />
                </div>
                <span className="mt-3.5 text-xs font-medium leading-snug text-slate-800 group-hover:text-slate-950 sm:mt-4 sm:text-[15px]">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
