import {useState} from 'react';
import {
  Phone,
  UtensilsCrossed,
  ArrowLeft,
  Pizza,
  Beef,
  Drumstick,
  Utensils,
  Sandwich,
  Flame,
  ShieldCheck,
  Sparkles,
  Headphones,
} from 'lucide-react';
import {
  AppRoute,
  BRAND_VALUES,
  CATEGORIES,
  CategoryId,
  DESIGN_IMAGES,
  FILTER_CATEGORIES,
  FoodCategory,
  MENU_ITEMS,
  RESTAURANT_INFO,
} from '../data/menuData';
import {SafeFoodImage} from './SafeFoodImage';
import {FoodCard} from './FoodCard';
import {ComboBanner} from './ComboBanner';
import {PWAInstallButton} from './PWAInstallButton';
import {OrderMap} from './OrderListSheet';

interface HomeViewProps {
  onNavigate: (route: AppRoute, filterCategory?: CategoryId) => void;
  onOpenDetail: (id: string) => void;
  orderMap: OrderMap;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export function renderCategoryIcon(iconName: FoodCategory['iconName'], className = 'h-4 w-4') {
  switch (iconName) {
    case 'pizza':
      return <Pizza className={className} aria-hidden="true" />;
    case 'burger':
      return <Beef className={className} aria-hidden="true" />;
    case 'fried':
      return <Drumstick className={className} aria-hidden="true" />;
    case 'appetizer':
      return <Utensils className={className} aria-hidden="true" />;
    case 'sandwich':
      return <Sandwich className={className} aria-hidden="true" />;
    case 'falafel':
      return <Flame className={className} aria-hidden="true" />;
  }
}

export function HomeView({
  onNavigate,
  onOpenDetail,
  orderMap,
  favorites,
  onToggleFavorite,
  onUpdateQty,
}: HomeViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('همه');

  const popularItems = MENU_ITEMS.filter((item) => {
    if (selectedCategory === 'همه') return item.popular;
    return item.category === selectedCategory;
  });

  const valueIcons = [ShieldCheck, Flame, Sparkles, Headphones];

  return (
    <div className="flex flex-col gap-12 md:gap-16 pb-10 animate-fade-slide-up">
      {/* Hero Section */}
      <section className="border-b border-[#303032] bg-[#121215]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center px-4 md:px-8 py-8 md:py-14 lg:py-16">
          <div className="lg:col-span-6 flex flex-col gap-5 order-2 lg:order-1">
            <p className="text-xs font-semibold text-[#FFC928]">
              سفارش تلفنی مستقیم · داغ و تازه · همه‌روزه ۱۱:۳۰ تا ۲۴:۰۰
            </p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight text-white text-balance">
              {RESTAURANT_INFO.tagline}
            </h1>
            <p className="text-sm md:text-base text-[#C8C6C8] leading-relaxed max-w-prose">
              با طعم‌های جذاب و غذاهای خوشمزه، تجربه‌ای متفاوت از فست‌فود داشته باش. برگرهای ذغالی، پیتزاهای کش‌دار، سوخاری ترد و فلافل لبنانی اصیل با ارسال سریع.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-5 sm:px-7 py-3 text-sm font-bold text-[#0B0B0D] transition-opacity hover:opacity-90 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>مشاهده منو</span>
              </button>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E52323] px-5 sm:px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#E52323]/30 transition-opacity hover:opacity-90 active:scale-[0.98] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>تماس برای سفارش</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-[#303032]/70 pt-5 mt-1">
              <div>
                <p className="text-lg md:text-xl font-extrabold text-[#FFC928] tabular-nums">+۲۵</p>
                <p className="text-xs text-[#C8C6C8]">آیتم متنوع منو</p>
              </div>
              <div>
                <p className="text-lg md:text-xl font-extrabold text-[#FFC928] tabular-nums">۱۰۰٪</p>
                <p className="text-xs text-[#C8C6C8]">مواد تازه روزانه</p>
              </div>
              <div>
                <p className="text-lg md:text-xl font-extrabold text-[#FFC928] tabular-nums">۳۰ دقیقه</p>
                <p className="text-xs text-[#C8C6C8]">آماده‌سازی نمونه</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-2xl border border-[#D9A441]/30 bg-[#171719] shadow-2xl shadow-[#E52323]/10">
              <SafeFoodImage
                src={DESIGN_IMAGES.heroFeast}
                alt="میز غذاهای فست‌فود حمید شامل برگر، پیتزا و سیب‌زمینی"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between gap-3 rounded-xl border border-[#303032] bg-[#0B0B0D]/85 p-3.5 backdrop-blur-md">
                <div>
                  <p className="text-sm font-bold text-white">پیشنهاد سرآشپز حمید</p>
                  <p className="text-xs text-[#FFC928]">سفارش مستقیم تلفنی بدون کارمزد</p>
                </div>
                <span className="text-xs font-semibold text-white whitespace-nowrap">
                  تضمین تازگی
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Install App Banner (suppressed when already installed) */}
      <section className="mx-auto w-full max-w-7xl px-4 md:px-8 -my-4">
        <PWAInstallButton variant="card" />
      </section>

      {/* Food Categories */}
      <section className="mx-auto w-full max-w-7xl px-4 md:px-8 flex flex-col gap-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              دسته‌بندی‌های خوشمزه
            </h2>
            <p className="mt-1 text-sm text-[#C8C6C8]">
              هر دسته‌بندی را انتخاب کن تا غذاهای محبوب همان بخش را ببینی.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('categories')}
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#FFC928] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>همه دسته‌ها</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                document.getElementById('popular-section')?.scrollIntoView({behavior: 'smooth'});
              }}
              className="group overflow-hidden rounded-2xl border border-[#303032] bg-[#171719] text-right transition-colors hover:border-[#FFC928] active:scale-[0.98] cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#222226]">
                <SafeFoodImage
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-2 p-3">
                <span className="truncate text-sm font-bold text-white">{cat.title}</span>
                <span className="text-[#FFC928] shrink-0">
                  {renderCategoryIcon(cat.iconName, 'h-4 w-4')}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Food Section */}
      <section
        id="popular-section"
        className="border-y border-[#303032] bg-[#121215] py-12 md:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                محبوب‌ترین غذاهای فست‌فود حمید
              </h2>
              <p className="mt-1 text-sm text-[#C8C6C8]">
                قیمت‌ها نمونه هستند؛ برای سفارش سریع غذا را به لیست اضافه کنید یا مستقیماً تماس بگیرید.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu', selectedCategory)}
              className="self-start lg:self-auto inline-flex items-center gap-1 text-sm font-semibold text-[#FFC928] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>مشاهده منوی کامل</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="فیلتر دسته‌بندی غذا"
          >
            {FILTER_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-xs md:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#E52323] text-white'
                      : 'border border-[#303032] bg-[#171719] text-[#C8C6C8] hover:text-white hover:border-[#D9A441]/60'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {popularItems.map((item) => (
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
        </div>
      </section>

      {/* Special Combo Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <ComboBanner onAddCombo={() => onUpdateQty('chef-combo-2', 1)} />
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto w-full max-w-7xl px-4 md:px-8 flex flex-col gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">چرا فست‌فود حمید؟</h2>
          <p className="mt-1 text-sm text-[#C8C6C8]">
            ارزش‌های کلیدی ما در آماده‌سازی و ارسال هر سفارش
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BRAND_VALUES.map((val, idx) => {
            const Icon = valueIcons[idx] ?? Flame;
            return (
              <article
                key={val.id}
                className="flex flex-col gap-3 rounded-2xl border border-[#303032] bg-[#171719] p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#222226] text-[#FFC928]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-white">{val.title}</h3>
                <p className="text-sm text-[#C8C6C8] leading-relaxed">{val.description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
