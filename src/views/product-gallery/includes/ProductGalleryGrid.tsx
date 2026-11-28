"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductGalleryItem, ProductViewItem, productGalleryItems } from "@/data/gallery";
import { LuArrowUpRight, LuSearch, LuX, LuMaximize2 } from "react-icons/lu";
import { motion } from "motion/react";
import PhotoLightboxModal, { type LightboxItem } from "@/views/photo-gallery/includes/PhotoLightboxModal";
import { useMessages } from "@/i18n/LocaleProvider";
import { productGalleryMessages, formatCount } from "@/i18n/messages/gallery";

interface ProductGalleryGridProps {
  items?: ProductGalleryItem[];
}

const pillClass = (active: boolean) =>
  `px-4 sm:px-5 py-2 rounded-full text-[12.5px] sm:text-[13px] font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
    active
      ? "bg-[#0E291E] text-white shadow-sm font-semibold"
      : "bg-[#F1F4F2] text-[#4F6055] hover:bg-[#E5ECE7] hover:text-[#18251E]"
  }`;

/**
 * Product gallery. "All products" shows one card per product; choosing a card (or its filter) opens
 * that product's photos, which step through in the viewer with ‹ ›.
 */
export default function ProductGalleryGrid({ items = productGalleryItems }: ProductGalleryGridProps) {
  const { grid: t } = useMessages(productGalleryMessages);
  const [selectedProductId, setSelectedProductId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [lightbox, setLightbox] = useState<{ isOpen: boolean; items: LightboxItem[]; index: number }>({
    isOpen: false,
    items: [],
    index: 0,
  });
  const topRef = useRef<HTMLDivElement>(null);

  const selectedProduct = items.find((p) => p.id === selectedProductId);

  // Product cards matching the search (name, subtitle, description, photo captions).
  const visibleProducts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return items;
    return items.filter((product) =>
      [
        product.title,
        product.subtitle,
        product.description,
        product.designedFor,
        product.filterLabel,
        ...product.views.flatMap((v) => [v.title, v.viewTag, v.description]),
      ].some((text) => text?.toLowerCase().includes(query))
    );
  }, [items, searchQuery]);

  const selectProduct = (id: string) => {
    setSelectedProductId(id);
    // Bring the start of the gallery into view when switching from a card further down.
    requestAnimationFrame(() => {
      const top = topRef.current;
      if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openLightbox = (views: ProductViewItem[], index: number) =>
    setLightbox({
      isOpen: true,
      items: views.map((view) => ({
        image: view.image,
        title: view.title,
        eyebrow: `ECOKLIEN / ${view.viewTag.toUpperCase()}`,
      })),
      index,
    });

  return (
    <section className="pb-16 sm:pb-24 bg-white">
      <div ref={topRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        {/* ========================================================= */}
        {/* FILTERS + SEARCH                                            */}
        {/* ========================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-6 border-b border-[#EAEFEA]">
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-2.5 overflow-x-auto sm:overflow-visible scrollbar-none py-1 lg:flex-1 lg:min-w-0">
            <button
              type="button"
              onClick={() => selectProduct("all")}
              aria-pressed={selectedProductId === "all"}
              className={pillClass(selectedProductId === "all")}
            >
              {t.allProducts}
            </button>
            {items.map((prod) => (
              <button
                key={prod.id}
                type="button"
                onClick={() => selectProduct(prod.id)}
                aria-pressed={selectedProductId === prod.id}
                className={pillClass(selectedProductId === prod.id)}
              >
                {prod.filterLabel || prod.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 lg:gap-6 justify-between lg:justify-end shrink-0 py-1">
            <div className="relative w-full sm:w-[260px]">
              <LuSearch className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#738479]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  // Searching looks across all products.
                  if (e.target.value && selectedProductId !== "all") setSelectedProductId("all");
                }}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full ps-9 pe-8 py-2 rounded-full bg-[#F5F7F5] border border-[#E3ECE6] text-[12.5px] text-[#18251E] placeholder-[#738479] focus:outline-none focus:border-[#00A859] focus:bg-white transition-all [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-[#738479] hover:text-[#18251E] cursor-pointer"
                  aria-label={t.clearSearch}
                >
                  <LuX className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            {/* Number of products in the overview; an open product shows its count in its heading. */}
            {!selectedProduct && (
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#738479] text-end shrink-0 whitespace-nowrap">
                {formatCount(t.configurationsCount, visibleProducts.length)}
              </div>
            )}
          </div>
        </div>

        {selectedProduct ? (
          /* ======================================================= */
          /* ONE PRODUCT: header + its photos                         */
          /* ======================================================= */
          <div className="pt-10 sm:pt-12 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00A859] shrink-0" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#5D6B62] font-medium">
                    ECOKLIEN · {selectedProduct.subtitle.toUpperCase()}
                  </span>
                </div>
                <h2 className="text-[26px] sm:text-[32px] font-medium text-[#0E291E] tracking-tight leading-tight">
                  {selectedProduct.title}
                </h2>
                <p className="text-[14px] text-[#55645C] leading-relaxed">{selectedProduct.description}</p>
              </div>
              <Link
                href={selectedProduct.link}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0E291E] hover:text-[#00A859] transition-colors group shrink-0"
              >
                <span>{t.viewSpecs}</span>
                <LuArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#EAEFEA] pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00A859] shrink-0" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#5D6B62] font-medium">
                    {t.productPhotos}
                  </span>
                </div>
                <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#738479]">
                  {formatCount(t.systemViewsCount, selectedProduct.views.length)}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {selectedProduct.views.map((view, viewIndex) => (
                  <motion.button
                    key={view.id}
                    type="button"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group flex flex-col space-y-3 cursor-pointer text-start"
                    onClick={() => openLightbox(selectedProduct.views, viewIndex)}
                  >
                    <div className="relative aspect-[16/11] w-full rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#FAFBFA] border border-[#E3ECE6] shadow-xs">
                      <Image
                        src={view.image}
                        alt={view.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                        // Shown whole (product cut-outs and photos alike), never cropped.
                        className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute top-3 start-3 bg-white/95 px-2.5 py-1 rounded-full text-[9.5px] font-mono uppercase tracking-wider text-[#18251E] font-medium border border-[#E0E7E2] shadow-xs">
                        {view.viewTag}
                      </span>
                      <span className="absolute bottom-3 end-3 w-8 h-8 rounded-full bg-white/90 text-[#18251E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                        <LuMaximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-3 text-[15.5px] sm:text-[16.5px] font-semibold text-[#0E291E] tracking-tight group-hover:text-[#00A859] transition-colors">
                        <span>{view.title}</span>
                        <LuArrowUpRight className="w-4 h-4 shrink-0 rtl:-scale-x-100 text-[#738479] group-hover:text-[#00A859]" />
                      </div>
                      {view.description && (
                        <p className="text-[12.5px] text-[#55645C] leading-relaxed line-clamp-2">{view.description}</p>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        ) : visibleProducts.length > 0 ? (
          /* ======================================================= */
          /* ALL PRODUCTS: one card per product                        */
          /* ======================================================= */
          <div className="pt-10 sm:pt-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 lg:gap-x-8">
              {visibleProducts.map((product, idx) => (
                <motion.button
                  key={product.id}
                  type="button"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => selectProduct(product.id)}
                  className="group flex flex-col text-start cursor-pointer"
                >
                  <div className="relative aspect-square w-full rounded-[22px] overflow-hidden bg-[#10241B]">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-6 text-[22px] sm:text-[24px] font-normal text-[#0E291E] tracking-[-0.01em] leading-[1.15] group-hover:text-[#00A859] transition-colors">
                    {product.title}
                  </h3>
                  <div className="mt-3 text-[11.5px] font-mono text-[#13A538]">{product.subtitle}</div>
                  <p className="mt-3 text-[14px] sm:text-[15px] text-[#5d6762] leading-[1.6]">{product.description}</p>
                  <div className="mt-5 pt-4 border-t border-[#E3E8E5] w-full">
                    <div className="text-[10.5px] font-mono uppercase tracking-[0.06em] text-[#738479]">{t.designedFor}</div>
                    <div className="mt-3 text-[13px] text-[#5d6762]">{product.designedFor.replace(/\s*•\s*/g, " · ")}</div>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-3 text-[14px] text-[#0E291E] group-hover:text-[#00A859] transition-colors">
                    {t.viewPhotos}
                    <LuArrowUpRight className="w-5 h-5 rtl:-scale-x-100" strokeWidth={1.6} />
                  </span>
                </motion.button>
              ))}
            </div>
            <p className="mt-12 text-[12.5px] text-[#738479] leading-relaxed">{t.cardsNote}</p>
          </div>
        ) : (
          /* Empty search state */
          <div className="py-20 text-center space-y-3">
            <p className="text-[16px] text-[#0E291E] font-medium">{t.noResults.replace("{query}", searchQuery)}</p>
            <p className="text-[13px] text-[#738479]">{t.noResultsHint}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                selectProduct("all");
              }}
              className="mt-3 px-5 py-2 rounded-full bg-[#0E291E] text-white text-[12.5px] font-medium hover:bg-[#00A859] transition-colors cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        )}

        {/* Note about the product photos: only with an open product (the overview has its own note under the cards) */}
        {selectedProduct && (
          <div className="mt-16 sm:mt-20 pt-8 border-t border-[#EAEFEA]">
            <p className="text-[12px] text-[#738479] leading-relaxed font-normal">{t.footerNote}</p>
          </div>
        )}
      </div>

      <PhotoLightboxModal
        isOpen={lightbox.isOpen}
        onClose={() => setLightbox((prev) => ({ ...prev, isOpen: false }))}
        items={lightbox.items}
        index={lightbox.index}
        onIndexChange={(index) => setLightbox((prev) => ({ ...prev, index }))}
      />
    </section>
  );
}
