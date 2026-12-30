import {useState} from 'react';
import {Flame, Phone, Menu, X, ChevronLeft, ClipboardList} from 'lucide-react';
import {AppRoute, RESTAURANT_INFO, toPersianDigits} from '../data/menuData';
import {PWAInstallButton} from './PWAInstallButton';

interface AppHeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  orderCount: number;
  onOpenOrderList: () => void;
}

const NAV_ITEMS: {route: AppRoute; label: string}[] = [
  {route: 'home', label: 'خانه'},
  {route: 'menu', label: 'منوی غذا'},
  {route: 'categories', label: 'دسته‌بندی‌ها'},
  {route: 'about', label: 'درباره ما'},
  {route: 'contact', label: 'تماس با ما'},
];

export function AppHeader({
  activeRoute,
  onNavigate,
  orderCount,
  onOpenOrderList,
}: AppHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (route: AppRoute) => {
    onNavigate(route);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#303032] bg-[#0B0B0D]/90 backdrop-blur-md pt-safe">
        <div className="mx-auto flex h-16 lg:h-[72px] max-w-7xl items-center justify-between gap-4 lg:gap-8 px-4 md:px-8">
          {/* Brand Zone (single compact line) */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] rounded-lg"
          >
            <span className="flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-lg bg-[#E52323] text-white shadow-lg shadow-[#E52323]/25">
              <Flame className="h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl leading-none text-white">
              {RESTAURANT_INFO.name}
            </span>
          </button>

          {/* Desktop Navigation Zone (5 concise single-line links) */}
          <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeRoute === item.route ||
                (activeRoute === 'detail' && item.route === 'menu');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`relative py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#FFC928]'
                      : 'text-[#C8C6C8] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 right-0 left-0 h-0.5 rounded-full bg-[#FFC928]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Zone */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:block">
              <PWAInstallButton variant="header" />
            </div>

            <button
              type="button"
              onClick={onOpenOrderList}
              aria-label="لیست یادداشت سفارش"
              className="hidden lg:inline-flex relative min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#303032] bg-[#171719] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FFC928] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ClipboardList className="h-4 w-4 text-[#FFC928]" aria-hidden="true" />
              <span>لیست سفارش</span>
              {orderCount > 0 && (
                <span className="text-[#FFC928] tabular-nums">({toPersianDigits(orderCount)})</span>
              )}
            </button>

            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#E52323] px-3.5 lg:px-4 py-2 text-xs lg:text-sm font-semibold text-white shadow-md shadow-[#E52323]/25 transition-all hover:opacity-90 active:scale-95 whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">تماس</span>
              <span className="hidden sm:inline">سفارش تلفنی</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="باز کردن منو"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#303032] bg-[#171719] text-white active:scale-95 cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="منوی اپلیکیشن"
        >
          <aside
            className="absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col justify-between border-l border-[#303032] bg-[#121215] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[#303032] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E52323] text-white">
                    <Flame className="h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                  <span className="font-display text-2xl text-white leading-none">
                    {RESTAURANT_INFO.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="بستن منو"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#222226] text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5">
                {[...NAV_ITEMS, {route: 'faq' as AppRoute, label: 'سؤالات متداول'}].map((item) => {
                  const active = activeRoute === item.route;
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => handleNav(item.route)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#222226] text-[#FFC928]'
                          : 'text-[#C8C6C8] hover:bg-[#171719] hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronLeft className="h-4 w-4 opacity-70" aria-hidden="true" />
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#303032] pt-4">
              <PWAInstallButton variant="drawer" />
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#E52323] px-4 py-3 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>تماس: {RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <p className="text-center text-xs text-[#929092]">{RESTAURANT_INFO.hours}</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
