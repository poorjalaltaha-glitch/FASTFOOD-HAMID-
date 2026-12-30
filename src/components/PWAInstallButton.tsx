import {useState} from 'react';
import {Download, Share, PlusSquare, Smartphone, X, CheckCircle2} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'card' | 'drawer';
}

export function PWAInstallButton({variant = 'header'}: PWAInstallButtonProps) {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleAction = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {variant === 'header' && (
        <button
          type="button"
          onClick={handleAction}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#D9A441]/50 bg-[#222226] px-3 py-2 text-xs font-semibold text-[#FFC928] transition-colors hover:border-[#FFC928] hover:bg-[#2E2E34] active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>نصب اپ</span>
        </button>
      )}

      {variant === 'drawer' && (
        <button
          type="button"
          onClick={handleAction}
          className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-4 py-3 text-sm font-bold text-[#0B0B0D] transition-opacity hover:opacity-90 active:scale-[0.98] whitespace-nowrap cursor-pointer"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>نصب اپلیکیشن روی موبایل</span>
        </button>
      )}

      {variant === 'card' && (
        <div className="rounded-2xl border border-[#D9A441]/35 bg-[#171719] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E52323]/15 text-[#FFC928]">
              <Smartphone className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-bold text-white">نصب اپلیکیشن فست‌فود حمید</h3>
              <p className="text-sm text-[#C8C6C8]">
                برای دسترسی سریع، بدون نیاز به مرورگر و مشاهده منو حتی در حالت آفلاین، اپ را روی صفحه اصلی گوشی اضافه کنید.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleAction}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-5 py-2.5 text-sm font-bold text-[#0B0B0D] transition-transform hover:opacity-95 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isInstallable ? 'نصب مستقیم اپلیکیشن' : 'راهنمای نصب روی موبایل'}</span>
          </button>
        </div>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl sm:rounded-2xl border border-[#303032] bg-[#171719] p-6 pb-8 sm:pb-6 shadow-2xl animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#303032] sm:hidden" />
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#303032]">
              <div className="flex items-center gap-3">
                <img
                  src={`${import.meta.env.BASE_URL}pwa-192x192.png`}
                  alt="آیکون فست‌فود حمید"
                  className="h-12 w-12 rounded-xl border border-[#303032]"
                />
                <div>
                  <h3 id="pwa-guide-title" className="text-lg font-bold text-white">
                    نصب فست‌فود حمید روی گوشی
                  </h3>
                  <p className="text-xs text-[#C8C6C8]">
                    {isIOS ? 'راهنمای آیفون و آیپد (Safari)' : 'راهنمای اندروید و دسکتاپ'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="بستن راهنما"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#222226] text-white hover:bg-[#2E2E34] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isIOS ? (
              <div className="mt-5 flex flex-col gap-3.5 text-sm text-[#C8C6C8]">
                <div className="flex items-start gap-3 rounded-xl bg-[#222226] p-3.5">
                  <Share className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC928]" aria-hidden="true" />
                  <p>
                    <strong className="text-white">مرحله ۱:</strong> در نوار پایین مرورگر Safari روی دکمه <strong className="text-[#FFC928]">Share</strong> (اشتراک‌گذاری) بزنید.
                  </p>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-[#222226] p-3.5">
                  <PlusSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC928]" aria-hidden="true" />
                  <p>
                    <strong className="text-white">مرحله ۲:</strong> صفحه را کمی به پایین بکشید و گزینه <strong className="text-[#FFC928]">Add to Home Screen</strong> را انتخاب کنید.
                  </p>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-[#222226] p-3.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                  <p>
                    <strong className="text-white">مرحله ۳:</strong> در بالا سمت راست روی <strong className="text-white">Add</strong> بزنید تا آیکون فست‌فود حمید روی گوشی نصب شود.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 flex flex-col gap-3.5 text-sm text-[#C8C6C8]">
                <div className="flex items-start gap-3 rounded-xl bg-[#222226] p-3.5">
                  <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC928]" aria-hidden="true" />
                  <p>
                    <strong className="text-white">در مرورگر Chrome یا Edge:</strong> منوی سه‌نقطه مرورگر را باز کنید و گزینه <strong className="text-[#FFC928]">Install app</strong> یا <strong className="text-[#FFC928]">Add to Home screen</strong> را انتخاب کنید.
                  </p>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-[#222226] p-3.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                  <p>
                    پس از نصب، اپلیکیشن فست‌فود حمید به‌صورت تمام‌صفحه و مانند یک اپ موبایل واقعی اجرا می‌شود.
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#E52323] text-sm font-bold text-white transition-opacity hover:opacity-90 cursor-pointer"
            >
              متوجه شدم
            </button>
          </div>
        </div>
      )}
    </>
  );
}
