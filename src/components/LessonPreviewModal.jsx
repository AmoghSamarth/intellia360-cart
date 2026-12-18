import React, { useEffect, useId, useRef } from 'react';
import { Check, ShoppingCart, X } from 'lucide-react';
import { LessonThumbnail } from './LessonThumbnail.jsx';
import { formatChapterLabel, getLessonTopic } from '../data/catalogData.js';
import { formatMoney, getLessonPrice } from '../utils/cartCalculations.js';

/**
 * Compact, accessible modal displaying verified syllabus metadata and illustration
 * for a selected lesson without inventing unverified descriptions.
 */
export function LessonPreviewModal({
  lesson,
  currency,
  isInCart,
  onAddToCart,
  onClose,
}) {
  const titleId = useId();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!lesson) return undefined;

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
  }, [lesson, onClose]);

  if (!lesson) return null;

  const price = getLessonPrice(lesson, currency);
  const topic = getLessonTopic(lesson);
  const chapterLabel = formatChapterLabel(lesson);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className="fixed inset-0 bg-[#141928]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[440px] rounded-2xl bg-white border border-[#E6EAF2] shadow-2xl p-5">
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="min-w-0">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#EFF4FF] text-[#2563EB] text-[11px] font-semibold">
              Grade {lesson.grade} • {topic}
            </span>
            <h2
              id={titleId}
              className="text-[17px] font-bold text-[#141928] mt-1.5 leading-snug"
            >
              {lesson.title}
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

        <LessonThumbnail
          category={lesson.thumbnailCategory}
          className="w-full h-[140px] rounded-xl border border-[#E8ECF4] mb-4"
        />

        <dl className="rounded-xl bg-[#F8FAFD] border border-[#E8ECF4] p-3.5 space-y-2 text-[13px] mb-4">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#64748B]">Grade</dt>
            <dd className="font-semibold text-[#141928]">Grade {lesson.grade}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#64748B]">Chapter</dt>
            <dd className="font-semibold text-[#141928] text-right">{chapterLabel}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#64748B]">Topic Area</dt>
            <dd className="font-semibold text-[#141928]">{topic}</dd>
          </div>
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E6EAF2]">
            <dt className="text-[#475569] font-medium">Module Price</dt>
            <dd className="font-bold text-[15px] text-[#141928] tabular-nums">
              {formatMoney(price, currency)}
            </dd>
          </div>
        </dl>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-4 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[13px] font-semibold text-[#334155] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Close
          </button>

          <button
            type="button"
            disabled={isInCart}
            onClick={() => onAddToCart(lesson)}
            className={`flex-1 h-10 px-4 rounded-xl text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              isInCart
                ? 'bg-[#E7F8F1] border border-[#A7F3D0] text-[#059669] cursor-default'
                : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-xs'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
