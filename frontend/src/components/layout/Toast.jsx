import React from 'react';
import { useShop } from '../../context/ShopContext';

export const Toast = () => {
  const { toasts, removeToast } = useShop();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto p-4 backdrop-blur-xl border shadow-2xl flex items-center justify-between gap-4 animate-fade-in ${
            toast.type === "error"
              ? "bg-surface-container-high/95 border-error/50 text-error"
              : toast.type === "info"
              ? "bg-surface-container-high/95 border-primary/40 text-on-surface"
              : "bg-surface-container-lowest/95 border-primary-container text-on-surface"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[20px] text-primary shrink-0">
              {toast.type === "error" ? "error" : toast.type === "info" ? "info" : "verified"}
            </span>
            <span className="font-body-sm text-body-sm font-medium tracking-wide">
              {toast.message}
            </span>
          </div>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            className="text-on-surface-variant hover:text-primary transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      ))}
    </div>
  );
};
