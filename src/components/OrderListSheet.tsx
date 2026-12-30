import {useState} from 'react';
import {X, Plus, Minus, Trash2, Phone, Copy, Check, ClipboardList} from 'lucide-react';
import {
  MENU_ITEMS,
  RESTAURANT_INFO,
  SPECIAL_COMBO,
  formatToman,
  toPersianDigits,
} from '../data/menuData';
import {SafeFoodImage} from './SafeFoodImage';

export type OrderMap = Record<string, number>;

interface OrderListSheetProps {
  open: boolean;
  onClose: () => void;
  items: OrderMap;
  onUpdateQty: (id: string, delta: number) => void;
  onClear: () => void;
  onGoToMenu: () => void;
}

function lookupItem(id: string) {
  if (id === SPECIAL_COMBO.id) {
    return {
      id: SPECIAL_COMBO.id,
      title: SPECIAL_COMBO.title,
      price: SPECIAL_COMBO.price,
      image: SPECIAL_COMBO.image,
    };
  }
  const found = MENU_ITEMS.find((m) => m.id === id);
  return found
    ? {id: found.id, title: found.title, price: found.price, image: found.image}
    : null;
}

export function OrderListSheet({
  open,
  onClose,
  items,
  onUpdateQty,
  onClear,
  onGoToMenu,
}: OrderListSheetProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const entries = Object.entries(items)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const meta = lookupItem(id);
      return meta ? {...meta, qty} : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const totalPrice = entries.reduce((sum, entry) => sum + entry.price * entry.qty, 0);

  const handleCopySummary = async () => {
    const lines = entries.map(
      (entry) => `• ${entry.title} × ${toPersianDigits(entry.qty)} — ${formatToman(entry.price * entry.qty)}`,
    );
    const text = `سفارش فست‌فود حمید:\n${lines.join('\n')}\nجمع تقریبی: ${formatToman(totalPrice)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-sheet-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88dvh] w-full max-w-lg flex-col rounded-t-3xl sm:rounded-2xl border border-[#303032] bg-[#171719] shadow-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-[#303032] sm:hidden" />

        <div className="flex items-center justify-between border-b border-[#303032] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-[#FFC928]" aria-hidden="true" />
            <div>
              <h2 id="order-sheet-title" className="text-base font-bold text-white">
                لیست یادداشت سفارش تلفنی
              </h2>
              <p className="text-xs text-[#929092]">
                غذاهای دلخواه را انتخاب کنید و هنگام تماس اعلام نمایید
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن لیست سفارش"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#222226] text-white hover:bg-[#2E2E34] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#222226] text-[#FFC928]">
                <ClipboardList className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-base font-bold text-white">لیست شما هنوز خالی است</p>
                <p className="text-sm text-[#929092]">
                  از منوی غذا روی «افزودن به لیست» بزنید تا جمع تقریبی سفارش محاسبه شود.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToMenu();
                }}
                className="min-h-[44px] rounded-xl bg-[#FFC928] px-5 py-2.5 text-sm font-bold text-[#0B0B0D] cursor-pointer"
              >
                مشاهده منوی غذا
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center gap-3 rounded-xl border border-[#303032] bg-[#222226]/70 p-3"
                >
                  <SafeFoodImage
                    src={entry.image}
                    alt={entry.title}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <h3 className="truncate text-sm font-bold text-white">{entry.title}</h3>
                    <p className="text-xs font-semibold text-[#FFC928] tabular-nums">
                      {formatToman(entry.price * entry.qty)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(entry.id, -1)}
                      aria-label={`کاهش تعداد ${entry.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#303032] bg-[#171719] text-white hover:border-[#FFC928] cursor-pointer"
                    >
                      {entry.qty === 1 ? (
                        <Trash2 className="h-4 w-4 text-[#FF5449]" />
                      ) : (
                        <Minus className="h-4 w-4" />
                      )}
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-white tabular-nums">
                      {toPersianDigits(entry.qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(entry.id, 1)}
                      aria-label={`افزایش تعداد ${entry.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E52323] text-white hover:opacity-90 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={onClear}
                className="self-start py-1 text-xs font-medium text-[#929092] hover:text-[#FF5449] cursor-pointer"
              >
                پاک کردن کل لیست
              </button>
            </div>
          )}
        </div>

        {entries.length > 0 && (
          <div className="border-t border-[#303032] bg-[#121215] p-5 pb-safe flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#C8C6C8]">جمع کل تقریبی:</span>
              <span className="text-lg font-extrabold text-[#FFC928] tabular-nums">
                {formatToman(totalPrice)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopySummary}
                className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[#303032] bg-[#222226] px-3 text-sm font-semibold text-white hover:border-[#FFC928] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#22C55E]" />
                    <span>کپی شد</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#FFC928]" />
                    <span>کپی لیست</span>
                  </>
                )}
              </button>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#E52323] px-3 text-sm font-bold text-white shadow-lg shadow-[#E52323]/25 hover:opacity-90"
              >
                <Phone className="h-4 w-4" />
                <span>تماس برای سفارش</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
