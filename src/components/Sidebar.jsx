import React from 'react';
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Box,
  CheckCircle2,
  ClipboardList,
  Folder,
  Gamepad2,
  HeartHandshake,
  Menu,
  Route,
  ShieldCheck,
  ShoppingCart,
  X,
} from 'lucide-react';
import { SIDEBAR_NAV_ITEMS } from '../data/navigationData.js';

const ICON_MAP = {
  book: BookOpen,
  route: Route,
  folder: Folder,
  clipboard: ClipboardList,
  'check-circle': CheckCircle2,
  award: Award,
  'bar-chart': BarChart3,
  gamepad: Gamepad2,
  bell: Bell,
  'heart-handshake': HeartHandshake,
  'shopping-cart': ShoppingCart,
};

function SidebarContent({ cartCount, onCloseMobile }) {
  return (
    <div className="flex flex-col h-full bg-white border-r border-[#E6EAF2] w-[220px]">
      {/* Top sidebar control bar */}
      <div className="px-4 pt-4 pb-3 flex items-center justify-between">
        <div className="w-8 h-8 rounded-lg bg-[#E7F8F1] text-[#10B981] flex items-center justify-center">
          <Box className="w-4 h-4" />
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={onCloseMobile ? 'Close navigation menu' : 'Toggle sidebar'}
          className="w-8 h-8 rounded-lg border border-[#E2E8F0] text-[#334155] flex items-center justify-center hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          {onCloseMobile ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation list */}
      <nav aria-label="Workspace navigation" className="flex-1 overflow-y-auto px-3 pb-4">
        <div className="px-2.5 pt-2 pb-2 text-[10px] font-bold tracking-wider uppercase text-[#8E95A9]">
          YOUR SPACE
        </div>
        <ul className="space-y-0.5">
          {SIDEBAR_NAV_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon] || BookOpen;
            const isCart = item.id === 'cart';

            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onCloseMobile) onCloseMobile();
                  }}
                  aria-current={isCart ? 'page' : undefined}
                  className={`relative flex items-center justify-between px-3 py-2 rounded-xl text-[13.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isCart
                      ? 'bg-[#E7F8F1] text-[#059669] font-semibold'
                      : 'text-[#334155] font-medium hover:bg-[#F4F6FB] hover:text-[#141928]'
                  }`}
                >
                  {isCart && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#10B981]"
                    />
                  )}
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-[16px] h-[16px] shrink-0 ${
                        isCart ? 'text-[#10B981]' : 'text-[#64748B]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>

                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#EF4444] text-[10px] font-bold leading-none">
                      {item.badge}
                    </span>
                  )}

                  {isCart && (
                    <span
                      aria-label={`${cartCount} items in cart`}
                      className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#FEE2E2] text-[#EF4444] text-[11px] font-bold flex items-center justify-center tabular-nums"
                    >
                      {cartCount}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Current Grade status pill */}
      <div className="p-3 border-t border-[#F1F5F9]">
        <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#E7F8F1] to-[#F0FDF9] border border-[#D1FAE5]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-[#2DD4BF] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div className="leading-tight min-w-0">
              <div className="text-[12.5px] font-bold text-[#141928]">Grade 8</div>
              <div className="text-[10.5px] text-[#64748B]">Current Grade</div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[10.5px] font-semibold whitespace-nowrap">
            17 done
          </span>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ cartCount, mobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block shrink-0">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">
          <SidebarContent cartCount={cartCount} />
        </div>
      </aside>

      {/* Mobile / Tablet slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#141928]/35 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full shadow-xl">
            <SidebarContent cartCount={cartCount} onCloseMobile={onCloseMobile} />
          </div>
        </div>
      )}
    </>
  );
}
