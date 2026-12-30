import {useEffect, useState} from 'react';
import {
  ChevronRight,
  Phone,
  Plus,
  Minus,
  Heart,
  Clock,
  Scale,
  ShoppingBag,
} from 'lucide-react';
import {
  MENU_ITEMS,
  RESTAURANT_INFO,
  formatToman,
  toPersianDigits,
} from '../data/menuData';
import {SafeFoodImage} from './SafeFoodImage';

interface ProductDetailViewProps {
  productId: string;
  onSelectProduct: (id: string) => void;
  onBackToMenu: () => void;
  qty: number;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export function ProductDetailView({
  productId,
  onSelectProduct,
  onBackToMenu,
  qty,
  isFavorite,
  onToggleFavorite,
  onUpdateQty,
}: ProductDetailViewProps) {
  const item = MENU_ITEMS.find((m) => m.id === productId) ?? MENU_ITEMS[0];
  const [selectedImage, setSelectedImage] = useState(item.gallery[0]);

  useEffect(() => {
    setSelectedImage(item.gallery[0]);
  }, [item]);

  const related = MENU_ITEMS.filter((m) => m.id !== item.id).slice(0, 3);

  return (
    <div className="flex flex-col gap-10 pb-12 animate-fade-slide-up">
      {/* Breadcrumb & back bar */}
      <section className="border-b border-[#303032] bg-[#121215]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 md:px-8 py-4">
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#C8C6C8] hover:text-[#FFC928] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span>بازگشت به منوی غذا</span>
          </button>
          <span className="text-xs text-[#929092]">
            {item.category} · {item.title}
          </span>
        </div>
      </section>

      {/* Main Product Layout */}
      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 px-4 md:px-8 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <div className="relative overflow-hidden rounded-2xl border border-[#D9A441]/30 bg-[#171719]">
            <SafeFoodImage
              src={selectedImage}
              alt={item.title}
              className="aspect-[4/3] w-full object-cover"
            />
            <button
              type="button"
              onClick={() => onToggleFavorite(item.id)}
              aria-label={isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
              className="absolute top-3.5 left-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#0B0B0D]/75 text-white backdrop-blur-sm active:scale-90 cursor-pointer"
            >
              <Heart
                className={`h-5 w-5 ${isFavorite ? 'fill-[#E52323] text-[#E52323]' : 'text-white'}`}
              />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {item.gallery.map((imgUrl, idx) => (
              <button
                key={`${item.id}-thumb-${idx}`}
                type="button"
                onClick={() => setSelectedImage(imgUrl)}
                className={`overflow-hidden rounded-xl border-2 bg-[#171719] transition-colors cursor-pointer ${
                  selectedImage === imgUrl
                    ? 'border-[#FFC928]'
                    : 'border-[#303032] hover:border-[#D9A441]'
                }`}
              >
                <SafeFoodImage
                  src={imgUrl}
                  alt={`تصویر ${toPersianDigits(idx + 1)} ${item.title}`}
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="flex flex-col gap-3 border-b border-[#303032] pb-5">
            <p className="text-xs font-semibold text-[#FFC928]">
              {item.category}
              {item.badge ? ` · ${item.badge}` : ''}
            </p>
            <h1 className="font-display text-3xl md:text-4xl text-white">{item.title}</h1>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="text-2xl font-extrabold text-[#FFC928] tabular-nums">
                {formatToman(item.price)}
              </span>
              <span className="text-xs text-[#929092]">(قیمت نمونه)</span>
            </div>
            <p className="text-sm md:text-base text-[#C8C6C8] leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="rounded-2xl border border-[#303032] bg-[#171719] p-5 flex flex-col gap-2">
            <h2 className="text-sm font-bold text-white">مواد تشکیل‌دهنده</h2>
            <p className="text-sm text-[#C8C6C8] leading-relaxed">{item.ingredients}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#303032] bg-[#171719] p-3.5">
              <Clock className="h-4 w-4 text-[#FFC928] mb-1.5" aria-hidden="true" />
              <p className="text-[11px] text-[#929092]">زمان آماده‌سازی</p>
              <p className="text-xs md:text-sm font-bold text-white mt-0.5">{item.prepTime}</p>
            </div>
            <div className="rounded-xl border border-[#303032] bg-[#171719] p-3.5">
              <Scale className="h-4 w-4 text-[#FFC928] mb-1.5" aria-hidden="true" />
              <p className="text-[11px] text-[#929092]">سایز / وزن</p>
              <p className="text-xs md:text-sm font-bold text-white mt-0.5">{item.sizeLabel}</p>
            </div>
            <div className="rounded-xl border border-[#303032] bg-[#171719] p-3.5">
              <ShoppingBag className="h-4 w-4 text-[#FFC928] mb-1.5" aria-hidden="true" />
              <p className="text-[11px] text-[#929092]">روش سفارش</p>
              <p className="text-xs md:text-sm font-bold text-[#FFC928] mt-0.5">تماس تلفنی</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D9A441]/35 bg-[#222226] p-5 flex flex-col gap-4">
            <div>
              <p className="text-base font-bold text-white">سفارش تلفنی مستقیم</p>
              <p className="text-xs md:text-sm text-[#C8C6C8] mt-0.5">
                شماره تماس: <span className="tabular-nums" dir="ltr">{RESTAURANT_INFO.phoneDisplay}</span>
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#E52323] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#E52323]/25 hover:opacity-90"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>تماس برای سفارش</span>
              </a>

              {qty > 0 ? (
                <div className="flex min-h-[50px] items-center justify-between rounded-xl border border-[#FFC928] bg-[#171719] px-2">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, -1)}
                    aria-label="کاهش تعداد"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#222226] text-white cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-sm font-bold text-[#FFC928] tabular-nums">
                    {toPersianDigits(qty)} عدد در لیست
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, 1)}
                    aria-label="افزایش تعداد"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E52323] text-white cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onUpdateQty(item.id, 1)}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#303032] bg-[#171719] px-5 py-3 text-sm font-semibold text-white hover:border-[#FFC928] cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-[#FFC928]" aria-hidden="true" />
                  <span>افزودن به لیست سفارش</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Recommendations */}
      <section className="border-t border-[#303032] bg-[#121215] py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-col gap-6">
          <h2 className="text-xl md:text-2xl font-extrabold text-white">
            غذاهای پیشنهادی در کنار این انتخاب
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectProduct(rel.id)}
                className="group overflow-hidden rounded-2xl border border-[#303032] bg-[#171719] text-right transition-colors hover:border-[#FFC928] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#222226]">
                  <SafeFoodImage
                    src={rel.image}
                    alt={rel.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-4">
                  <h3 className="text-sm md:text-base font-bold text-white">{rel.title}</h3>
                  <span className="text-xs md:text-sm font-bold text-[#FFC928] whitespace-nowrap tabular-nums">
                    {formatToman(rel.price)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
