"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import { motion, AnimatePresence } from "motion/react";
import { useLocale, useMessages } from "@/i18n/LocaleProvider";
import { galleryLightboxMessages } from "@/i18n/messages/gallery";
import { localeMeta } from "@/i18n/config";
import { useScrollLock } from "@/components/scrollLock";

export interface LightboxItem {
  image: string;
  title?: string;
  eyebrow?: string;
}

interface PhotoLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Single image (used when `items` is not given). */
  imageSrc?: string;
  title?: string;
  eyebrow?: string;
  /** A set of images to step through with the ‹ › buttons, arrow keys or a swipe. */
  items?: LightboxItem[];
  index?: number;
  onIndexChange?: (index: number) => void;
}

export default function PhotoLightboxModal({
  isOpen,
  onClose,
  imageSrc,
  title,
  eyebrow,
  items,
  index = 0,
  onIndexChange,
}: PhotoLightboxModalProps) {
  const t = useMessages(galleryLightboxMessages);
  const { locale } = useLocale();
  const rtl = localeMeta[locale].dir === "rtl";

  const hasSet = !!items && items.length > 1 && !!onIndexChange;
  const current: LightboxItem | undefined = items ? items[index] : imageSrc ? { image: imageSrc, title, eyebrow } : undefined;

  // Wraps around at both ends.
  const step = useCallback(
    (delta: number) => {
      if (!hasSet) return;
      onIndexChange!((index + delta + items!.length) % items!.length);
    },
    [hasSet, index, items, onIndexChange]
  );

  // The page behind must not scroll while the viewer is open.
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Arrow keys follow the reading direction: in Arabic the left arrow moves forward.
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, step, rtl]);

  // Swipe left/right on touch screens.
  const touchStartX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    const forward = dx < 0 !== rtl; // swiping left goes forward (right in Arabic)
    step(forward ? 1 : -1);
  };

  if (!current) return null;

  const arrowClass =
    "absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-[#0E291E] flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A859]";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={current.title || t.fallbackTitle}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md overscroll-contain"
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-[#0A1712] shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header: caption, position in the set, close */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#0A1712] border-b border-white/10 text-white">
              <div className="min-w-0">
                {current.eyebrow && (
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#00A859] truncate">
                    {current.eyebrow}
                  </div>
                )}
                <div className="text-[13.5px] font-medium tracking-tight text-white/90 truncate">
                  {current.title || t.fallbackTitle}
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {hasSet && (
                  <span className="text-[11px] font-mono tracking-wider text-white/60 tabular-nums" aria-live="polite">
                    <span dir="ltr">
                      {index + 1} / {items!.length}
                    </span>
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label={t.close}
                >
                  <LuX className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Image with ‹ › on either side */}
            <div
              className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-[#050D0A] select-none"
              onTouchStart={hasSet ? onTouchStart : undefined}
              onTouchEnd={hasSet ? onTouchEnd : undefined}
            >
              <Image
                key={current.image}
                src={current.image}
                alt={current.title || t.fallbackAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-contain p-2"
                priority
              />
              {hasSet && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={t.previous}
                    className={`${arrowClass} start-3 sm:start-4`}
                  >
                    <LuChevronLeft className="w-6 h-6 rtl:-scale-x-100" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={t.next}
                    className={`${arrowClass} end-3 sm:end-4`}
                  >
                    <LuChevronRight className="w-6 h-6 rtl:-scale-x-100" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
