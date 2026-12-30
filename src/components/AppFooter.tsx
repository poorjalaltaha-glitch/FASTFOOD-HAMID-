import {Flame} from 'lucide-react';
import {AppRoute, CategoryId, RESTAURANT_INFO} from '../data/menuData';

interface AppFooterProps {
  onNavigate: (route: AppRoute, filterCategory?: CategoryId) => void;
}

export function AppFooter({onNavigate}: AppFooterProps) {
  return (
    <footer className="border-t border-[#303032] bg-[#121215] py-12 pb-24 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E52323] text-white">
              <Flame className="h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl text-white leading-none">
              {RESTAURANT_INFO.name}
            </span>
          </div>
          <p className="text-sm text-[#C8C6C8] leading-relaxed">
            {RESTAURANT_INFO.tagline}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold text-white">دسترسی سریع</h3>
          <nav className="flex flex-col items-start gap-2 text-sm text-[#C8C6C8]">
            {(
              [
                ['home', 'خانه'],
                ['menu', 'منوی غذا'],
                ['categories', 'دسته‌بندی‌ها'],
                ['about', 'درباره ما'],
                ['contact', 'تماس با ما'],
                ['faq', 'سؤالات متداول'],
              ] as [AppRoute, string][]
            ).map(([route, label]) => (
              <button
                key={route}
                type="button"
                onClick={() => onNavigate(route)}
                className="hover:text-[#FFC928] transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold text-white">دسته‌بندی غذاها</h3>
          <nav className="flex flex-col items-start gap-2 text-sm text-[#C8C6C8]">
            {(['پیتزا', 'برگر', 'سوخاری', 'ساندویچ', 'فلافل لبنانی'] as CategoryId[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onNavigate('menu', cat)}
                  className="hover:text-[#FFC928] transition-colors cursor-pointer"
                >
                  {cat}
                </button>
              ),
            )}
          </nav>
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <h3 className="font-bold text-white">تماس و ساعت کاری</h3>
          <p className="text-[#FFC928] font-semibold tabular-nums" dir="ltr">
            {RESTAURANT_INFO.phoneDisplay}
          </p>
          <p className="text-[#C8C6C8]">{RESTAURANT_INFO.address}</p>
          <p className="text-[#929092] tabular-nums">{RESTAURANT_INFO.hours}</p>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#303032]/70 px-4 md:px-8 pt-6 text-center">
        <p className="text-xs text-[#929092]">
          © {RESTAURANT_INFO.yearPersian} {RESTAURANT_INFO.name} — تمامی حقوق محفوظ است. قیمت‌ها و اطلاعات تماس نمونه هستند.
        </p>
        <p className="text-xs font-semibold text-[#FFC928]">سفارش مستقیم از طریق تماس تلفنی</p>
      </div>
    </footer>
  );
}
