import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 lg:bottom-5 left-4 right-4 sm:right-auto z-50 flex items-center justify-center gap-2 rounded-xl border border-[#FFC928]/40 bg-[#171719]/95 px-4 py-2.5 text-xs font-semibold text-[#FFC928] shadow-xl backdrop-blur-md"
    >
      <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>حالت آفلاین — نمایش اطلاعات ذخیره‌شده</span>
    </div>
  );
}
