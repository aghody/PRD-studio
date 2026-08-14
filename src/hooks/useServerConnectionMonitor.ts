import { useState, useEffect, useCallback, useRef } from 'react';

export interface ServerConnectionInfo {
  status: 'connected' | 'checking' | 'disconnected';
  latencyMs: number | null;
  lastChecked: Date | null;
  geminiConfigured: boolean | null;
  consecutiveFailures: number;
  nextRetrySeconds: number | null;
  recheck: () => Promise<void>;
}

const BASE_BACKOFF_MS = 2000;
const MAX_BACKOFF_MS = 32000;

export function useServerConnectionMonitor(pollIntervalMs: number = 15000): ServerConnectionInfo {
  const [status, setStatus] = useState<'connected' | 'checking' | 'disconnected'>('checking');
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);
  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);
  const [consecutiveFailures, setConsecutiveFailures] = useState<number>(0);
  const [nextRetrySeconds, setNextRetrySeconds] = useState<number | null>(null);

  const isMountedRef = useRef(true);
  const consecutiveFailuresRef = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isCheckingRef = useRef(false);

  const clearScheduledTimers = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (countdownTimerRef.current) {
      clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    setNextRetrySeconds(null);
  }, []);

  const calculateBackoffMs = (failures: number): number => {
    // Exponential backoff: 2s, 4s, 8s, 16s, 32s (capped)
    const factor = Math.pow(2, Math.max(0, failures - 1));
    return Math.min(MAX_BACKOFF_MS, BASE_BACKOFF_MS * factor);
  };

  const scheduleNextCheck = useCallback((delayMs: number) => {
    clearScheduledTimers();

    let remainingSeconds = Math.ceil(delayMs / 1000);
    setNextRetrySeconds(remainingSeconds);

    countdownTimerRef.current = setInterval(() => {
      remainingSeconds -= 1;
      if (remainingSeconds <= 0) {
        if (countdownTimerRef.current) {
          clearInterval(countdownTimerRef.current);
          countdownTimerRef.current = null;
        }
        setNextRetrySeconds(null);
      } else {
        setNextRetrySeconds(remainingSeconds);
      }
    }, 1000);

    timerRef.current = setTimeout(() => {
      checkHealth();
    }, delayMs);
  }, [clearScheduledTimers]);

  const checkHealth = useCallback(async () => {
    if (!isMountedRef.current || isCheckingRef.current) return;
    isCheckingRef.current = true;

    clearScheduledTimers();

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);
    const startTime = performance.now();

    try {
      const res = await fetch('/api/health', {
        method: 'GET',
        signal: controller.signal,
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      });

      clearTimeout(timeoutId);
      const elapsed = Math.round(performance.now() - startTime);

      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }

      const data = await res.json();
      if (!isMountedRef.current) return;

      if (data.status === 'ok') {
        setStatus('connected');
        setLatencyMs(elapsed);
        setLastChecked(new Date());
        setGeminiConfigured(!!data.geminiConfigured);
        consecutiveFailuresRef.current = 0;
        setConsecutiveFailures(0);
        setNextRetrySeconds(null);

        // Schedule normal polling cycle when healthy
        scheduleNextCheck(pollIntervalMs);
      } else {
        throw new Error('Health check returned non-ok payload');
      }
    } catch (err) {
      clearTimeout(timeoutId);
      if (!isMountedRef.current) return;

      consecutiveFailuresRef.current += 1;
      const failures = consecutiveFailuresRef.current;
      setConsecutiveFailures(failures);
      setStatus('disconnected');
      setLastChecked(new Date());

      // Calculate exponential backoff delay (2s -> 4s -> 8s -> 16s -> 32s) and schedule automatic silent reconnect
      const backoffMs = calculateBackoffMs(failures);
      scheduleNextCheck(backoffMs);
    } finally {
      isCheckingRef.current = false;
    }
  }, [clearScheduledTimers, pollIntervalMs, scheduleNextCheck]);

  const manualRecheck = useCallback(async () => {
    clearScheduledTimers();
    await checkHealth();
  }, [checkHealth, clearScheduledTimers]);

  useEffect(() => {
    isMountedRef.current = true;
    checkHealth();

    const handleOnline = () => {
      // Immediate silent reconnect upon network availability
      checkHealth();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkHealth();
      }
    };

    window.addEventListener('online', handleOnline);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      isMountedRef.current = false;
      clearScheduledTimers();
      window.removeEventListener('online', handleOnline);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [checkHealth, clearScheduledTimers]);

  return {
    status,
    latencyMs,
    lastChecked,
    geminiConfigured,
    consecutiveFailures,
    nextRetrySeconds,
    recheck: manualRecheck,
  };
}
