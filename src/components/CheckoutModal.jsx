import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  QrCode,
  Wallet,
  X,
} from 'lucide-react';
import { SelectDropdown } from './SelectDropdown.jsx';
import { formatMoney } from '../utils/cartCalculations.js';

const PAYMENT_ICON_MAP = {
  card: CreditCard,
  upi: QrCode,
  netbanking: Landmark,
  wallet: Wallet,
};

export function CheckoutModal({
  isOpen,
  onClose,
  summary,
  countries,
  selectedCountry,
  onChangeCountry,
  currencies,
  selectedCurrency,
  onChangeCurrency,
  paymentModes,
  selectedPaymentMode,
  onChangePaymentMode,
}) {
  const [confirmed, setConfirmed] = useState(false);
  const titleId = useId();
  const closeButtonRef = useRef(null);

  const countryOptions = useMemo(
    () =>
      countries.map((c) => ({
        value: c.code,
        label: `${c.name} (${c.taxLabel})`,
        displayLabel: c.name,
      })),
    [countries]
  );

  const currencyOptions = useMemo(
    () =>
      currencies.map((c) => ({
        value: c.code,
        label: `${c.code} (${c.symbol}) — ${c.name}`,
        displayLabel: `${c.code} (${c.symbol}) — ${c.name}`,
      })),
    [currencies]
  );

  const activePayment =
    paymentModes.find((m) => m.id === selectedPaymentMode) || paymentModes[0];

  // Reset confirmation view whenever modal opens and handle Escape key
  useEffect(() => {
    if (!isOpen) {
      setConfirmed(false);
      return undefined;
    }

    const previousActive = document.activeElement;
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previousActive && typeof previousActive.focus === 'function') {
        previousActive.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#141928]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Surface */}
      <div className="relative z-10 w-full max-w-[500px] max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-[#E6EAF2] shadow-2xl p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#EEF1F7]">
          <div>
            <h2
              id={titleId}
              className="text-[18px] font-bold text-[#141928] tracking-tight"
            >
              Checkout Options
            </h2>
            <p className="text-[12.5px] text-[#64748B] mt-0.5">
              Select your country, currency, and preferred payment mode.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close checkout popup"
            className="w-8 h-8 rounded-lg border border-[#E2E8F0] text-[#64748B] hover:text-[#141928] hover:bg-[#F8FAFC] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmed ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#E7F8F1] text-[#10B981] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-[#141928]">
                Checkout Summary Confirmed
              </h3>
              <p className="text-[13px] text-[#475569] mt-1">
                {summary.itemCount} {summary.itemCount === 1 ? 'item' : 'items'} •{' '}
                <strong className="text-[#141928]">
                  {formatMoney(summary.total, selectedCurrency)}
                </strong>
              </p>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 text-left text-[12.5px] space-y-1.5">
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">Country / Region:</span>
                <span className="font-semibold text-[#141928]">{selectedCountry.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">Currency:</span>
                <span className="font-semibold text-[#141928]">
                  {selectedCurrency.code} ({selectedCurrency.name})
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">Mode of Payment:</span>
                <span className="font-semibold text-[#141928]">{activePayment.label}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full h-10 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* Selectors */}
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <SelectDropdown
                  label="Country / Region"
                  options={countryOptions}
                  value={selectedCountry.code}
                  onChange={onChangeCountry}
                />

                <SelectDropdown
                  label="Currency"
                  options={currencyOptions}
                  value={selectedCurrency.code}
                  onChange={onChangeCurrency}
                />
              </div>

              <div>
                <span className="block text-[12px] font-semibold text-[#475569] mb-2">
                  Mode of Payment
                </span>
                <div
                  role="radiogroup"
                  aria-label="Mode of Payment"
                  className="grid grid-cols-2 gap-2.5"
                >
                  {paymentModes.map((mode) => {
                    const Icon = PAYMENT_ICON_MAP[mode.id] || CreditCard;
                    const isSelected = mode.id === selectedPaymentMode;

                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => onChangePaymentMode(mode.id)}
                        className={`rounded-xl border px-3 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isSelected
                            ? 'border-[#2563EB] bg-[#EFF4FF] text-[#1D4ED8] shadow-xs'
                            : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isSelected ? 'text-[#2563EB]' : 'text-[#64748B]'
                            }`}
                          />
                          <span className="text-[13px] font-semibold truncate">
                            {mode.label}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#64748B] truncate mt-0.5">
                          {mode.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Updated Totals Preview */}
              <div className="rounded-xl bg-[#F8FAFD] border border-[#E6EAF2] p-3.5 space-y-2 text-[13px]">
                {summary.lessonCount > 0 && (
                  <div className="flex items-center justify-between text-[#475569]">
                    <span>
                      {summary.lessonCount} {summary.lessonCount === 1 ? 'Lesson' : 'Lessons'}:
                    </span>
                    <span className="font-semibold text-[#141928] tabular-nums">
                      {formatMoney(summary.lessonsSubtotal, selectedCurrency)}
                    </span>
                  </div>
                )}
                {summary.membershipCount > 0 && (
                  <div className="flex items-center justify-between text-[#475569]">
                    <span>
                      {summary.membershipCount}{' '}
                      {summary.membershipCount === 1 ? 'Membership' : 'Memberships'}:
                    </span>
                    <span className="font-semibold text-[#141928] tabular-nums">
                      {formatMoney(summary.membershipsSubtotal, selectedCurrency)}
                    </span>
                  </div>
                )}
                {summary.discount > 0 && (
                  <div className="flex items-center justify-between text-[#475569]">
                    <span>Bundle discount (10%):</span>
                    <span className="font-semibold text-[#16A34A] tabular-nums">
                      -{formatMoney(summary.discount, selectedCurrency)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[#475569]">
                  <span>{summary.taxLabel}:</span>
                  <span className="font-semibold text-[#141928] tabular-nums">
                    {formatMoney(summary.taxAmount, selectedCurrency)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E6EAF2] flex items-baseline justify-between">
                  <span className="font-bold text-[#141928]">
                    Total ({selectedCurrency.code}):
                  </span>
                  <span className="text-[18px] font-bold text-[#141928] tabular-nums">
                    {formatMoney(summary.total, selectedCurrency)}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="pt-3 border-t border-[#EEF1F7] flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto h-10 px-4 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[13.5px] font-semibold text-[#334155] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setConfirmed(true)}
                className="w-full sm:w-auto h-10 px-5 rounded-xl bg-gradient-to-r from-[#38BDF8] via-[#4F6AF5] to-[#7C3AED] hover:opacity-95 text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Confirm & Pay {formatMoney(summary.total, selectedCurrency)}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
