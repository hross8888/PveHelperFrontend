// useNativePullToRefresh.ts (Обновлено)
import { useEffect, useRef, useState } from 'react';

/**
 * Хук для обнаружения жеста "Потянуть для обновления" (Pull-to-Refresh)
 * и управления его состоянием.
 */
export function useNativePullToRefresh(
  onRefresh: () => Promise<void>,
  threshold: number = 80,
  enabled: boolean = true
) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const touchStart = useRef(0);

  useEffect(() => {
    if (!enabled) return; // <-- ВОТ ТАК МОЖНО

    const container = scrollRef.current;
    if (!container) return;

    const handleTouchStart = (e: TouchEvent) => {
      if (container.scrollTop === 0) {
        touchStart.current = e.touches[0].clientY;
      } else {
        touchStart.current = 0;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStart.current === 0 || isRefreshing) return;

      const currentY = e.touches[0].clientY;
      const pullDistance = currentY - touchStart.current;

      if (pullDistance > threshold && !isRefreshing) {
        setIsRefreshing(true);
        touchStart.current = 0;

        onRefresh().finally(() => {
          setIsRefreshing(false);
          setTimeout(() => {
            if (container) container.scrollTop = 0;
          }, 50);
        });
      }
    };

    const handleTouchEnd = () => {
      touchStart.current = 0;
    };

    container.addEventListener("touchstart", handleTouchStart);
    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("touchend", handleTouchEnd);

    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [onRefresh, threshold, enabled, isRefreshing]);

  return { scrollRef, isRefreshing };
}
