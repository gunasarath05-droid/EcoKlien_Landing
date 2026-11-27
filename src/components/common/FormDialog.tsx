"use client";

import React, { useEffect, useId, useRef } from "react";
import { LuX } from "react-icons/lu";

interface FormDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  closeLabel: string;
  children: React.ReactNode;
}

/**
 * Pop-up shell for forms (Buy now, brochure download). A native <dialog> shown with showModal()
 * keeps focus inside, closes on Escape and hides the page behind it from screen readers; focus
 * returns to the button that opened it when it closes.
 */
export default function FormDialog({ open, onClose, title, description, closeLabel, children }: FormDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    // The page behind should not scroll while the pop-up is open.
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      // Escape fires "close" (via "cancel"); keep the parent's state in step.
      onClose={onClose}
      // A click on the dimmed backdrop lands on the <dialog> element itself.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      // Lenis smooth scrolling would otherwise swallow wheel scrolling inside the pop-up.
      data-lenis-prevent
      className="m-auto w-[calc(100%-32px)] max-w-[560px] max-h-[calc(100dvh-32px)] overflow-y-auto overscroll-contain rounded-[24px] bg-white p-0 text-start shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="space-y-2">
            <h2 id={titleId} className="text-[22px] sm:text-[26px] font-medium text-[#0E291E] tracking-tight leading-tight">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="text-[14px] text-[#55645C] leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="shrink-0 -mt-1 -me-2 w-9 h-9 rounded-full flex items-center justify-center text-[#55645C] hover:text-[#0E291E] hover:bg-[#F2F5F0] transition-colors cursor-pointer"
          >
            <LuX className="w-5 h-5" />
          </button>
        </div>

        {children}
      </div>
    </dialog>
  );
}
