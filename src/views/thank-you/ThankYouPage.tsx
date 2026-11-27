"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { LuArrowUpRight, LuCheck, LuDownload } from "react-icons/lu";
import { useMessages } from "@/i18n/LocaleProvider";
import { thankYouMessages } from "@/i18n/messages/thankYou";

interface ThankYouPageProps {
  /** Set when the visitor came from a product's brochure form. */
  brochure?: { productName: string; productSlug: string; url?: string };
}

export default function ThankYouPage({ brochure }: ThankYouPageProps) {
  const t = useMessages(thankYouMessages);
  const withProduct = (text: string) => text.replace("{product}", brochure?.productName ?? "");
  const url = brochure?.url;

  // Start the brochure download once (the ref also guards React's development double-run).
  const started = useRef(false);
  useEffect(() => {
    if (!url || started.current) return;
    started.current = true;
    const link = document.createElement("a");
    link.href = url;
    link.download = url.split("/").pop() ?? "";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, [url]);

  const message = !brochure ? t.message : url ? withProduct(t.brochureReady) : withProduct(t.brochureByEmail);

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-14 h-14 mx-auto mb-8 rounded-full bg-[#00A859] text-white flex items-center justify-center shadow-sm">
          <LuCheck className="w-7 h-7" strokeWidth={2.5} />
        </div>

        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 bg-[#00A859] shrink-0" />
          <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5D6B62]">{t.eyebrow}</span>
        </div>
        <h1 className="text-[32px] sm:text-[42px] font-medium text-[#0E291E] tracking-tight leading-[1.1] mb-5">
          {t.title}
        </h1>
        <p role="status" className="text-[15px] sm:text-[16px] text-[#55645C] leading-relaxed">
          {message}
        </p>

        {url && (
          <div className="mt-8 space-y-3">
            <p className="text-[13px] text-[#78887F]">{t.brochureReadyHint}</p>
            <a
              href={url}
              download
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#00A859] hover:bg-[#008f4c] text-white text-[14px] font-medium transition-colors shadow-sm"
            >
              <span>{t.download}</span>
              <LuDownload className="w-4 h-4" />
            </a>
          </div>
        )}

        <div className="mt-10 pt-8 border-t border-[#EAEFEA] flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {brochure && (
            <Link
              href={`/products/${brochure.productSlug}`}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0E291E] hover:text-[#00A859] transition-colors"
            >
              <span>{t.backToProduct}</span>
              <LuArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </Link>
          )}
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0E291E] hover:text-[#00A859] transition-colors"
          >
            <span>{t.exploreProducts}</span>
            <LuArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0E291E] hover:text-[#00A859] transition-colors"
          >
            <span>{t.home}</span>
            <LuArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </section>
  );
}
