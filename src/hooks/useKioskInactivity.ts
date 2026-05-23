'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const DEFAULT_TIMEOUT_MS = 120_000; // 2 minutes

/**
 * Resets kiosk session after inactivity — returns user to kiosk home.
 */
export function useKioskInactivity(timeoutMs = DEFAULT_TIMEOUT_MS, enabled = true) {
  const router = useRouter();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimer = useCallback(() => {
    if (!enabled) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      router.push('/kiosk');
    }, timeoutMs);
  }, [enabled, router, timeoutMs]);

  useEffect(() => {
    if (!enabled) return;

    const events = ['mousedown', 'mousemove', 'keydown', 'touchstart', 'scroll', 'click'] as const;

    const onActivity = () => resetTimer();

    events.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));
    resetTimer();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      events.forEach((e) => window.removeEventListener(e, onActivity));
    };
  }, [enabled, resetTimer]);

  return { resetTimer };
}
