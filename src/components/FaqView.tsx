import {useState} from 'react';
import {
  ChevronDown,
  Phone,
  PhoneCall,
  UtensilsCrossed,
  CreditCard,
  Clock,
  MapPin,
  Truck,
} from 'lucide-react';
import {FAQ_ITEMS, FaqEntry, RESTAURANT_INFO} from '../data/menuData';

function renderFaqIcon(iconName: FaqEntry['iconName']) {
  switch (iconName) {
    case 'phone':
      return <PhoneCall className="h-5 w-5 text-[#FFC928] shrink-0" aria-hidden="true" />;
    case 'menu':
      return <UtensilsCrossed className="h-5 w-5 text-[#FFC928] shrink-0" aria-hidden="true" />;
    case 'price':
      return <CreditCard className="h-5 w-5 text-[#FFC928] shrink-0" aria-hidden="true" />;
    case 'clock':
      return <Clock className="h-5 w-5 text-[#FFC928] shrink-0" aria-hidden="true" />;
    case 'location':
      return <MapPin className="h-5 w-5 text-[#FFC928] shrink-0" aria-hidden="true" />;
    case 'call':
      return <Phone className="h-5 w-5 text-[#FFC928] shrink-0" aria-hidden="true" />;
    case 'delivery':
      return <Truck className="h-5 w-5 text-[#FFC928] shrink-0" aria-hidden="true" />;
  }
}

export function FaqView() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="flex flex-col gap-10 pb-12 animate-fade-slide-up">
      <section className="border-b border-[#303032] bg-[#121215] py-8 md:py-12">
        <div className="mx-auto max-w-4xl px-4 md:px-8 flex flex-col items-center text-center gap-3">
          <p className="text-xs font-semibold text-[#FFC928]">پاسخ به پرسش‌های شما</p>
          <h1 className="font-display text-3xl md:text-5xl text-white">سؤالات متداول</h1>
          <p className="text-sm md:text-base text-[#C8C6C8] max-w-prose">
            پاسخ پرسش‌های رایج درباره سفارش تلفنی، منوی غذا، آدرس و ساعات کاری فست‌فود حمید.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-4 md:px-8 flex flex-col gap-3">
        {FAQ_ITEMS.map((entry) => {
          const isOpen = openId === entry.id;
          return (
            <div
              key={entry.id}
              className="overflow-hidden rounded-2xl border border-[#303032] bg-[#171719]"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : entry.id)}
                aria-expanded={isOpen}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 p-5 text-right transition-colors hover:bg-[#222226]/70 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {renderFaqIcon(entry.iconName)}
                  <span className="text-sm md:text-base font-bold text-white">
                    {entry.question}
                  </span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#FFC928] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#303032]/60 px-5 pb-5 pt-3.5 text-sm text-[#C8C6C8] leading-relaxed">
                  {entry.answer}
                </div>
              )}
            </div>
          );
        })}

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-5 rounded-2xl border border-[#D9A441]/35 bg-[#171719] p-6 md:p-8">
          <div className="text-center sm:text-right">
            <h2 className="text-lg font-bold text-white">سؤال دیگری دارید؟</h2>
            <p className="mt-1 text-sm text-[#C8C6C8]">
              همکاران ما پاسخگوی تماس تلفنی شما هستند.
            </p>
          </div>
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E52323] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#E52323]/25 whitespace-nowrap hover:opacity-90"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>تماس با {RESTAURANT_INFO.name}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
