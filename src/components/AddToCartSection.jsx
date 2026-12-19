import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  ShoppingCart,
  X,
} from 'lucide-react';
import { GradeDropdown } from './GradeDropdown.jsx';
import { LessonThumbnail } from './LessonThumbnail.jsx';
import { TOPIC_FILTERS, formatChapterLabel } from '../data/catalogData.js';
import { getLessonPreviewPath } from '../data/lessonPreviews.js';
import { formatMoney, getLessonPrice } from '../utils/cartCalculations.js';

export function AddToCartSection({
  grades,
  selectedGrade,
  onSelectGrade,
  lessons,
  gradeLessons = [],
  searchQuery = '',
  onChangeSearch,
  selectedTopic = 'All Topics',
  onSelectTopic,
  currency,
  cartLessonIds,
  onAddToCart,
  onAddAll,
  onPreviewLesson,
  onClearFilters,
}) {
  const searchInputId = useId();
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(lessons.length > 4);

  const hasActiveFilter = searchQuery.trim().length > 0 || selectedTopic !== 'All Topics';

  // Dynamic Add All calculation strictly from the selected grade's full lesson list
  const showAddAll = selectedGrade !== 'all' && gradeLessons.length > 0;
  const totalInGrade = gradeLessons.length;
  const remainingInGrade = gradeLessons.filter((lesson) => !cartLessonIds.has(lesson.id));
  const remainingCount = remainingInGrade.length;
  const allGradeLessonsAdded = showAddAll && remainingCount === 0;

  let addAllLabel = '';
  if (showAddAll) {
    if (allGradeLessonsAdded) {
      addAllLabel = 'All lessons added';
    } else if (remainingCount === totalInGrade) {
      addAllLabel = `Add all ${totalInGrade} ${totalInGrade === 1 ? 'lesson' : 'lessons'}`;
    } else {
      addAllLabel = `Add remaining ${remainingCount} ${remainingCount === 1 ? 'lesson' : 'lessons'}`;
    }
  }

  const updateScrollButtons = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' });
    }
    const raf = requestAnimationFrame(updateScrollButtons);
    return () => cancelAnimationFrame(raf);
  }, [selectedGrade, searchQuery, selectedTopic, lessons.length, updateScrollButtons]);

  useEffect(() => {
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons]);

  const scrollByDirection = (direction) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(240, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handleTrackKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByDirection('right');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByDirection('left');
    }
  };

  return (
    <section
      aria-labelledby="add-to-cart-heading"
      className="bg-white rounded-2xl border border-[#E8ECF4] shadow-card p-5 sm:p-6"
    >
      <h2 id="add-to-cart-heading" className="sr-only">
        Lesson Catalogue
      </h2>

      {/* Section Header: Grade selector + count on left, Add All + carousel controls on right */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#F1F5F9]">
        <div className="flex flex-wrap items-center gap-3">
          <GradeDropdown
            grades={grades}
            selectedGrade={selectedGrade}
            onChange={onSelectGrade}
            includeAllOption
          />
          <span
            aria-live="polite"
            className="px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#475569] text-[12px] font-semibold tabular-nums"
          >
            {lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 ml-auto">
          {showAddAll && (
            <button
              type="button"
              disabled={allGradeLessonsAdded}
              onClick={() => onAddAll?.(gradeLessons)}
              aria-label={
                allGradeLessonsAdded
                  ? `All ${totalInGrade} Grade ${selectedGrade} lessons are already in your cart`
                  : `${addAllLabel} from Grade ${selectedGrade}`
              }
              className={`h-8 sm:h-9 px-3 rounded-lg text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                allGradeLessonsAdded
                  ? 'bg-[#E7F8F1] border border-[#A7F3D0] text-[#059669] cursor-default'
                  : 'bg-[#EEF3FF] hover:bg-[#E0EAFF] active:bg-[#D4E2FF] border border-[#DBEAFE] text-[#2563EB]'
              }`}
            >
              {allGradeLessonsAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{addAllLabel}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{addAllLabel}</span>
                </>
              )}
            </button>
          )}

          {lessons.length > 1 && (
            <div
              className="inline-flex items-center gap-1"
              role="group"
              aria-label="Scroll lesson list"
            >
              <button
                type="button"
                onClick={() => scrollByDirection('left')}
                disabled={!canScrollLeft}
                aria-label="Previous lessons"
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  canScrollLeft
                    ? 'bg-white border-[#CBD5E1] text-[#1E293B] hover:bg-[#F8FAFC] hover:border-[#94A3B8]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#CBD5E1] cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByDirection('right')}
                disabled={!canScrollRight}
                aria-label="Next lessons"
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  canScrollRight
                    ? 'bg-white border-[#CBD5E1] text-[#1E293B] hover:bg-[#F8FAFC] hover:border-[#94A3B8]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#CBD5E1] cursor-not-allowed'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Search & Topic Filter Toolbar */}
      <div className="space-y-3.5 mb-5">
        <div className="relative">
          <label htmlFor={searchInputId} className="sr-only">
            Search lessons, topics or chapters
          </label>
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            id={searchInputId}
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeSearch?.(e.target.value)}
            placeholder="Search lessons, topics or chapters..."
            className="w-full h-[42px] pl-10 pr-9 rounded-xl border border-[#D5DBE7] bg-[#F8FAFD] text-[13.5px] text-[#141928] placeholder:text-[#64748B] focus:bg-white focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => onChangeSearch?.('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-[#64748B] hover:text-[#141928] hover:bg-[#E2E8F0]/60 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Topic Filter Pills */}
        <div
          role="group"
          aria-label="Filter by topic"
          className="flex flex-wrap items-center gap-2"
        >
          {TOPIC_FILTERS.map((topic) => {
            const isActive = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectTopic?.(topic)}
                className={`h-8 px-3.5 rounded-full text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'bg-[#F4F6FB] text-[#475569] border border-[#E2E8F0] hover:bg-[#EAEEF6] hover:text-[#141928]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty States or Horizontal Scrollable Lesson Bar */}
      {lessons.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DCE2EE] bg-[#F8FAFD] px-5 py-8 text-center">
          <BookOpen className="w-8 h-8 text-[#94A3B8] mx-auto mb-2" />
          {selectedGrade === 9 && !hasActiveFilter ? (
            <>
              <p className="text-[14px] font-semibold text-[#334155]">
                No modules available for Grade 9
              </p>
              <p className="text-[12.5px] text-[#64748B] mt-1">
                No lessons have been supplied for Grade 9 yet. Select another grade or All Grades.
              </p>
            </>
          ) : (
            <>
              <p className="text-[14px] font-semibold text-[#334155]">
                No matching lessons found
              </p>
              <p className="text-[12.5px] text-[#64748B] mt-1">
                Try a different keyword, topic, or switch to All Grades.
              </p>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={onClearFilters}
                  className="mt-3 h-8 px-3.5 rounded-lg bg-white border border-[#CBD5E1] hover:bg-[#F1F5F9] text-[12.5px] font-semibold text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  Clear search & filters
                </button>
              )}
            </>
          )}
        </div>
      ) : (
        <div className="relative">
          {canScrollLeft && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white/95 to-transparent z-10 rounded-l-xl"
            />
          )}
          {canScrollRight && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white/95 to-transparent z-10 rounded-r-xl"
            />
          )}

          <div
            ref={scrollContainerRef}
            role="region"
            aria-label={
              selectedGrade === 'all' ? 'All grades lessons' : `Grade ${selectedGrade} lessons`
            }
            tabIndex={0}
            onScroll={updateScrollButtons}
            onKeyDown={handleTrackKeyDown}
            className="flex flex-nowrap gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory subtle-scrollbar pb-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl"
          >
            {lessons.map((lesson) => {
              const isInCart = cartLessonIds.has(lesson.id);
              const price = getLessonPrice(lesson, currency);

              return (
                <article
                  key={lesson.id}
                  onClick={() => onPreviewLesson?.(lesson)}
                  className="w-[242px] sm:w-[228px] xl:w-[calc((100%-48px)/4)] xl:min-w-[205px] shrink-0 snap-start rounded-xl border border-[#EAEEF6] bg-white p-3.5 flex flex-col justify-between cursor-pointer transition-all duration-150 hover:border-[#CBD7EE] hover:shadow-sm"
                >
                  <div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPreviewLesson?.(lesson);
                      }}
                      aria-label={`Preview ${lesson.title}`}
                      className="group block w-full mb-3 rounded-lg overflow-hidden border border-[#EEF2F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <LessonThumbnail
                        category={lesson.thumbnailCategory}
                        className="w-full h-[94px] transition-transform duration-150 group-hover:scale-[1.02]"
                      />
                    </button>

                    <h3 className="text-[13.5px] font-semibold text-[#141928] leading-snug line-clamp-2 min-h-[2.35rem]">
                      {lesson.title}
                    </h3>
                    <p className="text-[12px] text-[#64748B] mt-1.5 leading-snug line-clamp-2">
                      Grade {lesson.grade} • {formatChapterLabel(lesson)}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-[#F1F5F9]">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[14px] font-bold text-[#141928] tabular-nums">
                        {formatMoney(price, currency)}
                      </span>
                      <a
                        href={getLessonPreviewPath(lesson.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onPreviewLesson?.(lesson);
                        }}
                        className="text-[11.5px] font-semibold text-[#475569] hover:text-[#2563EB] rounded px-1 py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        Preview
                      </a>
                    </div>

                    <div onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        disabled={isInCart}
                        onClick={() => onAddToCart(lesson)}
                        aria-label={
                          isInCart
                            ? `${lesson.title} is added to cart`
                            : `Add ${lesson.title} to cart`
                        }
                        className={`w-full h-9 px-3 rounded-lg text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isInCart
                            ? 'bg-[#E7F8F1] border border-[#A7F3D0] text-[#059669] cursor-default'
                            : 'bg-[#EEF3FF] hover:bg-[#E0EAFF] active:bg-[#D4E2FF] text-[#2563EB]'
                        }`}
                      >
                        {isInCart ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            <span>Added to Cart</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
