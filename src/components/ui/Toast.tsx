"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error";

type ToastNotification = {
  id: number;
  message: string;
  type: ToastType;
};

export function useToast() {
  const [toast, setToast] = useState<ToastNotification | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  const showToast = useCallback(
    (message: string, type: ToastType = "error") => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setToast({ id: Date.now(), message, type });
      timerRef.current = setTimeout(() => setToast(null), 5000);
    },
    [],
  );

  const dismissToast = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast(null);
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  return { toast, showToast, dismissToast };
}

export function Toast({
  toast,
  onClose,
}: {
  toast: ToastNotification | null;
  onClose: () => void;
}) {
  if (!toast) return null;

  const isSuccess = toast.type === "success";
  const Icon = isSuccess ? CheckCircle2 : AlertCircle;

  return (
    <div
      key={toast.id}
      role={isSuccess ? "status" : "alert"}
      aria-live={isSuccess ? "polite" : "assertive"}
      className={cn(
        "fixed right-4 top-4 z-[110] flex w-[calc(100%-2rem)] max-w-sm items-start gap-3 rounded-2xl border bg-white p-4 shadow-[0_20px_60px_-20px_rgba(23,19,15,0.45)]",
        isSuccess ? "border-primary/30" : "border-rose-300",
      )}
    >
      <Icon
        className={cn(
          "mt-0.5 h-5 w-5 shrink-0",
          isSuccess ? "text-primary" : "text-rose-600",
        )}
      />
      <p className="flex-1 text-sm font-medium leading-5 text-foreground">
        {toast.message}
      </p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="rounded-full p-1 text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
