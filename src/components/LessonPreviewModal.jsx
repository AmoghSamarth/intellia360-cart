import React, { useEffect, useId, useRef } from 'react';
import {
  BookOpen,
  Check,
  Info,
  Layers,
  Lightbulb,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { LessonThumbnail } from './LessonThumbnail.jsx';
import { getLessonPreviewContent } from '../data/lessonPreviews.js';
import { formatMoney, getLessonPrice } from '../utils/cartCalculations.js';

/**
 * Reusable two-column educational preview modal driven dynamically by any
 * of the 83 syllabus lessons. Keeps cart state synchronized and locks body scroll.
 */
export function LessonPreviewModal({
  lesson,
  currency,
  isInCart,
  onAddToCart,
  onRemoveFromCart,
  onClose,
}) {
  const titleId = useId();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!lesson) return undefined;

    const previousActive = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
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
      document.body.style.overflow = previousOverflow;
      if (previousActive && typeof previousActive.focus === 'function') {
        previousActive.focus();
      }
    };
  }, [lesson, onClose]);

  if (!lesson) return null;

  const preview = getLessonPreviewContent(lesson);
  const price = getLessonPrice(lesson, currency);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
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

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-[740px] max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-[#E6EAF2] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-[#EEF1F7] px-5 py-4 sm:px-6 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EFF4FF] text-[#2563EB] text-[11.5px] font-semibold">
                {preview.gradeLabel} • {preview.chapterLabel}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] text-[11px] font-semibold">
                {preview.topic}
              </span>
            </div>
            <h2
              id={titleId}
              className="text-[18px] sm:text-[20px] font-bold text-[#141928] mt-1.5 leading-snug"
            >
              {preview.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close lesson preview"
            className="w-8 h-8 rounded-lg border border-[#E2E8F0] text-[#64748B] hover:text-[#141928] hover:bg-[#F8FAFC] flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Two-column body */}
        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-[248px_minmax(0,1fr)] gap-5 items-start">
          {/* Left column: Visual + Metadata */}
          <div className="space-y-3.5">
            <div className="rounded-xl overflow-hidden border border-[#E8ECF4] bg-[#F8FAFD]">
              <LessonThumbnail
                category={lesson.thumbnailCategory}
                className="w-full h-[156px] sm:h-[168px]"
              />
            </div>

            <div className="rounded-xl bg-[#F8FAFD] border border-[#E8ECF4] p-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                Lesson Information
              </div>
              <dl className="space-y-2 text-[12.5px]">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#64748B]">Grade</dt>
                  <dd className="font-semibold text-[#141928]">{preview.gradeLabel}</dd>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <dt className="text-[#64748B] shrink-0">Chapter</dt>
                  <dd className="font-semibold text-[#141928] text-right">
                    {preview.chapterLabel}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#64748B]">Topic</dt>
                  <dd className="font-semibold text-[#141928]">{preview.topic}</dd>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E6EAF2]">
                  <dt className="text-[#475569] font-medium">Price</dt>
                  <dd className="font-bold text-[15px] text-[#141928] tabular-nums">
                    {formatMoney(price, currency)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right column: Educational overview, topic coverage, illustrative example, Cart CTA */}
          <div className="space-y-4 min-w-0">
            {/* Lesson Overview */}
            <div>
              <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#141928] mb-1">
                <BookOpen className="w-4 h-4 text-[#2563EB]" />
                <h3>Lesson overview</h3>
              </div>
              <p className="text-[13.5px] text-[#334155] leading-relaxed">
                {preview.overview}
              </p>
            </div>

            {/* What this topic covers */}
            {preview.covers?.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#141928] mb-2">
                  <Layers className="w-4 h-4 text-[#4F46E5]" />
                  <h3>What this topic covers</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {preview.covers.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F4F6FB] border border-[#E2E8F0] text-[12px] font-medium text-[#1E293B]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#2563EB]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Illustrative Example */}
            <div className="rounded-xl border border-[#DCE7FE] bg-[#F8FAFF] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1E3A8A]">
                  <Lightbulb className="w-4 h-4 text-[#2563EB]" />
                  <span>Example / Visual Explanation</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] text-[10.5px] font-semibold">
                  Illustrative Preview
                </span>
              </div>

              <div className="rounded-lg bg-white border border-[#E2E8F0] px-3 py-2 text-[14px] font-bold text-[#141928] tracking-tight mb-2">
                {preview.exampleExpression}
              </div>
              <p className="text-[12.5px] text-[#475569] leading-relaxed">
                {preview.exampleExplanation}
              </p>
              <p className="mt-2 pt-2 border-t border-[#E2E8F0] flex items-start gap-1.5 text-[11px] text-[#64748B]">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#64748B]" />
                <span>
                  Illustrative concept summary based on syllabus topic metadata — not an excerpt of live course exercises.
                </span>
              </p>
            </div>

            {/* Cart Action Bar */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              {isInCart ? (
                <>
                  <button
                    type="button"
                    disabled
                    className="flex-1 min-w-[160px] h-10 px-4 rounded-xl bg-[#E7F8F1] border border-[#A7F3D0] text-[#059669] text-[13.5px] font-semibold flex items-center justify-center gap-2 cursor-default"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>Added to Cart</span>
                  </button>
                  {onRemoveFromCart && (
                    <button
                      type="button"
                      onClick={() => onRemoveFromCart(lesson.id)}
                      aria-label={`Remove ${lesson.title} from cart`}
                      className="h-10 px-3.5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onAddToCart(lesson)}
                  className="flex-1 h-10 px-4 rounded-xl bg-gradient-to-r from-[#38BDF8] via-[#4F6AF5] to-[#7C3AED] hover:opacity-95 text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart • {formatMoney(price, currency)}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="h-10 px-4 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[13px] font-semibold text-[#334155] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
