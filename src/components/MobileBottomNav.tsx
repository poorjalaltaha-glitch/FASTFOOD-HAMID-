import {Home, UtensilsCrossed, LayoutGrid, ClipboardList, Phone} from 'lucide-react';
import {AppRoute, toPersianDigits} from '../data/menuData';

interface MobileBottomNavProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  orderCount: number;
  onOpenOrderList: () => void;
}

export function MobileBottomNav({
  activeRoute,
  onNavigate,
  orderCount,
  onOpenOrderList,
}: MobileBottomNavProps) {
  const isActive = (route: AppRoute) =>
    activeRoute === route || (activeRoute === 'detail' && route === 'menu');

  return (
    <nav
      aria-label="ناوبری پایین موبایل"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#303032] bg-[#0B0B0D]/95 backdrop-blur-md lg:hidden pb-safe"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
            isActive('home') ? 'text-[#FFC928]' : 'text-[#929092] hover:text-white'
          }`}
        >
          <Home className="h-5 w-5" aria-hidden="true" />
          <span className="text-[11px] font-medium whitespace-nowrap">خانه</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
            isActive('menu') ? 'text-[#FFC928]' : 'text-[#929092] hover:text-white'
          }`}
        >
          <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
          <span className="text-[11px] font-medium whitespace-nowrap">منو</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('categories')}
          className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
            isActive('categories') ? 'text-[#FFC928]' : 'text-[#929092] hover:text-white'
          }`}
        >
          <LayoutGrid className="h-5 w-5" aria-hidden="true" />
          <span className="text-[11px] font-medium whitespace-nowrap">دسته‌ها</span>
        </button>

        <button
          type="button"
          onClick={onOpenOrderList}
          className="relative flex h-full min-h-[44px] flex-col items-center justify-center gap-1 text-[#929092] transition-colors hover:text-white cursor-pointer"
        >
          <span className="relative">
            <ClipboardList className="h-5 w-5" aria-hidden="true" />
            {orderCount > 0 && (
              <span className="absolute -top-1.5 -left-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E52323] px-1 text-[10px] font-bold text-white tabular-nums">
                {toPersianDigits(orderCount)}
              </span>
            )}
          </span>
          <span className="text-[11px] font-medium whitespace-nowrap">لیست من</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
            isActive('contact') ? 'text-[#FFC928]' : 'text-[#929092] hover:text-white'
          }`}
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span className="text-[11px] font-medium whitespace-nowrap">تماس</span>
        </button>
      </div>
    </nav>
  );
}
