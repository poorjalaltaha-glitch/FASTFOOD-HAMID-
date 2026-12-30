import {useState} from 'react';
import {Phone, MapPin, Clock, Copy, Check, HelpCircle} from 'lucide-react';
import {AppRoute, RESTAURANT_INFO} from '../data/menuData';

interface ContactViewProps {
  onNavigate: (route: AppRoute) => void;
}

export function ContactView({onNavigate}: ContactViewProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.phoneCopy);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="flex flex-col gap-10 pb-12 animate-fade-slide-up">
      <section className="border-b border-[#303032] bg-[#121215] py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-col gap-3">
          <p className="text-xs font-semibold text-[#FFC928]">اطلاعات تماس و ثبت سفارش</p>
          <h1 className="font-display text-3xl md:text-5xl text-white">
            تماس با {RESTAURANT_INFO.name}
          </h1>
          <p className="text-sm md:text-base text-[#C8C6C8] max-w-prose leading-relaxed">
            روش اصلی ثبت سفارش در فست‌فود حمید تماس تلفنی است. برای سفارش سریع یا دریافت راهنمایی، مستقیماً تماس بگیرید.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 md:px-8 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Phone card */}
          <article className="flex flex-col justify-between gap-5 rounded-2xl border border-[#D9A441]/40 bg-[#171719] p-6">
            <div className="flex flex-col gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E52323]/15 text-[#E52323]">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-white">شماره تماس سفارش (نمونه)</h2>
              <p className="text-2xl font-extrabold text-[#FFC928] tabular-nums" dir="ltr">
                {RESTAURANT_INFO.phoneDisplay}
              </p>
              <p className="text-sm text-[#C8C6C8]">
                برای سفارش مستقیم تلفنی یا پیگیری ارسال تماس بگیرید.
              </p>
            </div>
            <div className="flex gap-2.5">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#E52323] px-4 py-2.5 text-sm font-bold text-white hover:opacity-90"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>تماس مستقیم</span>
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="کپی شماره تماس"
                className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-[#303032] bg-[#222226] text-white hover:border-[#FFC928] cursor-pointer"
              >
                {copiedPhone ? (
                  <Check className="h-4 w-4 text-[#22C55E]" />
                ) : (
                  <Copy className="h-4 w-4 text-[#FFC928]" />
                )}
              </button>
            </div>
          </article>

          {/* Address card */}
          <article className="flex flex-col gap-3 rounded-2xl border border-[#303032] bg-[#171719] p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#222226] text-[#FFC928]">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-white">آدرس رستوران (نمونه)</h2>
            <p className="text-base font-medium text-white leading-relaxed">
              {RESTAURANT_INFO.address}
            </p>
            <p className="text-sm text-[#929092]">
              آدرس بالا موقتی است و با نشانی دقیق رستوران جایگزین می‌گردد.
            </p>
          </article>

          {/* Hours card */}
          <article className="flex flex-col gap-3 rounded-2xl border border-[#303032] bg-[#171719] p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#222226] text-[#FFC928]">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-white">ساعات کاری</h2>
            <p className="text-lg font-extrabold text-[#FFC928] tabular-nums">
              {RESTAURANT_INFO.hours}
            </p>
            <p className="text-sm text-[#C8C6C8]">
              پاسخگویی تلفنی و آماده‌سازی سفارش‌ها در تمام روزهای هفته انجام می‌شود.
            </p>
          </article>
        </div>

        {/* Location card & ordering steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-4 rounded-2xl border border-[#303032] bg-[#171719] p-6 md:p-8">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-white">موقعیت مکانی</h2>
              <span className="text-xs font-semibold text-[#FFC928]">محدوده نمونه</span>
            </div>
            <div className="flex flex-1 min-h-[220px] flex-col items-center justify-center gap-3 rounded-xl border border-[#303032] bg-gradient-to-br from-[#222226] to-[#121215] p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E52323] bg-[#E52323]/15 text-[#E52323]">
                <MapPin className="h-8 w-8" aria-hidden="true" />
              </div>
              <p className="text-lg font-bold text-white">{RESTAURANT_INFO.name}</p>
              <p className="text-sm text-[#C8C6C8] max-w-md leading-relaxed">
                {RESTAURANT_INFO.address}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-2xl border border-[#303032] bg-[#171719] p-6 md:p-8">
            <div className="flex flex-col gap-3">
              <h2 className="text-xl font-extrabold text-white">راهنمای سفارش تلفنی</h2>
              <p className="text-sm text-[#C8C6C8] leading-relaxed">
                ۱. غذای مورد نظر خود را از صفحه منو انتخاب کنید و در صورت تمایل به لیست سفارش بیفزایید.
              </p>
              <p className="text-sm text-[#C8C6C8] leading-relaxed">
                ۲. روی دکمه تماس تلفنی بزنید تا شماره رستوران شماره‌گیری شود.
              </p>
              <p className="text-sm text-[#C8C6C8] leading-relaxed">
                ۳. سفارش شما بلافاصله آماده و با پیک گرم ارسال می‌شود.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#E52323] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#E52323]/25 hover:opacity-90"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>تماس برای ثبت سفارش</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('faq')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#303032] bg-[#222226] px-5 py-2.5 text-sm font-semibold text-[#C8C6C8] hover:border-[#FFC928] hover:text-white cursor-pointer"
              >
                <HelpCircle className="h-4 w-4 text-[#FFC928]" aria-hidden="true" />
                <span>مشاهده سؤالات متداول</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
