"use client";

import { useEffect, useState } from "react";
import { getStoreStatus } from "@/app/lib/hours";
import type { StoreStatus } from "@/app/lib/types";

export function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<StoreStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getStoreStatus());
    update();
    const timer = window.setInterval(update, 30_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") update();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const isOpen = status?.state === "open";

  return (
    <span
      className={`inline-flex min-h-8 items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold leading-tight transition-colors ${
        isOpen
          ? "border-leaf/30 bg-leaf-soft text-leaf"
          : "border-ink/20 bg-cream/80 text-ink/80"
      } ${className}`}
      aria-live="polite"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        {isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            isOpen ? "bg-leaf" : "bg-caramel-deep"
          }`}
        />
      </span>
      {status ? (
        <span>
          <span className="font-bold">{status.label}</span>
          <span className="mx-1 opacity-40">·</span>
          <span className="font-medium">{status.detail}</span>
        </span>
      ) : (
        <span className="font-medium">Cek jam buka hari ini</span>
      )}
    </span>
  );
}
