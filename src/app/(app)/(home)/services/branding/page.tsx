"use client";

import { Hammer, Wrench, Palette } from "lucide-react";

export default function BrandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100">
            Chemical Branding
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Comprehensive branding solutions for chemical manufacturers,
            including brand identity, positioning, and visual systems.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-slate-100/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300 dark:hover:border-slate-300/50">
            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
              <Hammer className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Brand Strategy
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Strategic positioning and market differentiation for chemical
              products and enterprises.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-slate-100/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300 dark:hover:border-slate-300/50">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4">
              <Wrench className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Visual Identity
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Logo design, color systems, and typography for chemical brands.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-slate-100/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300 dark:hover:border-slate-300/50">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center mb-4">
              <Palette className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Packaging Design
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Structural and graphical packaging design for chemical products.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}