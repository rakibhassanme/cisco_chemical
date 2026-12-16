"use client";

import React from "react";
import { useCurrency } from "@/providers/currency-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Check } from "lucide-react";

export const CurrencyToggle = () => {
  const { currency, setCurrency } = useCurrency();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const activeCurrency = mounted ? currency : "USD";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/70 bg-white/55 px-3.5 py-2 text-xs font-semibold text-slate-800 backdrop-blur-md transition-all hover:bg-white/90 hover:border-slate-300 focus:outline-none"
          aria-label="Select currency"
        >
          <span>{activeCurrency}</span>
          <ChevronDown className="h-3.5 w-3.5 text-slate-600" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-28">
        <DropdownMenuItem
          onClick={() => setCurrency("USD")}
          className="flex items-center justify-between cursor-pointer text-xs font-medium"
        >
          <span>$ USD</span>
          {activeCurrency === "USD" && <Check className="h-3.5 w-3.5 text-emerald-600" />}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setCurrency("EUR")}
          className="flex items-center justify-between cursor-pointer text-xs font-medium"
        >
          <span>€ EUR</span>
          {activeCurrency === "EUR" && <Check className="h-3.5 w-3.5 text-emerald-600" />}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
