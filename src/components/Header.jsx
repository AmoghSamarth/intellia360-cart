import React from 'react';
import { Bell, ChevronDown, Flame, Gem, Menu, Sparkles, Star } from 'lucide-react';
import { HEADER_STATS } from '../data/navigationData.js';

export function Header({ onOpenMobileNav }) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E6EAF2] px-4 lg:px-6 flex items-center justify-between gap-3">
      {/* Left: Mobile drawer button + Brand + Course badge */}
      <div className="flex items-center gap-3 sm:gap-5 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] text-[#334155] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Brand wordmark */}
        <a
          href="#top"
          className="flex flex-col leading-none select-none shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md px-1"
        >
          <span className="text-[19px] font-extrabold tracking-tight text-[#1E2438]">
            Intellia
          </span>
          <span className="text-[15px] font-extrabold tracking-tight bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent -mt-0.5 text-center">
            360
          </span>
        </a>

        {/* Course & Level context */}
        <div className="hidden sm:flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-full bg-[#F3E8FF] text-[#8B5CF6] flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1 text-[13px] font-semibold text-[#1E293B]">
              <span className="truncate">{HEADER_STATS.courseLabel}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#64748B] leading-tight">
              <Star className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B] shrink-0" />
              <span>{HEADER_STATS.levelLabel}</span>
              <span className="font-bold text-[#7C3AED] tracking-wide">LEVEL UP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Gamification pills + Notifications + Profile */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Streak */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFF7F5] border border-[#FCE7E2]">
          <span className="w-6 h-6 rounded-full bg-[#FEE2E2] text-[#EA580C] flex items-center justify-center">
            <Flame className="w-3.5 h-3.5 fill-[#F97316]" />
          </span>
          <div className="leading-tight">
            <div className="text-[12px] font-bold text-[#1E293B] tabular-nums">
              {HEADER_STATS.streak.value}
            </div>
            <div className="text-[10px] text-[#64748B]">{HEADER_STATS.streak.label}</div>
          </div>
        </div>

        {/* Gems */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F2F8FF] border border-[#DCEBFF]">
          <span className="w-6 h-6 rounded-full bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center">
            <Gem className="w-3.5 h-3.5" />
          </span>
          <div className="leading-tight">
            <div className="text-[12px] font-bold text-[#1E293B] tabular-nums">
              {HEADER_STATS.gems.value}
            </div>
            <div className="text-[10px] text-[#64748B]">{HEADER_STATS.gems.label}</div>
          </div>
        </div>

        {/* XP Points */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFBEB] border border-[#FEF3C7]">
          <span className="w-6 h-6 rounded-full bg-[#FEF08A] text-[#D97706] flex items-center justify-center">
            <Star className="w-3.5 h-3.5 fill-[#F59E0B]" />
          </span>
          <div className="leading-tight">
            <div className="text-[12px] font-bold text-[#1E293B] tabular-nums">
              {HEADER_STATS.xp.value}
            </div>
            <div className="text-[10px] text-[#64748B]">{HEADER_STATS.xp.label}</div>
          </div>
        </div>

        {/* Notification bell */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#64748B] hover:bg-[#F1F5F9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <Bell className="w-[18px] h-[18px]" />
          <span
            aria-hidden="true"
            className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-[#F97316]"
          />
        </button>

        {/* User Avatar */}
        <button
          type="button"
          aria-label="Student profile menu"
          className="flex items-center gap-1.5 pl-1 pr-1.5 py-1 rounded-full hover:bg-[#F1F5F9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#6366F1] text-white text-xs font-bold flex items-center justify-center shadow-sm">
            A
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />
        </button>
      </div>
    </header>
  );
}
