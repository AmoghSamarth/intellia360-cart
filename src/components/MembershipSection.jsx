import React from 'react';
import { Check, CheckCircle2, Crown, Zap } from 'lucide-react';
import { formatMoney, getMembershipPrice } from '../utils/cartCalculations.js';

export function MembershipSection({
  plans,
  billingCycle,
  currency,
  onChangeBillingCycle,
  selectedPlanIds,
  onTogglePlan,
}) {
  return (
    <div className="pt-2 border-t border-[#E4E9F2]">
      <section
        aria-labelledby="membership-heading"
        className="bg-[#FAFBFD] rounded-2xl border border-[#E6EAF2] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-[#D97706] fill-[#FBBF24]" />
              <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                Optional Membership
              </span>
            </div>
            <h2
              id="membership-heading"
              className="text-[17px] font-bold text-[#141928] tracking-tight mt-1"
            >
              Looking for unlimited learning?
            </h2>
            <p className="text-[13px] text-[#475569] mt-0.5">
              Explore our membership plans for access to more learning opportunities, or check out individual lessons above.
            </p>
          </div>

          {/* Billing cycle toggle */}
          <div
            role="group"
            aria-label="Membership billing cycle"
            className="inline-flex items-center rounded-full bg-white p-1 border border-[#E2E8F0]"
          >
            <button
              type="button"
              aria-pressed={billingCycle === 'month'}
              onClick={() => onChangeBillingCycle('month')}
              className={`px-3.5 py-1 rounded-full text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                billingCycle === 'month'
                  ? 'bg-[#EFF4FF] text-[#2563EB]'
                  : 'text-[#475569] hover:text-[#141928]'
              }`}
            >
              1 month
            </button>
            <button
              type="button"
              aria-pressed={billingCycle === 'year'}
              onClick={() => onChangeBillingCycle('year')}
              className={`px-3.5 py-1 rounded-full text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                billingCycle === 'year'
                  ? 'bg-[#EFF4FF] text-[#2563EB]'
                  : 'text-[#475569] hover:text-[#141928]'
              }`}
            >
              1 year
            </button>
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
          {plans.map((plan) => {
            const isAdded = selectedPlanIds.includes(plan.id);
            const hasOtherPlan = selectedPlanIds.length > 0 && !isAdded;
            const price = getMembershipPrice(plan, billingCycle, currency);
            const periodLabel = billingCycle === 'year' ? 'year' : 'month';

            return (
              <div
                key={plan.id}
                className={`rounded-xl border bg-white px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                  isAdded ? 'border-[#A7F3D0] bg-[#F7FDFB]' : 'border-[#E6EAF2]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {plan.badgeTone === 'teal' ? (
                      <span className="w-5 h-5 rounded-full bg-[#14B8A6] text-white flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span className="w-5 h-5 rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
                        <Zap className="w-3.5 h-3.5 fill-[#F59E0B]" />
                      </span>
                    )}
                    <h3 className="text-[14.5px] font-bold text-[#141928]">{plan.name}</h3>
                  </div>
                  <p className="text-[12.5px] text-[#475569] mt-1">{plan.description}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 shrink-0">
                  <span className="text-[14px] font-bold text-[#141928] tabular-nums whitespace-nowrap">
                    {formatMoney(price, currency)} / {periodLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onTogglePlan(plan.id)}
                    aria-pressed={isAdded}
                    aria-label={
                      isAdded
                        ? `Remove ${plan.name} membership from cart`
                        : hasOtherPlan
                          ? `Switch to ${plan.name} membership in cart`
                          : `Add ${plan.name} membership to cart`
                    }
                    className={`h-9 px-4 rounded-lg text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isAdded
                        ? 'bg-[#E7F8F1] border border-[#A7F3D0] text-[#059669]'
                        : 'bg-white border border-[#CBD5E1] text-[#1E293B] hover:bg-[#EFF4FF] hover:border-[#93C5FD] hover:text-[#2563EB]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>In Cart</span>
                      </>
                    ) : (
                      <span>{hasOtherPlan ? 'Switch' : 'Add'}</span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
