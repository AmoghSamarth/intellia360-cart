import React from 'react';
import { ArrowRight, BookCheck, FileText } from 'lucide-react';
import { formatMoney } from '../utils/cartCalculations.js';

export function OrderSummary({
  summary,
  selectedCountry,
  selectedCurrency,
  onOpenCheckout,
}) {
  return (
    <aside
      aria-labelledby="order-summary-heading"
      className="bg-white rounded-2xl border border-[#E8ECF4] shadow-card p-5 sm:p-6 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </span>
            <h2
              id="order-summary-heading"
              className="text-[18px] font-bold text-[#141928] tracking-tight"
            >
              Order Summary
            </h2>
          </div>
          <span className="text-[11px] font-semibold text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] rounded-full px-2 py-0.5">
            {selectedCurrency.code}
          </span>
        </div>

        {/* Clean Itemized Pricing Breakdown */}
        <dl className="space-y-3 text-[13.5px]">
          {(summary.lessonCount > 0 || summary.membershipCount === 0) && (
            <div className="flex items-center justify-between text-[#475569]">
              <dt>
                {summary.lessonCount} {summary.lessonCount === 1 ? 'Lesson' : 'Lessons'}:
              </dt>
              <dd className="font-bold text-[#141928] tabular-nums">
                {formatMoney(summary.lessonsSubtotal, selectedCurrency)}
              </dd>
            </div>
          )}

          {summary.membershipCount > 0 && (
            <div className="flex items-center justify-between text-[#475569]">
              <dt>
                {summary.membershipCount}{' '}
                {summary.membershipCount === 1 ? 'Membership' : 'Memberships'}:
              </dt>
              <dd className="font-bold text-[#141928] tabular-nums">
                {formatMoney(summary.membershipsSubtotal, selectedCurrency)}
              </dd>
            </div>
          )}

          {summary.discount > 0 ? (
            <div className="flex items-center justify-between text-[#475569]">
              <dt>Bundle discount (10%):</dt>
              <dd className="font-semibold text-[#16A34A] tabular-nums">
                -{formatMoney(summary.discount, selectedCurrency)}
              </dd>
            </div>
          ) : (
            summary.lessonCount > 0 && (
              <div className="text-[11.5px] text-[#64748B]">
                Add {3 - summary.lessonCount} more{' '}
                {3 - summary.lessonCount === 1 ? 'lesson' : 'lessons'} for a 10% bundle discount.
              </div>
            )
          )}

          <div className="flex items-center justify-between text-[#475569]">
            <dt>{summary.taxLabel}:</dt>
            <dd className="font-semibold text-[#141928] tabular-nums">
              {formatMoney(summary.taxAmount, selectedCurrency)}
            </dd>
          </div>
        </dl>

        <div className="my-4 border-t border-[#EEF1F7]" />

        <div className="flex items-baseline justify-between gap-2 mb-5">
          <span className="text-[15px] font-semibold text-[#141928]">
            Total ({selectedCurrency.code}):
          </span>
          <span className="text-[22px] font-bold text-[#141928] tabular-nums text-right">
            {formatMoney(summary.total, selectedCurrency)}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenCheckout}
          disabled={summary.itemCount === 0}
          className={`w-full h-11 rounded-xl text-white text-[14.5px] font-semibold flex items-center justify-center gap-2 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 ${
            summary.itemCount === 0
              ? 'bg-[#CBD5E1] cursor-not-allowed'
              : 'bg-gradient-to-r from-[#38BDF8] via-[#4F6AF5] to-[#7C3AED] hover:opacity-95 active:scale-[0.99]'
          }`}
        >
          <span>Checkout</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-4 rounded-xl bg-[#F6F8FC] border border-[#E8EDF5] px-3.5 py-3 flex items-start gap-3">
        <span className="w-8 h-8 rounded-lg bg-[#E8EEFC] text-[#4F46E5] flex items-center justify-center shrink-0 mt-0.5">
          <BookCheck className="w-4 h-4" />
        </span>
        <div className="text-[12px] leading-snug">
          <div className="font-semibold text-[#141928]">
            {selectedCountry.name} • {selectedCurrency.code}
          </div>
          <div className="text-[#475569] mt-0.5">
            Choose country, currency & payment mode at checkout.
          </div>
        </div>
      </div>
    </aside>
  );
}
