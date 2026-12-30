import {Phone, ShieldCheck, Flame, Sparkles, Headphones} from 'lucide-react';
import {
  AppRoute,
  BRAND_VALUES,
  CATEGORIES,
  CategoryId,
  DESIGN_IMAGES,
  RESTAURANT_INFO,
} from '../data/menuData';
import {SafeFoodImage} from './SafeFoodImage';

interface AboutViewProps {
  onNavigate: (route: AppRoute, filterCategory?: CategoryId) => void;
}

export function AboutView({onNavigate}: AboutViewProps) {
  const icons = [ShieldCheck, Flame, Sparkles, Headphones];

  return (
    <div className="flex flex-col gap-12 pb-12 animate-fade-slide-up">
      {/* Hero */}
      <section className="border-b border-[#303032] bg-[#121215] py-8 md:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-8 items-center px-4 md:px-8">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <p className="text-xs font-semibold text-[#FFC928]">معرفی مجموعه</p>
            <h1 className="font-display text-3xl md:text-5xl text-white">
              درباره {RESTAURANT_INFO.name}
            </h1>
            <p className="text-sm md:text-base text-[#C8C6C8] leading-relaxed max-w-prose">
              {RESTAURANT_INFO.tagline} ما با هدف ارائه غذاهای تازه، داغ و خوش‌طعم در محیطی مدرن و صمیمی کنار شما هستیم.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#D9A441]/30 bg-[#171719]">
              <SafeFoodImage
                src={DESIGN_IMAGES.heroFeast}
                alt={RESTAURANT_INFO.name}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story & Variety */}
      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 lg:grid-cols-12 gap-6 px-4 md:px-8">
        <div className="lg:col-span-6 rounded-2xl border border-[#303032] bg-[#171719] p-6 md:p-8 flex flex-col gap-3">
          <h2 className="text-xl md:text-2xl font-extrabold text-white">
            داستان برند فست‌فود حمید
          </h2>
          <p className="text-sm md:text-base text-[#C8C6C8] leading-relaxed">
            داستان فست‌فود حمید بر پایه یک اصل ساده شکل گرفته است: احترام به ذائقه مشتری و استفاده از مواد اولیه باکیفیت. هر سفارش پس از تماس شما به‌صورت تازه آماده می‌شود تا طعم واقعی غذا حفظ گردد.
          </p>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#303032] bg-[#171719] p-6 md:p-8 flex flex-col gap-4">
          <h2 className="text-xl md:text-2xl font-extrabold text-white">تنوع منوی فست‌فود حمید</h2>
          <p className="text-sm text-[#C8C6C8]">منوی ما شش دسته‌بندی اصلی و محبوب را پوشش می‌دهد:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onNavigate('menu', cat.id)}
                className="min-h-[46px] rounded-xl border border-[#303032] bg-[#222226] px-3 py-2 text-sm font-bold text-white transition-colors hover:border-[#FFC928] cursor-pointer"
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-[#303032] bg-[#121215] py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-col gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">چرا فست‌فود حمید؟</h2>
            <p className="mt-1 text-sm text-[#C8C6C8]">
              ارزش‌های کلیدی ما در آماده‌سازی و ارسال هر سفارش
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRAND_VALUES.map((val, idx) => {
              const Icon = icons[idx] ?? Flame;
              return (
                <article
                  key={val.id}
                  className="flex flex-col gap-3 rounded-2xl border border-[#303032] bg-[#171719] p-5"
                >
                  <Icon className="h-6 w-6 text-[#FFC928]" aria-hidden="true" />
                  <h3 className="text-base font-bold text-white">{val.title}</h3>
                  <p className="text-sm text-[#C8C6C8] leading-relaxed">{val.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-4xl px-4 md:px-8 text-center">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#303032] bg-[#171719] p-7 md:p-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">
            آماده تجربه یک طعم متفاوت هستید؟
          </h2>
          <p className="text-sm md:text-base text-[#C8C6C8] max-w-prose">
            منوی غذاهای ما را ببینید یا برای سفارش تلفنی مستقیماً با ما تماس بگیرید.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E52323] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#E52323]/25 hover:opacity-90"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>تماس برای سفارش</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#FFC928] px-6 py-3 text-sm font-bold text-[#0B0B0D] hover:opacity-90 cursor-pointer"
            >
              مشاهده منو
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
