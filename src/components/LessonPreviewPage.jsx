import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Info,
  Layers,
  Lightbulb,
  ShoppingBag,
  ShoppingCart,
  Trash2,
} from 'lucide-react';
import { LessonThumbnail } from './LessonThumbnail.jsx';
import { formatChapterLabel, getLessonsForGrade } from '../data/catalogData.js';
import { getLessonPreviewContent, getLessonPreviewPath } from '../data/lessonPreviews.js';
import { formatMoney, getLessonPrice } from '../utils/cartCalculations.js';

/**
 * Dedicated full-page lesson preview view rendered at `/lesson/:id`.
 */
export function LessonPreviewPage({
  lesson,
  currency,
  cartCount,
  isInCart,
  cartLessonIds,
  onAddToCart,
  onRemoveFromCart,
  onBackToCart,
  onSelectLesson,
}) {
  if (!lesson) {
    return (
      <div className="max-w-[720px] mx-auto py-8">
        <div className="bg-white rounded-2xl border border-[#E8ECF4] shadow-card p-6 sm:p-8 text-center space-y-4">
          <BookOpen className="w-10 h-10 text-[#94A3B8] mx-auto" />
          <div>
            <h1 className="text-[20px] font-bold text-[#141928]">Lesson not found</h1>
            <p className="text-[13.5px] text-[#64748B] mt-1">
              The requested syllabus lesson could not be found. Return to the cart to browse all grades.
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToCart}
            className="h-10 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13.5px] font-semibold inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Cart</span>
          </button>
        </div>
      </div>
    );
  }

  const preview = getLessonPreviewContent(lesson);
  const price = getLessonPrice(lesson, currency);
  const relatedLessons = getLessonsForGrade(lesson.grade)
    .filter((item) => item.id !== lesson.id)
    .slice(0, 4);

  return (
    <div className="max-w-[1160px] mx-auto space-y-5">
      {/* Top Navigation & Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToCart();
            }}
            className="h-10 px-3.5 rounded-xl bg-white border border-[#DCE2EE] hover:border-[#94A3B8] hover:bg-[#F8FAFC] text-[13px] font-semibold text-[#1E293B] inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Cart</span>
          </a>

          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-[12.5px] text-[#64748B] min-w-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackToCart();
              }}
              className="hover:text-[#2563EB] transition-colors"
            >
              Cart
            </a>
            <span aria-hidden="true">/</span>
            <span>{preview.gradeLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#141928] truncate max-w-[260px]">
              {preview.title}
            </span>
          </nav>
        </div>

        <button
          type="button"
          onClick={onBackToCart}
          className="h-10 px-3.5 rounded-xl bg-white border border-[#DCE2EE] hover:border-[#2563EB]/40 text-[13px] font-semibold text-[#141928] inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <ShoppingBag className="w-4 h-4 text-[#2563EB]" />
          <span className="tabular-nums">
            Cart ({cartCount})
          </span>
        </button>
      </div>

      {/* Main Two-Column Preview Content */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-5 items-start">
        {/* Left Main Column */}
        <div className="space-y-5 min-w-0">
          <article className="bg-white rounded-2xl border border-[#E8ECF4] shadow-card p-5 sm:p-6 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EFF4FF] text-[#2563EB] text-[12px] font-semibold">
                  {preview.gradeLabel} • {preview.chapterLabel}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] text-[11.5px] font-semibold">
                  {preview.topic}
                </span>
              </div>

              <h1 className="text-[22px] sm:text-[26px] font-bold text-[#141928] tracking-tight mt-2.5 leading-snug">
                {preview.title}
              </h1>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#E8ECF4] bg-[#F8FAFD]">
              <LessonThumbnail
                category={lesson.thumbnailCategory}
                className="w-full h-[180px] sm:h-[230px]"
              />
            </div>

            {/* Lesson Overview */}
            <div>
              <div className="flex items-center gap-2 text-[14px] font-bold text-[#141928] mb-1.5">
                <BookOpen className="w-4 h-4 text-[#2563EB]" />
                <h2>Lesson overview</h2>
              </div>
              <p className="text-[14px] text-[#334155] leading-relaxed">
                {preview.overview}
              </p>
            </div>

            {/* What this topic covers */}
            {preview.covers?.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-[14px] font-bold text-[#141928] mb-2.5">
                  <Layers className="w-4 h-4 text-[#4F46E5]" />
                  <h2>What this topic covers</h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {preview.covers.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E6EAF2] text-[13px] font-medium text-[#1E293B]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#2563EB] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          {/* Example / Visual Explanation Card */}
          <section
            aria-labelledby="illustrative-example-heading"
            className="bg-white rounded-2xl border border-[#DCE7FE] shadow-card p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#2563EB]" />
                <h2
                  id="illustrative-example-heading"
                  className="text-[15px] font-bold text-[#1E3A8A]"
                >
                  Example / Visual Explanation
                </h2>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EFF4FF] border border-[#DBEAFE] text-[#2563EB] text-[11px] font-semibold">
                Illustrative Preview
              </span>
            </div>

            <div className="rounded-xl bg-[#F8FAFF] border border-[#E2E8F0] px-4 py-3 text-[16px] font-bold text-[#141928] tracking-tight mb-3">
              {preview.exampleExpression}
            </div>

            <p className="text-[13.5px] text-[#475569] leading-relaxed">
              {preview.exampleExplanation}
            </p>

            <p className="mt-3 pt-3 border-t border-[#EEF1F7] flex items-start gap-2 text-[11.5px] text-[#64748B]">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#64748B]" />
              <span>
                Illustrative concept preview generated from syllabus topic metadata — not an excerpt of live course exercises.
              </span>
            </p>
          </section>
        </div>

        {/* Right Sticky Purchase / Metadata Card */}
        <aside
          aria-labelledby="lesson-purchase-heading"
          className="bg-white rounded-2xl border border-[#E8ECF4] shadow-card p-5 sm:p-6 lg:sticky lg:top-6 space-y-4"
        >
          <div>
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
              Module Details
            </span>
            <h2 id="lesson-purchase-heading" className="text-[24px] font-bold text-[#141928] mt-1 tabular-nums">
              {formatMoney(price, currency)}
            </h2>
          </div>

          <dl className="rounded-xl bg-[#F8FAFD] border border-[#E8ECF4] p-3.5 space-y-2.5 text-[13px]">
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
              <dt className="text-[#64748B]">Topic Area</dt>
              <dd className="font-semibold text-[#141928]">{preview.topic}</dd>
            </div>
          </dl>

          <div className="space-y-2.5">
            {isInCart ? (
              <>
                <button
                  type="button"
                  disabled
                  className="w-full h-11 px-4 rounded-xl bg-[#E7F8F1] border border-[#A7F3D0] text-[#059669] text-[14px] font-semibold flex items-center justify-center gap-2 cursor-default"
                >
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>Added to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveFromCart(lesson.id)}
                  className="w-full h-10 px-4 rounded-xl border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove from Cart</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onAddToCart(lesson)}
                className="w-full h-11 px-4 rounded-xl bg-gradient-to-r from-[#38BDF8] via-[#4F6AF5] to-[#7C3AED] hover:opacity-95 text-white text-[14px] font-semibold flex items-center justify-center gap-2 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            )}

            <button
              type="button"
              onClick={onBackToCart}
              className="w-full h-10 px-4 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[13px] font-semibold text-[#334155] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <span>Return to Cart & Checkout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </aside>
      </div>

      {/* More Lessons in the Same Grade */}
      {relatedLessons.length > 0 && (
        <section
          aria-labelledby="more-grade-lessons-heading"
          className="bg-white rounded-2xl border border-[#E8ECF4] shadow-card p-5 sm:p-6"
        >
          <h2
            id="more-grade-lessons-heading"
            className="text-[16px] font-bold text-[#141928] mb-3.5"
          >
            More lessons in {preview.gradeLabel}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {relatedLessons.map((item) => {
              const itemInCart = cartLessonIds.has(item.id);
              const itemPrice = getLessonPrice(item, currency);

              return (
                <a
                  key={item.id}
                  href={getLessonPreviewPath(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectLesson(item);
                  }}
                  className="rounded-xl border border-[#EAEEF6] bg-white p-3 flex flex-col justify-between hover:border-[#CBD7EE] hover:shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <div>
                    <LessonThumbnail
                      category={item.thumbnailCategory}
                      className="w-full h-[84px] rounded-lg border border-[#EEF2F8] mb-2.5"
                    />
                    <h3 className="text-[13.5px] font-semibold text-[#141928] leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-[#64748B] mt-1">
                      Grade {item.grade} • {formatChapterLabel(item)}
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-[#F1F5F9] flex items-center justify-between gap-2 text-[12.5px]">
                    <span className="font-bold text-[#141928] tabular-nums">
                      {formatMoney(itemPrice, currency)}
                    </span>
                    <span
                      className={`font-semibold ${
                        itemInCart ? 'text-[#059669]' : 'text-[#2563EB]'
                      }`}
                    >
                      {itemInCart ? 'In Cart ✓' : 'Preview →'}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
