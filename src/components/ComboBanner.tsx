import {Phone, Plus} from 'lucide-react';
import {RESTAURANT_INFO, SPECIAL_COMBO, formatToman} from '../data/menuData';
import {SafeFoodImage} from './SafeFoodImage';

interface ComboBannerProps {
  onAddCombo: () => void;
}

export function ComboBanner({onAddCombo}: ComboBannerProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#D9A441]/40 bg-[#171719] grid grid-cols-1 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 flex flex-col justify-center gap-4 p-6 md:p-10">
        <span className="text-xs font-bold text-[#FFC928]">{SPECIAL_COMBO.badge}</span>
        <h2 className="font-display text-3xl md:text-4xl text-white text-balance">
          {SPECIAL_COMBO.title}
        </h2>
        <p className="text-sm md:text-base text-[#C8C6C8] leading-relaxed max-w-prose">
          {SPECIAL_COMBO.description}
        </p>
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="text-xl md:text-2xl font-extrabold text-[#FFC928] tabular-nums">
            {formatToman(SPECIAL_COMBO.price)}
          </span>
          <span className="text-sm text-[#929092] line-through tabular-nums">
            {formatToman(SPECIAL_COMBO.originalPrice)}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E52323] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#E52323]/25 transition-opacity hover:opacity-90 active:scale-[0.98] whitespace-nowrap"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>تماس و سفارش این کمبو</span>
          </a>
          <button
            type="button"
            onClick={onAddCombo}
            className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[#303032] bg-[#222226] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FFC928] whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#FFC928]" aria-hidden="true" />
            <span>افزودن به لیست</span>
          </button>
        </div>
      </div>
      <div className="lg:col-span-5 min-h-[220px] bg-[#222226]">
        <SafeFoodImage
          src={SPECIAL_COMBO.image}
          alt={SPECIAL_COMBO.title}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
