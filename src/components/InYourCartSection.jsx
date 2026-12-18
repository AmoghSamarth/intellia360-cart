import React from 'react';
import { CheckCircle2, ShoppingBag, Trash2, Zap } from 'lucide-react';
import { LessonThumbnail } from './LessonThumbnail.jsx';
import { formatChapterLabel } from '../data/catalogData.js';
import {
  formatMoney,
  getLessonPrice,
  getMembershipPrice,
} from '../utils/cartCalculations.js';

export function InYourCartSection({
  items,
  memberships = [],
  billingCycle = 'year',
  currency,
  onRemoveItem,
  onRemoveMembership,
  onRemoveAll,
}) {
  const totalCount = items.length + memberships.length;
  const isScrollable = totalCount > 3;

  return (
    <section
      aria-labelledby="in-your-cart-heading"
      className="bg-white rounded-2xl border border-[#E8ECF4] shadow-card px-4 py-3.5 sm:px-5 sm:py-4"
    >
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <div className="flex items-center gap-2.5">
          <h1
            id="in-your-cart-heading"
            className="text-[17px] font-bold text-[#141928] tracking-tight"
          >
            In your cart
          </h1>
          <span className="px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] text-[11.5px] font-semibold tabular-nums">
            {totalCount} {totalCount === 1 ? 'item' : 'items'}
          </span>
        </div>

        {totalCount > 0 && (
          <button
            type="button"
            onClick={onRemoveAll}
            className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-2 rounded px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove all</span>
          </button>
        )}
      </div>

      {totalCount === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DCE2EE] bg-[#F8FAFD] px-4 py-3.5 flex items-center gap-3">
          <span className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] text-[#94A3B8] flex items-center justify-center shrink-0">
            <ShoppingBag className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[13.5px] font-semibold text-[#334155]">Your cart is empty</p>
            <p className="text-[12px] text-[#64748B]">
              Browse lessons below or pick a membership plan to get started.
            </p>
          </div>
        </div>
      ) : (
        <div
          className={`space-y-2 ${
            isScrollable ? 'max-h-[228px] overflow-y-auto pr-1' : ''
          }`}
        >
          {items.map((lesson) => {
            const price = getLessonPrice(lesson, currency);

            return (
              <div
                key={lesson.id}
                className="rounded-xl border border-[#EEF1F7] bg-white px-3 py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 transition-colors hover:border-[#DCE3F0]"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <LessonThumbnail
                    category={lesson.thumbnailCategory}
                    className="w-[62px] h-[38px] rounded-md shrink-0 border border-[#E8ECF4]"
                  />
                  <div className="min-w-0">
                    <h2 className="text-[13.5px] font-semibold text-[#141928] truncate leading-snug">
                      {lesson.title}
                    </h2>
                    <p className="text-[11.5px] text-[#64748B] truncate leading-snug">
                      Grade {lesson.grade} • {formatChapterLabel(lesson)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 ml-auto">
                  <span className="text-[13.5px] font-bold text-[#141928] tabular-nums whitespace-nowrap">
                    {formatMoney(price, currency)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(lesson.id)}
                    aria-label={`Remove ${lesson.title} from cart`}
                    className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-[#FEF2F2] text-[#EF4444] hover:bg-[#FEE2E2] text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span className="hidden sm:inline">Remove</span>
                  </button>
                </div>
              </div>
            );
          })}

          {memberships.map((plan) => {
            const price = getMembershipPrice(plan, billingCycle, currency);
            const cycleLabel = billingCycle === 'year' ? '1 year' : '1 month';

            return (
              <div
                key={`membership-${plan.id}`}
                className="rounded-xl border border-[#DCE7FE] bg-[#F8FAFF] px-3 py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div
                    className={`w-[62px] h-[38px] rounded-md shrink-0 border flex items-center justify-center ${
                      plan.badgeTone === 'teal'
                        ? 'bg-gradient-to-br from-[#CCFBF1] to-[#E0F2FE] border-[#99F6E4] text-[#0D9488]'
                        : 'bg-gradient-to-br from-[#FEF3C7] to-[#EDE9FE] border-[#FDE68A] text-[#D97706]'
                    }`}
                    aria-hidden="true"
                  >
                    {plan.badgeTone === 'teal' ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Zap className="w-5 h-5 fill-current" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h2 className="text-[13.5px] font-semibold text-[#141928] truncate leading-snug">
                        Intellia360 {plan.name} Membership
                      </h2>
                      <span className="px-1.5 py-0.5 rounded bg-[#E0E9FF] text-[#2563EB] text-[9.5px] font-bold uppercase tracking-wide shrink-0">
                        Plan
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#64748B] truncate leading-snug">
                      {cycleLabel} plan • {plan.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 ml-auto">
                  <span className="text-[13.5px] font-bold text-[#141928] tabular-nums whitespace-nowrap">
                    {formatMoney(price, currency)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onRemoveMembership?.(plan.id)}
                    aria-label={`Remove ${plan.name} membership from cart`}
                    className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-[#FEF2F2] text-[#EF4444] hover:bg-[#FEE2E2] text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span className="hidden sm:inline">Remove</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
