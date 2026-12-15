"use client";

import { Globe, MapPin, BarChart3, TrendingUp } from "lucide-react";

export default function MarketingPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100">
            Market Analysis
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            In-depth market research and competitive intelligence for the
            chemical industry, enabling data-driven procurement and strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-slate-100/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300 dark:hover:border-slate-300/50">
            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Global Market Intelligence
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Analysis of international chemical markets, trends, and emerging
              opportunities across regions and sectors.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-slate-100/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300 dark:hover:border-slate-300/50">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Region Studies
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Detailed assessment of regional regulatory environments,
              supply chains, and market dynamics for chemical distribution.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-slate-100/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300 dark:hover:border-slate-300/50">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Trend Analysis
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Historical and predictive analysis of price movements, demand
              fluctuations, and market growth patterns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}