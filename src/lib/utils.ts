import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const currencyOption = {

  XAF_CMR: 'Frs',    // Cameroon Francs (local usage for FCFA) 🇨🇲
  USD: '$',          // United States Dollar 🇺🇸
  EUR: '€',          // Euro – European Union 🇪🇺
  GBP: '£',          // British Pound – United Kingdom 🇬🇧
  JPY: '¥',          // Japanese Yen – Japan 🇯🇵
  CAD: '$',          // Canadian Dollar – Canada 🇨🇦
  AUD: '$',          // Australian Dollar – Australia 🇦🇺
  CNY: '¥',          // Chinese Yuan – China 🇨🇳
  INR: '₹',          // Indian Rupee – India 🇮🇳
  NGN: '₦',          // Nigerian Naira – Nigeria 🇳🇬
  KES: 'KSh',        // Kenyan Shilling – Kenya 🇰🇪
  GHS: '₵',          // Ghanaian Cedi – Ghana 🇬🇭
  ZAR: 'R',          // South African Rand – South Africa 🇿🇦
  XAF: 'FCFA',       // Central African CFA Franc – Cameroon, Chad, Congo, Gabon 🇨🇲🇹🇩🇨🇬🇬🇦
  XOF: 'CFA',        // West African CFA Franc – Senegal, Ivory Coast, Benin, Togo 🇸🇳🇨🇮🇧🇯🇹🇬
  MAD: 'DH',         // Moroccan Dirham – Morocco 🇲🇦
  EGP: '£E',         // Egyptian Pound – Egypt 🇪🇬
  TND: 'د.ت',         // Tunisian Dinar – Tunisia 🇹🇳
  AED: 'د.إ',         // UAE Dirham – United Arab Emirates 🇦🇪
  USD_LIB: 'US$',    // Liberia (uses US dollar) 🇱🇷
};

export type CurrencyCode = 'USD' | 'XAF' | 'EUR';

export const EXCHANGE_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  XAF: 600,
  EUR: 0.92,
};

export function formatCurrency(amount: number, currency: CurrencyCode = 'USD') {
  if (currency === 'XAF') {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0,
    }).format(amount).replace('XAF', 'FCFA');
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}
