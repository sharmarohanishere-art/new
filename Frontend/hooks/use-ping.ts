import { useState, useEffect } from 'react';

export function usePing(url: string) {
  const [latency, setLatency] = useState<number | null>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    if (!url) {
      setStatus('error');
      return;
    }

    const start = performance.now();
    const img = new Image();

    // Cache-busting to ensure we test real network speed, not browser cache
    img.src = `${url}?t=${new Date().getTime()}`;

    img.onload = () => {
      const end = performance.now();
      setLatency(Math.round(end - start));
      setStatus('success');
    };

    img.onerror = () => {
      // Even if it's an error (like 404), the connection happened, so we can still calculate latency
      const end = performance.now();
      setLatency(Math.round(end - start));
      setStatus('success');
    };

  }, [url]);

  // Color coding based on speed
  let color = "text-zinc-500";
  if (latency) {
    if (latency < 80) color = "text-green-400";       // Fast
    else if (latency < 150) color = "text-yellow-400"; // Medium
    else color = "text-red-400";                       // Slow
  }

  return { latency, status, color };
}