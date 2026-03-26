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

const DESKTOP_TOAST_PORTAL_ID = "desktop-toast-portal-root";

function getToastMountInfo(): { target: HTMLElement; docked: boolean } {
  const wide = window.matchMedia("(min-width: 901px)").matches;
  const dock = document.getElementById(DESKTOP_TOAST_PORTAL_ID);
  if (wide && dock) {
    return { target: dock, docked: true };
  }
  return { target: document.body, docked: false };
}

type ToastPayload = {
  message: string;
  id: number;
  exiting: boolean;
};

type ToastContextValue = {
  showToast: (message: string) => void;
  dismissToast: () => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const TOAST_AUTO_MS = 2250;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [layoutTick, setLayoutTick] = useState(0);
  const [payload, setPayload] = useState<ToastPayload | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const idRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const bump = () => setLayoutTick((t) => t + 1);
    mq.addEventListener("change", bump);
    window.addEventListener("resize", bump);
    return () => {
      mq.removeEventListener("change", bump);
      window.removeEventListener("resize", bump);
    };
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== undefined) {
      clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
  }, []);

  const handleExitComplete = useCallback(() => {
    setPayload(null);
  }, []);

  /** Si la animación de salida no dispara animationend (casos raros), limpiar igual */
  useEffect(() => {
    if (!payload?.exiting) return;
    const t = window.setTimeout(() => setPayload(null), 400);
    return () => clearTimeout(t);
  }, [payload?.exiting, payload?.id]);

  const dismissToast = useCallback(() => {
    clearTimer();
    setPayload((p) => (p && !p.exiting ? { ...p, exiting: true } : p));
  }, [clearTimer]);

  const showToast = useCallback(
    (message: string) => {
      clearTimer();
      idRef.current += 1;
      setPayload({ message, id: idRef.current, exiting: false });
      timerRef.current = setTimeout(() => {
        setPayload((p) => (p && !p.exiting ? { ...p, exiting: true } : p));
        timerRef.current = undefined;
      }, TOAST_AUTO_MS);
    },
    [clearTimer],
  );

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  const value = useMemo(
    () => ({ showToast, dismissToast }),
    [showToast, dismissToast],
  );

  const portal = useMemo(() => {
    if (!mounted || !payload) return null;
    void layoutTick;
    const { target, docked } = getToastMountInfo();
    const hostClass = docked
      ? `${toastHostStyles.host} ${toastHostStyles.hostDesktop}`
      : toastHostStyles.host;
    return createPortal(
      <div className={hostClass}>
        <AddToCartToast
          key={payload.id}
          message={payload.message}
          exiting={payload.exiting}
          docked={docked}
          onRequestDismiss={dismissToast}
          onExitComplete={handleExitComplete}
        />
      </div>,
      target,
    );
  }, [mounted, payload, layoutTick, dismissToast, handleExitComplete]);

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
