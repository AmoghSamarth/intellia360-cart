import { getLessonBasePriceINR } from '../data/pricingConfig.js';

export const BUNDLE_DISCOUNT_THRESHOLD = 3;
export const BUNDLE_DISCOUNT_RATE = 0.1;

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function convertFromINR(inrAmount, currency) {
  const rate = currency?.rateFromINR ?? 1;
  if (rate === 1) return Math.round(Number(inrAmount) * 100) / 100;
  return Math.round(Number(inrAmount) * rate * 100) / 100;
}

/**
 * Single source of truth for displaying and summing a lesson's price in any currency.
 */
export function getLessonPrice(lesson, currency) {
  return convertFromINR(getLessonBasePriceINR(lesson), currency);
}

/**
 * Single source of truth for displaying and summing a membership plan's price in any currency.
 */
export function getMembershipPrice(plan, billingCycle, currency) {
  const baseINR = billingCycle === 'year' ? plan.yearlyPrice : plan.monthlyPrice;
  return convertFromINR(baseINR, currency);
}

export function formatMoney(amount, currency) {
  const code = currency?.code || 'INR';
  const locale = currency?.locale || 'en-IN';

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency?.symbol || '₹'}${Number(amount).toFixed(2)}`;
  }
}

export function calculateOrderSummary(
  cartLessons,
  { country, currency, cartMemberships = [], billingCycle = 'year' }
) {
  const lessonCount = cartLessons.length;
  const membershipCount = cartMemberships.length;
  const itemCount = lessonCount + membershipCount;
  const gradeMap = new Map();

  for (const lesson of cartLessons) {
    gradeMap.set(lesson.grade, (gradeMap.get(lesson.grade) || 0) + 1);
  }

  const gradeBreakdown = Array.from(gradeMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([grade, count]) => ({ grade, count }));

  if (itemCount === 0) {
    return {
      itemCount: 0,
      lessonCount: 0,
      membershipCount: 0,
      gradeBreakdown,
      lessonsSubtotal: 0,
      membershipsSubtotal: 0,
      subtotal: 0,
      discount: 0,
      discountRate: 0,
      taxAmount: 0,
      taxRate: country?.taxRate ?? 0,
      taxLabel: country?.taxLabel ?? 'Tax',
      total: 0,
    };
  }

  const lessonsSubtotal =
    Math.round(
      cartLessons.reduce(
        (sum, lesson) => sum + getLessonPrice(lesson, currency),
        0
      ) * 100
    ) / 100;

  const membershipsSubtotal =
    Math.round(
      cartMemberships.reduce(
        (sum, plan) => sum + getMembershipPrice(plan, billingCycle, currency),
        0
      ) * 100
    ) / 100;

  const subtotal = Math.round((lessonsSubtotal + membershipsSubtotal) * 100) / 100;
  const discountRate = lessonCount >= BUNDLE_DISCOUNT_THRESHOLD ? BUNDLE_DISCOUNT_RATE : 0;
  const discount = Math.round(lessonsSubtotal * discountRate * 100) / 100;
  const taxableAmount = Math.max(0, subtotal - discount);
  const taxRate = country?.taxRate ?? 0;
  const taxAmount = Math.round(taxableAmount * taxRate * 100) / 100;
  const total = Math.round((taxableAmount + taxAmount) * 100) / 100;

  return {
    itemCount,
    lessonCount,
    membershipCount,
    gradeBreakdown,
    lessonsSubtotal,
    membershipsSubtotal,
    subtotal,
    discount,
    discountRate,
    taxAmount,
    taxRate,
    taxLabel: country?.taxLabel ?? 'Tax',
    total,
  };
}
