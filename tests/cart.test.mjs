import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import {
  DEFAULT_SELECTED_GRADE,
  GRADES,
  LESSONS_CATALOG,
  MEMBERSHIP_PLANS,
  SYLLABUS_BY_GRADE,
  TOPIC_FILTERS,
  filterLessons,
  formatChapterLabel,
  getLessonById,
  getLessonTopic,
  getLessonsForGrade,
} from '../src/data/catalogData.js';
import {
  COUNTRIES,
  CURRENCIES,
  PAYMENT_MODES,
  getCountryByCode,
  getCurrencyByCode,
  getLessonBasePriceINR,
} from '../src/data/pricingConfig.js';
import {
  calculateOrderSummary,
  convertFromINR,
  formatMoney,
  getLessonPrice,
} from '../src/utils/cartCalculations.js';
import {
  getLessonPreviewContent,
  getLessonPreviewPath,
  parseLessonIdFromPath,
} from '../src/data/lessonPreviews.js';

const EXPECTED_COUNTS = {
  1: 7,
  2: 11,
  3: 9,
  4: 10,
  5: 12,
  6: 9,
  7: 12,
  8: 12,
  9: 0,
  10: 1,
};

test('dropdown grades contain Grades 1-10 with Grade 9 empty and Grade 8 default', () => {
  assert.deepEqual(GRADES, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual(SYLLABUS_BY_GRADE[9], { grade: 'Grade 9', chapters: [] });
  assert.equal(DEFAULT_SELECTED_GRADE, 8);
});

test('syllabus catalogue contains exactly 83 unique lessons matching exact grade counts', () => {
  assert.equal(LESSONS_CATALOG.length, 83);

  const uniqueIds = new Set(LESSONS_CATALOG.map((lesson) => lesson.id));
  assert.equal(uniqueIds.size, 83);

  for (const [gradeStr, expectedCount] of Object.entries(EXPECTED_COUNTS)) {
    const grade = Number(gradeStr);
    const lessons = getLessonsForGrade(grade);
    assert.equal(lessons.length, expectedCount);
  }
});

test('every module base price is strictly between ₹50 and ₹150 INR', () => {
  for (const lesson of LESSONS_CATALOG) {
    const price = getLessonBasePriceINR(lesson);
    assert.ok(price >= 50 && price <= 150);
  }
});

test('filterLessons supports search by title, chapter, grade, topic, and combined filters', () => {
  // All Grades + empty search returns all 83 lessons
  assert.equal(filterLessons({ grade: 'all', topic: 'All Topics', query: '' }).length, 83);

  // Case-insensitive search: Grade 8 + Angles
  const g8Angles = filterLessons({ grade: 8, query: 'angles' });
  assert.deepEqual(
    g8Angles.map((l) => l.title),
    ['Angles']
  );

  // All Grades + Fractions search
  const fractionsResults = filterLessons({ grade: 'all', query: 'fractions' });
  assert.ok(fractionsResults.length >= 5);
  assert.ok(fractionsResults.every((l) => l.title.toLowerCase().includes('fraction')));

  // Chapter 3 across All Grades
  const ch3Results = filterLessons({ grade: 'all', query: 'Chapter 3' });
  assert.equal(ch3Results.length, 8); // Grades 1-8 each have a Chapter 3
  assert.ok(ch3Results.every((l) => l.chapterNumber === 3));

  // Grade 5 keyword search across All Grades
  const grade5Results = filterLessons({ grade: 'all', query: 'Grade 5' });
  assert.equal(grade5Results.length, 12);
  assert.ok(grade5Results.every((l) => l.grade === 5));

  // Topic pill filtering
  for (const topic of TOPIC_FILTERS.filter((t) => t !== 'All Topics')) {
    const topicLessons = filterLessons({ grade: 'all', topic });
    assert.ok(topicLessons.length > 0, `Expected lessons for topic ${topic}`);
    assert.ok(topicLessons.every((l) => getLessonTopic(l) === topic));
  }

  // No-results state
  assert.equal(filterLessons({ grade: 8, query: 'nonexistent-xyz' }).length, 0);
});

test('calculateOrderSummary computes INR totals, bundle discount, tax, memberships, and conversions', () => {
  const india = getCountryByCode('IN');
  const inr = getCurrencyByCode('INR');
  const us = getCountryByCode('US');
  const usd = getCurrencyByCode('USD');

  const selection = [
    getLessonById('g8-ch1-algebraic-terms'),
    getLessonById('g8-ch2-solving-linear-equations'),
    getLessonById('g8-ch4-direct-proportion'),
  ];

  const inrSummary = calculateOrderSummary(selection, { country: india, currency: inr });
  assert.equal(inrSummary.itemCount, 3);
  assert.equal(inrSummary.subtotal, 365);
  assert.equal(inrSummary.discount, 36.5);
  assert.equal(inrSummary.taxAmount, 59.13);
  assert.equal(inrSummary.total, 387.63);

  const plusPlan = MEMBERSHIP_PLANS.find((p) => p.id === 'plus');
  const combined = calculateOrderSummary(selection, {
    country: india,
    currency: inr,
    cartMemberships: [plusPlan],
    billingCycle: 'year',
  });
  assert.equal(combined.itemCount, 4);
  assert.equal(combined.membershipsSubtotal, 300);
  assert.equal(combined.total, 741.63);

  for (const country of COUNTRIES) {
    const currency = getCurrencyByCode(country.defaultCurrency);
    const summary = calculateOrderSummary(selection, { country, currency });
    const cardSum =
      Math.round(
        selection.reduce((acc, lesson) => acc + getLessonPrice(lesson, currency), 0) * 100
      ) / 100;
    assert.equal(summary.subtotal, cardSum);
  }

  assert.equal(convertFromINR(115, usd), getLessonPrice(selection[0], usd));
});

test('every one of the 83 syllabus lessons generates unique, grounded preview content', () => {
  const overviews = new Set();

  for (const lesson of LESSONS_CATALOG) {
    const preview = getLessonPreviewContent(lesson);
    assert.ok(preview);
    assert.equal(preview.title, lesson.title);
    assert.equal(preview.gradeLabel, `Grade ${lesson.grade}`);
    assert.ok(preview.overview.length > 20);
    assert.ok(Array.isArray(preview.covers) && preview.covers.length >= 2);
    assert.ok(preview.exampleExpression.length > 0);
    assert.ok(preview.exampleExplanation.length > 15);
    assert.equal(preview.isIllustrativeExample, true);
    overviews.add(preview.overview);
  }

  // Every lesson produces its own distinct overview
  assert.equal(overviews.size, 83);

  assert.equal(
    getLessonPreviewContent(getLessonById('g8-ch1-algebraic-terms')).exampleExpression,
    '3x + 2y'
  );
  assert.equal(
    getLessonPreviewContent(getLessonById('g8-ch2-solving-linear-equations')).exampleExpression,
    '2x + y = 10'
  );
  assert.equal(
    getLessonPreviewContent(getLessonById('g8-ch3-representing-solutions-on-number-lines'))
      .exampleExpression,
    '-1 ≤ x < 1'
  );

  // URL route helpers round-trip cleanly
  const samplePath = getLessonPreviewPath('g8-ch1-algebraic-terms');
  assert.equal(samplePath, '/lesson/g8-ch1-algebraic-terms');
  assert.equal(parseLessonIdFromPath(samplePath), 'g8-ch1-algebraic-terms');
  assert.equal(parseLessonIdFromPath('/'), null);
});

test('UI components SSR render cleanly across Add All labels, Search, Preview modal, Cart, Membership, and Checkout', async () => {
  const vite = await createServer({
    root: process.cwd(),
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  const normalizeSsr = (html) =>
    html
      .replace(/<!-- -->/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&#x27;/g, "'");

  try {
    const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
    const { AddToCartSection } = await vite.ssrLoadModule('/src/components/AddToCartSection.jsx');
    const { InYourCartSection } = await vite.ssrLoadModule('/src/components/InYourCartSection.jsx');
    const { MembershipSection } = await vite.ssrLoadModule('/src/components/MembershipSection.jsx');
    const { LessonPreviewPage } = await vite.ssrLoadModule('/src/components/LessonPreviewPage.jsx');
    const { OrderSummary } = await vite.ssrLoadModule('/src/components/OrderSummary.jsx');
    const { CheckoutModal } = await vite.ssrLoadModule('/src/components/CheckoutModal.jsx');

    const inr = getCurrencyByCode('INR');
    const india = getCountryByCode('IN');
    const grade8Lessons = getLessonsForGrade(8);

    // Default App render (without Header or Sidebar)
    const appHtml = normalizeSsr(renderToString(React.createElement(App)));
    assert.doesNotMatch(appHtml, /YOUR SPACE/);
    assert.doesNotMatch(appHtml, /Day Streak/);
    assert.doesNotMatch(appHtml, /Open navigation menu/);
    assert.match(appHtml, /In your cart/);
    assert.match(appHtml, /Your cart is empty/);
    assert.doesNotMatch(appHtml, /Add to your cart/);
    assert.match(appHtml, /Lesson Catalogue/);
    assert.match(appHtml, /12 lessons/);
    assert.match(appHtml, /Search lessons, topics or chapters\.\.\./);
    assert.match(appHtml, /All Topics/);
    assert.match(appHtml, /Add all 12 lessons/);
    assert.match(appHtml, /Looking for unlimited learning\?/);

    // Dynamic Add All labels: 0 -> 1 -> 5 -> 12 selected
    const renderAddAll = (selectedCount) =>
      normalizeSsr(
        renderToString(
          React.createElement(AddToCartSection, {
            grades: GRADES,
            selectedGrade: 8,
            onSelectGrade: () => {},
            lessons: grade8Lessons,
            gradeLessons: grade8Lessons,
            searchQuery: '',
            onChangeSearch: () => {},
            selectedTopic: 'All Topics',
            onSelectTopic: () => {},
            currency: inr,
            cartLessonIds: new Set(grade8Lessons.slice(0, selectedCount).map((l) => l.id)),
            onAddToCart: () => {},
            onAddAll: () => {},
            onPreviewLesson: () => {},
            onClearFilters: () => {},
          })
        )
      );

    assert.match(renderAddAll(0), /Add all 12 lessons/);
    assert.match(renderAddAll(0), /overflow-x-auto/);
    assert.match(renderAddAll(0), /aria-label="Previous lessons"/);
    assert.match(renderAddAll(0), /aria-label="Next lessons"/);
    assert.match(renderAddAll(1), /Add remaining 11 lessons/);
    assert.match(renderAddAll(5), /Add remaining 7 lessons/);
    assert.match(renderAddAll(12), /All lessons added/);

    // No-results search state
    const noResultsHtml = normalizeSsr(
      renderToString(
        React.createElement(AddToCartSection, {
          grades: GRADES,
          selectedGrade: 8,
          onSelectGrade: () => {},
          lessons: [],
          gradeLessons: grade8Lessons,
          searchQuery: 'xyz',
          onChangeSearch: () => {},
          selectedTopic: 'All Topics',
          onSelectTopic: () => {},
          currency: inr,
          cartLessonIds: new Set(),
          onAddToCart: () => {},
          onAddAll: () => {},
          onPreviewLesson: () => {},
          onClearFilters: () => {},
        })
      )
    );
    assert.match(noResultsHtml, /No matching lessons found/);
    assert.match(noResultsHtml, /Clear search & filters/);

    // Lesson Preview Page (unselected, selected, and unknown-lesson states)
    const previewHtml = normalizeSsr(
      renderToString(
        React.createElement(LessonPreviewPage, {
          lesson: grade8Lessons[0],
          currency: inr,
          cartCount: 0,
          isInCart: false,
          cartLessonIds: new Set(),
          onAddToCart: () => {},
          onRemoveFromCart: () => {},
          onBackToCart: () => {},
          onSelectLesson: () => {},
        })
      )
    );
    assert.doesNotMatch(previewHtml, /role="dialog"/);
    assert.match(previewHtml, /Back to Cart/);
    assert.match(previewHtml, /Algebraic terms/);
    assert.match(previewHtml, /3x \+ 2y/);
    assert.match(previewHtml, /Illustrative Preview/);
    assert.match(previewHtml, /Lesson overview/);
    assert.match(previewHtml, /What this topic covers/);
    assert.match(previewHtml, /More lessons in Grade 8/);
    assert.match(previewHtml, /Add to Cart/);

    const selectedPreviewHtml = normalizeSsr(
      renderToString(
        React.createElement(LessonPreviewPage, {
          lesson: getLessonById('g3-ch5-meaning-of-fractions'),
          currency: inr,
          cartCount: 1,
          isInCart: true,
          cartLessonIds: new Set(['g3-ch5-meaning-of-fractions']),
          onAddToCart: () => {},
          onRemoveFromCart: () => {},
          onBackToCart: () => {},
          onSelectLesson: () => {},
        })
      )
    );
    assert.match(selectedPreviewHtml, /Meaning of fractions/);
    assert.match(selectedPreviewHtml, /Grade 3/);
    assert.match(selectedPreviewHtml, /Added to Cart/);
    assert.match(selectedPreviewHtml, /Remove from Cart/);

    const notFoundHtml = normalizeSsr(
      renderToString(
        React.createElement(LessonPreviewPage, {
          lesson: null,
          currency: inr,
          cartCount: 0,
          isInCart: false,
          cartLessonIds: new Set(),
          onAddToCart: () => {},
          onRemoveFromCart: () => {},
          onBackToCart: () => {},
          onSelectLesson: () => {},
        })
      )
    );
    assert.match(notFoundHtml, /Lesson not found/);
    assert.match(notFoundHtml, /Back to Cart/);

    // Compact InYourCartSection with >3 items uses scrollable container
    const cartHtml = normalizeSsr(
      renderToString(
        React.createElement(InYourCartSection, {
          items: grade8Lessons.slice(0, 4),
          memberships: [MEMBERSHIP_PLANS[0]],
          billingCycle: 'year',
          currency: inr,
          onRemoveItem: () => {},
          onRemoveMembership: () => {},
          onRemoveAll: () => {},
        })
      )
    );
    assert.match(cartHtml, /max-h-\[228px\]/);
    assert.match(cartHtml, /5 items/);
    assert.match(cartHtml, /Intellia360 Plus Membership/);

    // MembershipSection single selection
    const membershipHtml = normalizeSsr(
      renderToString(
        React.createElement(MembershipSection, {
          plans: MEMBERSHIP_PLANS,
          billingCycle: 'year',
          currency: inr,
          onChangeBillingCycle: () => {},
          selectedPlanIds: ['plus'],
          onTogglePlan: () => {},
        })
      )
    );
    assert.match(membershipHtml, /In Cart/);
    assert.match(membershipHtml, /Switch/);

    // OrderSummary + CheckoutModal
    const summary = calculateOrderSummary([grade8Lessons[0]], {
      country: india,
      currency: inr,
    });
    const summaryHtml = normalizeSsr(
      renderToString(
        React.createElement(OrderSummary, {
          summary,
          selectedCountry: india,
          selectedCurrency: inr,
          onOpenCheckout: () => {},
        })
      )
    );
    assert.match(summaryHtml, /Order Summary/);
    assert.match(summaryHtml, /₹115\.00/);

    const checkoutHtml = normalizeSsr(
      renderToString(
        React.createElement(CheckoutModal, {
          isOpen: true,
          onClose: () => {},
          summary,
          countries: COUNTRIES,
          selectedCountry: india,
          onChangeCountry: () => {},
          currencies: CURRENCIES,
          selectedCurrency: inr,
          onChangeCurrency: () => {},
          paymentModes: PAYMENT_MODES,
          selectedPaymentMode: 'upi',
          onChangePaymentMode: () => {},
        })
      )
    );
    assert.match(checkoutHtml, /Checkout Options/);
    assert.match(checkoutHtml, /UPI \/ Instant/);
  } finally {
    await vite.close();
  }
});
