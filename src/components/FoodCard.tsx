import {Heart, Plus, Minus, Phone} from 'lucide-react';
import {FoodItem, RESTAURANT_INFO, formatToman, toPersianDigits} from '../data/menuData';
import {SafeFoodImage} from './SafeFoodImage';

interface FoodCardProps {
  item: FoodItem;
  qty: number;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onOpenDetail: (id: string) => void;
}

export function FoodCard({
  item,
  qty,
  isFavorite,
  onToggleFavorite,
  onUpdateQty,
  onOpenDetail,
}: FoodCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#303032] bg-[#171719] transition-colors hover:border-[#D9A441]/70">
      <div>
        <div
          onClick={() => onOpenDetail(item.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenDetail(item.id);
            }
          }}
          className="relative aspect-[4/3] overflow-hidden bg-[#222226] cursor-pointer"
        >
          <SafeFoodImage
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/70 via-transparent to-transparent" />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.id);
            }}
            aria-label={isFavorite ? `حذف ${item.title} از علاقه‌مندی‌ها` : `افزودن ${item.title} به علاقه‌مندی‌ها`}
            className="absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B0B0D]/75 text-white backdrop-blur-sm transition-transform active:scale-90 cursor-pointer"
          >
            <Heart
              className={`h-4 w-4 ${isFavorite ? 'fill-[#E52323] text-[#E52323]' : 'text-white'}`}
              aria-hidden="true"
            />
          </button>
          {item.badge && (
            <span className="absolute bottom-3 right-3 text-xs font-semibold text-[#FFC928] drop-shadow">
              {item.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2.5 p-4 md:p-5">
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => onOpenDetail(item.id)}
              className="text-right text-base md:text-lg font-bold text-white hover:text-[#FFC928] transition-colors cursor-pointer"
            >
              {item.title}
            </button>
            <span className="whitespace-nowrap text-sm md:text-base font-bold text-[#FFC928] tabular-nums">
              {formatToman(item.price)}
            </span>
          </div>
          <p className="text-sm text-[#C8C6C8] leading-relaxed line-clamp-2">
            {item.description}
          </p>
          <p className="text-xs text-[#929092] line-clamp-1">
            {item.category} · {item.prepTime}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-4 pt-0 md:p-5 md:pt-0">
        {qty > 0 ? (
          <div className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#FFC928]/60 bg-[#222226] px-1.5">
            <button
              type="button"
              onClick={() => onUpdateQty(item.id, -1)}
              aria-label={`کاهش تعداد ${item.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#171719] text-white hover:text-[#FFC928] cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="text-sm font-bold text-[#FFC928] tabular-nums">
              {toPersianDigits(qty)}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQty(item.id, 1)}
              aria-label={`افزایش تعداد ${item.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E52323] text-white cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onUpdateQty(item.id, 1)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#303032] bg-[#222226] px-3 py-2 text-xs md:text-sm font-semibold text-white transition-colors hover:border-[#FFC928] active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#FFC928]" aria-hidden="true" />
            <span>افزودن به لیست</span>
          </button>
        )}

        <a
          href={RESTAURANT_INFO.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#E52323] px-3 py-2 text-xs md:text-sm font-semibold text-white transition-opacity hover:opacity-90 active:scale-[0.98] whitespace-nowrap"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>سفارش تلفنی</span>
        </a>
      </div>
    </article>
  );
}
