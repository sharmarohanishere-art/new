'use client';
import { usePing } from '@/hooks/use-ping';
import { Loader2, Wifi } from 'lucide-react';

export default function PingBadge({ url }: { url?: string }) {
  const { latency, status, color } = usePing(url || "");

  if (!url) return null;

  return (
    <span className={`flex items-center gap-1.5 ml-2 text-[10px] font-mono transition-colors ${color}`}>
      {status === 'loading' ? (
        <Loader2 className="w-3 h-3 animate-spin text-zinc-600" />
      ) : (
        <>
          <Wifi className="w-3 h-3" />
          {latency}ms
        </>
      )}
    </span>
  );
}