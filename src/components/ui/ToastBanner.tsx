"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ToastBannerProps {
  message: string | null;
}

export function ToastBanner({ message }: ToastBannerProps) {
  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[10005] flex justify-center px-4"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="obsidian-pill flex items-center gap-2.5 rounded-full border-[#2dd4bf]/40 bg-[#080d1a]/92 px-4 py-2.5 text-xs font-medium text-[#f8fafc] shadow-[0_14px_36px_-10px_rgba(45,212,191,0.35)] sm:text-sm"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[#2dd4bf]"
              aria-hidden="true"
            />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
