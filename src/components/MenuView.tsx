import {useMemo, useState} from 'react';
import {Search, Heart, X} from 'lucide-react';
import {
  CategoryId,
  FILTER_CATEGORIES,
  MENU_ITEMS,
  toPersianDigits,
} from '../data/menuData';
import {FoodCard} from './FoodCard';
import {ComboBanner} from './ComboBanner';
import {OrderMap} from './OrderListSheet';

interface MenuViewProps {
  activeCategory: CategoryId;
  onCategoryChange: (category: CategoryId) => void;
  onOpenDetail: (id: string) => void;
  orderMap: OrderMap;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export function MenuView({
  activeCategory,
  onCategoryChange,
  onOpenDetail,
  orderMap,
  favorites,
  onToggleFavorite,
  onUpdateQty,
}: MenuViewProps) {
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (onlyFavorites && !favorites.includes(item.id)) return false;
      if (activeCategory !== 'همه' && item.category !== activeCategory) return false;
      if (!normalized) return true;
      return (
        item.title.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized) ||
        item.ingredients.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized)
      );
    });
  }, [activeCategory, favorites, onlyFavorites, query]);

  return (
    <div className="flex flex-col gap-10 pb-12 animate-fade-slide-up">
      <section className="border-b border-[#303032] bg-[#121215] py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-col gap-4">
          <p className="text-xs font-semibold text-[#FFC928]">فهرست کامل غذاها</p>
          <h1 className="font-display text-3xl md:text-5xl text-white">
            منوی غذاهای فست‌فود حمید
          </h1>
          <p className="text-sm md:text-base text-[#C8C6C8] max-w-prose leading-relaxed">
            دسته‌بندی مورد علاقه خود را انتخاب کنید، غذاها را جست‌وجو نمایید و برای سفارش تلفنی سریع آماده شوید.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2 max-w-2xl">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#929092]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جست‌وجوی پیتزا، برگر، سوخاری، فلافل..."
                className="min-h-[46px] w-full rounded-xl border border-[#303032] bg-[#171719] pr-10 pl-10 text-sm text-white placeholder:text-[#929092] focus:border-[#FFC928] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="پاک کردن جست‌وجو"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full text-[#929092] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlyFavorites
                  ? 'border-[#E52323] bg-[#E52323]/15 text-white'
                  : 'border-[#303032] bg-[#171719] text-[#C8C6C8] hover:border-[#FFC928]'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${onlyFavorites ? 'fill-[#E52323] text-[#E52323]' : ''}`}
                aria-hidden="true"
              />
              <span>علاقه‌مندی‌ها</span>
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 md:px-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="فیلتر دسته‌بندی منو"
          >
            {FILTER_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-xs md:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#E52323] text-white'
                      : 'border border-[#303032] bg-[#171719] text-[#C8C6C8] hover:text-white hover:border-[#D9A441]/60'
                  }`}
                >
                  {cat === 'همه' ? 'همه غذاها' : cat}
                </button>
              );
            })}
          </div>
          <p className="text-sm font-semibold text-[#FFC928] whitespace-nowrap tabular-nums">
            نمایش {toPersianDigits(filteredItems.length)} غذا
          </p>
        </div>

        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#303032] bg-[#171719] py-14 px-4 text-center">
            <p className="text-base font-bold text-white">غذایی با این فیلتر پیدا نشد</p>
            <p className="text-sm text-[#929092]">
              فیلتر دسته‌بندی یا عبارت جست‌وجو را تغییر دهید تا کل منو نمایش داده شود.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setOnlyFavorites(false);
                onCategoryChange('همه');
              }}
              className="mt-2 min-h-[44px] rounded-xl bg-[#FFC928] px-5 py-2 text-sm font-bold text-[#0B0B0D] cursor-pointer"
            >
              نمایش همه غذاها
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {filteredItems.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                qty={orderMap[item.id] ?? 0}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={onToggleFavorite}
                onUpdateQty={onUpdateQty}
                onOpenDetail={onOpenDetail}
              />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <ComboBanner onAddCombo={() => onUpdateQty('chef-combo-2', 1)} />
      </section>
    </div>
  );
}
