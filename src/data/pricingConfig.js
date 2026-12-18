/**
 * Pricing, country/tax, currency conversion, and payment-mode configuration
 * for the Intellia360 Cart prototype. Base prices are denominated in INR (₹50–₹150 per module).
 */

export const DEFAULT_COUNTRY_CODE = 'IN';
export const DEFAULT_CURRENCY_CODE = 'INR';
export const DEFAULT_PAYMENT_MODE = 'card';

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', rateFromINR: 1, locale: 'en-IN' },
  { code: 'USD', symbol: '$', name: 'US Dollar', rateFromINR: 1 / 84, locale: 'en-US' },
  { code: 'GBP', symbol: '£', name: 'British Pound', rateFromINR: 0.79 / 84, locale: 'en-GB' },
  { code: 'EUR', symbol: '€', name: 'Euro', rateFromINR: 0.92 / 84, locale: 'en-IE' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', rateFromINR: 1.34 / 84, locale: 'en-SG' },
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham', rateFromINR: 3.67 / 84, locale: 'en-AE' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rateFromINR: 1.53 / 84, locale: 'en-AU' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', rateFromINR: 1.38 / 84, locale: 'en-CA' },
];

export const COUNTRIES = [
  { code: 'IN', name: 'India', defaultCurrency: 'INR', taxLabel: 'GST (18%)', taxRate: 0.18 },
  { code: 'US', name: 'United States', defaultCurrency: 'USD', taxLabel: 'Sales Tax (8%)', taxRate: 0.08 },
  { code: 'GB', name: 'United Kingdom', defaultCurrency: 'GBP', taxLabel: 'VAT (20%)', taxRate: 0.2 },
  { code: 'SG', name: 'Singapore', defaultCurrency: 'SGD', taxLabel: 'GST (9%)', taxRate: 0.09 },
  { code: 'AE', name: 'United Arab Emirates', defaultCurrency: 'AED', taxLabel: 'VAT (5%)', taxRate: 0.05 },
  { code: 'AU', name: 'Australia', defaultCurrency: 'AUD', taxLabel: 'GST (10%)', taxRate: 0.1 },
  { code: 'CA', name: 'Canada', defaultCurrency: 'CAD', taxLabel: 'HST (13%)', taxRate: 0.13 },
  { code: 'EU', name: 'European Union', defaultCurrency: 'EUR', taxLabel: 'VAT (19%)', taxRate: 0.19 },
];

export const PAYMENT_MODES = [
  { id: 'card', label: 'Card', description: 'Credit / Debit' },
  { id: 'upi', label: 'UPI / Instant', description: 'QR & instant pay' },
  { id: 'netbanking', label: 'Net Banking', description: 'Bank transfer' },
  { id: 'wallet', label: 'Wallet', description: 'Apple / Google Pay' },
];

const GRADE_BASE_PRICES_INR = {
  1: 50,
  2: 60,
  3: 70,
  4: 80,
  5: 90,
  6: 100,
  7: 110,
  8: 115,
  9: 125,
  10: 145,
};

/**
 * Returns deterministic module pricing strictly between ₹50 and ₹150 INR.
 */
export function getLessonBasePriceINR(lesson) {
  if (!lesson) return 0;
  const base = GRADE_BASE_PRICES_INR[lesson.grade] ?? 90;
  const step = ((lesson.chapterNumber - 1) % 6) * 5;
  return Math.min(150, Math.max(50, base + step));
}

export function getCountryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
}

export function getCurrencyByCode(code) {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];
}
