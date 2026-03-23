"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AddToCartToast } from "@/components/plan/AddToCartToast";
import toastHostStyles from "@/components/plan/toastHost.module.css";

type ToastContextValue = {
  showToast: (message: string) => void;
  dismissToast: () => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [payload, setPayload] = useState<{
    message: string;
    id: number;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const idRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const dismissToast = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
    setPayload(null);
  }, []);

  const showToast = useCallback(
    (message: string) => {
      idRef.current += 1;
      setPayload({ message, id: idRef.current });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setPayload(null);
        timerRef.current = undefined;
      }, 4500);
    },
    [],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const value = useMemo(
    () => ({ showToast, dismissToast }),
    [showToast, dismissToast],
  );

  const portal =
    mounted && payload
      ? createPortal(
          <div className={toastHostStyles.host}>
            <AddToCartToast
              key={payload.id}
              message={payload.message}
              onClose={dismissToast}
            />
          </div>,
          document.body,
        )
      : null;

  return (
    <ToastContext.Provider value={value}>
      {children}
      {portal}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}
