import React, { useEffect, useState } from 'react';
import {
  DEFAULT_SELECTED_GRADE,
  GRADES,
  MEMBERSHIP_PLANS,
  filterLessons,
  getLessonById,
  getLessonsForGrade,
} from './data/catalogData.js';
import {
  COUNTRIES,
  CURRENCIES,
  DEFAULT_COUNTRY_CODE,
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PAYMENT_MODE,
  PAYMENT_MODES,
  getCountryByCode,
  getCurrencyByCode,
} from './data/pricingConfig.js';
import {
  getLessonPreviewPath,
  parseLessonIdFromPath,
} from './data/lessonPreviews.js';
import { calculateOrderSummary } from './utils/cartCalculations.js';
import { InYourCartSection } from './components/InYourCartSection.jsx';
import { AddToCartSection } from './components/AddToCartSection.jsx';
import { OrderSummary } from './components/OrderSummary.jsx';
import { MembershipSection } from './components/MembershipSection.jsx';
import { CheckoutModal } from './components/CheckoutModal.jsx';
import { LessonPreviewPage } from './components/LessonPreviewPage.jsx';

const STORAGE_KEY = 'intellia360_cart_state_v1';

function loadPersistedState() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [persisted] = useState(() => loadPersistedState());
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [previewLessonId, setPreviewLessonId] = useState(() =>
    typeof window !== 'undefined'
      ? parseLessonIdFromPath(window.location.pathname)
      : null
  );
  const [selectedGrade, setSelectedGrade] = useState(DEFAULT_SELECTED_GRADE);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [cartIds, setCartIds] = useState(() =>
    Array.isArray(persisted?.cartIds)
      ? persisted.cartIds.filter((id) => Boolean(getLessonById(id)))
      : []
  );
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY_CODE);
  const [currencyCode, setCurrencyCode] = useState(DEFAULT_CURRENCY_CODE);
  const [paymentMode, setPaymentMode] = useState(DEFAULT_PAYMENT_MODE);
  const [billingCycle, setBillingCycle] = useState(
    persisted?.billingCycle === 'month' ? 'month' : 'year'
  );
  const [selectedPlanIds, setSelectedPlanIds] = useState(() =>
    Array.isArray(persisted?.selectedPlanIds)
      ? persisted.selectedPlanIds
          .filter((id) => MEMBERSHIP_PLANS.some((p) => p.id === id))
          .slice(0, 1)
      : []
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ cartIds, selectedPlanIds, billingCycle })
      );
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [cartIds, selectedPlanIds, billingCycle]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handlePopState = () => {
      setPreviewLessonId(parseLessonIdFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToLessonPreview = (lesson) => {
    if (!lesson) return;
    const targetPath = getLessonPreviewPath(lesson.id);
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({ lessonId: lesson.id }, '', targetPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setPreviewLessonId(lesson.id);
  };

  const navigateBackToCart = () => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setPreviewLessonId(null);
  };

  const gradeLessons =
    selectedGrade === 'all' ? [] : getLessonsForGrade(selectedGrade);

  const visibleLessons = filterLessons({
    grade: selectedGrade,
    topic: selectedTopic,
    query: searchQuery,
  });

  const cartLessons = cartIds.map(getLessonById).filter(Boolean);
  const cartLessonIds = new Set(cartIds);
  const cartMemberships = selectedPlanIds
    .map((id) => MEMBERSHIP_PLANS.find((plan) => plan.id === id))
    .filter(Boolean);
  const selectedCountry = getCountryByCode(countryCode);
  const selectedCurrency = getCurrencyByCode(currencyCode);
  const orderSummary = calculateOrderSummary(cartLessons, {
    country: selectedCountry,
    currency: selectedCurrency,
    cartMemberships,
    billingCycle,
  });

  const previewLesson = previewLessonId ? getLessonById(previewLessonId) : null;

  const handleChangeCountry = (nextCountryCode) => {
    setCountryCode(nextCountryCode);
    const nextCountry = getCountryByCode(nextCountryCode);
    if (nextCountry?.defaultCurrency) {
      setCurrencyCode(nextCountry.defaultCurrency);
    }
  };

  const handleRemoveItem = (lessonId) => {
    setCartIds((prev) => prev.filter((id) => id !== lessonId));
  };

  const handleRemoveMembership = (planId) => {
    setSelectedPlanIds((prev) => prev.filter((id) => id !== planId));
  };

  const handleRemoveAll = () => {
    setCartIds([]);
    setSelectedPlanIds([]);
  };

  const handleAddToCart = (lesson) => {
    setCartIds((prev) => (prev.includes(lesson.id) ? prev : [...prev, lesson.id]));
  };

  const handleAddAllForGrade = (lessonsToAdd) => {
    if (!lessonsToAdd || lessonsToAdd.length === 0) return;
    setCartIds((prev) => {
      const existing = new Set(prev);
      const added = lessonsToAdd
        .map((lesson) => lesson.id)
        .filter((id) => !existing.has(id));
      return added.length > 0 ? [...prev, ...added] : prev;
    });
  };

  const handleTogglePlan = (planId) => {
    setSelectedPlanIds((prev) => (prev.includes(planId) ? [] : [planId]));
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedTopic('All Topics');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F4F6FB] text-[#141928]">
      <main className="flex-1 min-w-0 p-4 sm:p-5 lg:p-6">
        {previewLessonId !== null ? (
          <LessonPreviewPage
            lesson={previewLesson}
            currency={selectedCurrency}
            cartCount={orderSummary.itemCount}
            isInCart={previewLesson ? cartLessonIds.has(previewLesson.id) : false}
            cartLessonIds={cartLessonIds}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveItem}
            onBackToCart={navigateBackToCart}
            onSelectLesson={navigateToLessonPreview}
          />
        ) : (
          <div className="max-w-[1320px] mx-auto space-y-5">
            {/* Top 2-column grid: Cart + Catalogue on left, Order Summary on right */}
            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_310px] gap-5 items-start">
              <div className="space-y-4 min-w-0">
                <InYourCartSection
                  items={cartLessons}
                  memberships={cartMemberships}
                  billingCycle={billingCycle}
                  currency={selectedCurrency}
                  onRemoveItem={handleRemoveItem}
                  onRemoveMembership={handleRemoveMembership}
                  onRemoveAll={handleRemoveAll}
                />

                <AddToCartSection
                  grades={GRADES}
                  selectedGrade={selectedGrade}
                  onSelectGrade={setSelectedGrade}
                  lessons={visibleLessons}
                  gradeLessons={gradeLessons}
                  searchQuery={searchQuery}
                  onChangeSearch={setSearchQuery}
                  selectedTopic={selectedTopic}
                  onSelectTopic={setSelectedTopic}
                  currency={selectedCurrency}
                  cartLessonIds={cartLessonIds}
                  onAddToCart={handleAddToCart}
                  onAddAll={handleAddAllForGrade}
                  onPreviewLesson={navigateToLessonPreview}
                  onClearFilters={handleClearFilters}
                />
              </div>

              <OrderSummary
                summary={orderSummary}
                selectedCountry={selectedCountry}
                selectedCurrency={selectedCurrency}
                onOpenCheckout={() => setCheckoutOpen(true)}
              />
            </div>

            {/* Bottom full-width Membership section */}
            <MembershipSection
              plans={MEMBERSHIP_PLANS}
              billingCycle={billingCycle}
              currency={selectedCurrency}
              onChangeBillingCycle={setBillingCycle}
              selectedPlanIds={selectedPlanIds}
              onTogglePlan={handleTogglePlan}
            />
          </div>
        )}
      </main>

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        summary={orderSummary}
        countries={COUNTRIES}
        selectedCountry={selectedCountry}
        onChangeCountry={handleChangeCountry}
        currencies={CURRENCIES}
        selectedCurrency={selectedCurrency}
        onChangeCurrency={setCurrencyCode}
        paymentModes={PAYMENT_MODES}
        selectedPaymentMode={paymentMode}
        onChangePaymentMode={setPaymentMode}
      />
    </div>
  );
}
