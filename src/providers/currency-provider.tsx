"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  convertFromUsd,
  formatCurrencyAmount,
  isCurrency,
  USD_TO_EUR_RATE,
  type Currency,
} from "@/lib/currency";

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  conversionRate: number;
  formatPrice: (amount: number) => string;
  convertPrice: (amount: number) => number;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const savedCurrency = typeof window !== "undefined"
    ? (localStorage.getItem("cisco_currency") as Currency | null)
    : null;

  const [currency, setCurrencyState] = useState<Currency>(
    savedCurrency ? (savedCurrency as Currency) : "USD",
  );

  useEffect(() => {
    const storageCurrency = localStorage.getItem("cisco_currency");
    if (isCurrency(storageCurrency) && storageCurrency !== savedCurrency) {
      setCurrencyState(storageCurrency as Currency);
    }
  }, [savedCurrency]);

  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    localStorage.setItem("cisco_currency", newCurrency);
  };

  const convertPrice = (amount: number) => convertFromUsd(amount, currency);

  const formatPrice = (amount: number) =>
    formatCurrencyAmount(convertPrice(amount), currency);

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        conversionRate: USD_TO_EUR_RATE,
        formatPrice,
        convertPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
};
