import {ArrowLeft} from 'lucide-react';
import {CATEGORIES, CategoryId, MENU_ITEMS, toPersianDigits} from '../data/menuData';
import {SafeFoodImage} from './SafeFoodImage';
import {renderCategoryIcon} from './HomeView';

interface CategoriesViewProps {
  onSelectCategory: (category: CategoryId) => void;
}

export function CategoriesView({onSelectCategory}: CategoriesViewProps) {
  return (
    <div className="flex flex-col gap-10 pb-12 animate-fade-slide-up">
      <section className="border-b border-[#303032] bg-[#121215] py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-col gap-3">
          <p className="text-xs font-semibold text-[#FFC928]">کشف طعم‌های فست‌فود حمید</p>
          <h1 className="font-display text-3xl md:text-5xl text-white">دسته‌بندی غذاها</h1>
          <p className="text-sm md:text-base text-[#C8C6C8] max-w-prose leading-relaxed">
            از پیتزاهای کش‌دار و برگرهای ذغالی تا سوخاری ترد و فلافل لبنانی اصیل؛ دسته‌بندی دلخواه خود را انتخاب کنید.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {CATEGORIES.map((cat) => {
            const count = MENU_ITEMS.filter((item) => item.category === cat.id).length;
            return (
              <article
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCategory(cat.id);
                  }
                }}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#303032] bg-[#171719] transition-colors hover:border-[#FFC928] cursor-pointer"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#222226]">
                    <SafeFoodImage
                      src={cat.image}
                      alt={cat.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#FFC928]">
                        {toPersianDigits(count)} آیتم{cat.badge ? ` · ${cat.badge}` : ''}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xl font-extrabold text-white">{cat.title}</h2>
                      <span className="text-[#FFC928]">
                        {renderCategoryIcon(cat.iconName, 'h-5 w-5')}
                      </span>
                    </div>
                    <p className="text-sm text-[#C8C6C8] leading-relaxed">{cat.subtitle}</p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <div className="flex min-h-[46px] items-center justify-between rounded-xl border border-[#303032] bg-[#222226] px-4 text-sm font-semibold text-white transition-colors group-hover:border-[#FFC928]">
                    <span>مشاهده غذاهای این دسته</span>
                    <ArrowLeft className="h-4 w-4 text-[#FFC928]" aria-hidden="true" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
