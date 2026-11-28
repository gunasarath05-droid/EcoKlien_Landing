"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { EventItem, galleryEvents } from "@/data/gallery";
import { LuArrowLeft, LuArrowUpRight, LuPlay, LuSearch, LuX } from "react-icons/lu";
import { motion } from "motion/react";
import PhotoLightboxModal, { type LightboxItem } from "./PhotoLightboxModal";
import { useMessages } from "@/i18n/LocaleProvider";
import { photoGalleryMessages, formatCount } from "@/i18n/messages/gallery";

interface PhotoGalleryGridProps {
  events?: EventItem[];
}

const pillClass = (active: boolean) =>
  `px-4 sm:px-5 py-2 rounded-full text-[12.5px] sm:text-[13px] font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
    active
      ? "bg-[#0E291E] text-white shadow-sm font-semibold"
      : "bg-[#F1F4F2] text-[#4F6055] hover:bg-[#E5ECE7] hover:text-[#18251E]"
  }`;

/** Small section heading used inside an event ("EVENT PHOTOS", "PARTICIPATION CERTIFICATES"). */
function SectionHeading({ label, count }: { label: string; count: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[#EAEFEA] pb-3">
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-[#00A859] shrink-0" />
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#5D6B62] font-medium">{label}</span>
      </div>
      <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#738479]">{count}</div>
    </div>
  );
}

/**
 * Photo gallery. "All events" shows one card per event; choosing a card (or its filter) opens that
 * event: its photos, then its participation certificates in their own row, then its video.
 */
export default function PhotoGalleryGrid({ events = galleryEvents }: PhotoGalleryGridProps) {
  const { grid: t } = useMessages(photoGalleryMessages);
  const [selectedEventId, setSelectedEventId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  // The open image set (an event's photos or its certificates) and the image being shown.
  const [lightbox, setLightbox] = useState<{ isOpen: boolean; items: LightboxItem[]; index: number }>({
    isOpen: false,
    items: [],
    index: 0,
  });
  const topRef = useRef<HTMLDivElement>(null);

  const selectedEvent = events.find((e) => e.id === selectedEventId);

  // Event cards matching the search (title, place, captions, certificates).
  const visibleEvents = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return events;
    return events.filter((ev) =>
      [
        ev.title,
        ev.location,
        ev.eyebrow,
        ev.filterLabel,
        ...ev.photos.map((p) => p.title),
        ...(ev.certificates ?? []).map((c) => c.title),
        ev.video?.title,
      ].some((text) => text?.toLowerCase().includes(query))
    );
  }, [events, searchQuery]);

  const totals = useMemo(
    () => ({
      photos: events.reduce((n, ev) => n + ev.photos.length, 0),
      certificates: events.reduce((n, ev) => n + (ev.certificates?.length ?? 0), 0),
      videos: events.reduce((n, ev) => n + (ev.video ? 1 : 0), 0),
    }),
    [events]
  );

  const selectEvent = (id: string) => {
    setSelectedEventId(id);
    setPlayingVideoId(null);
    // Bring the start of the gallery into view when switching from a card further down.
    requestAnimationFrame(() => {
      const top = topRef.current;
      if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openLightbox = (items: LightboxItem[], index: number) => setLightbox({ isOpen: true, items, index });

  const eventCounts = (ev: EventItem) =>
    [
      ev.photos.length > 0 && formatCount(t.photosCount, ev.photos.length),
      ev.certificates?.length && formatCount(t.certificatesCount, ev.certificates.length),
      ev.video && formatCount(t.videoCount, 1),
    ]
      .filter(Boolean)
      .join(" · ");

  return (
    <section className="pb-16 sm:pb-24 bg-white">
      <div ref={topRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        {/* ========================================================= */}
        {/* FILTERS (wrap onto a second line) + SEARCH & COUNT          */}
        {/* ========================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-6 border-b border-[#EAEFEA]">
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-2.5 overflow-x-auto sm:overflow-visible scrollbar-none py-1 lg:flex-1 lg:min-w-0">
            <button
              type="button"
              onClick={() => selectEvent("all")}
              aria-pressed={selectedEventId === "all"}
              className={pillClass(selectedEventId === "all")}
            >
              {t.allEvents}
            </button>
            {events.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => selectEvent(ev.id)}
                aria-pressed={selectedEventId === ev.id}
                className={pillClass(selectedEventId === ev.id)}
              >
                {ev.filterLabel || ev.title}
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
                  // Searching looks across all events.
                  if (e.target.value && selectedEventId !== "all") setSelectedEventId("all");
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
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#738479] text-end shrink-0 whitespace-nowrap">
              {selectedEvent
                ? formatCount(t.photosCount, selectedEvent.photos.length)
                : formatCount(t.eventsCount, visibleEvents.length)}
            </div>
          </div>
        </div>

        {selectedEvent ? (
          /* ======================================================= */
          /* ONE EVENT: photos, then certificates row, then video     */
          /* ======================================================= */
          <div className="pt-10 sm:pt-12 space-y-12 sm:space-y-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => selectEvent("all")}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#55645C] hover:text-[#00A859] transition-colors cursor-pointer"
                >
                  <LuArrowLeft className="w-4 h-4 rtl:-scale-x-100" />
                  <span>{t.backToAll}</span>
                </button>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00A859] shrink-0" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#5D6B62] font-medium">
                    {selectedEvent.eyebrow}
                  </span>
                </div>
                <h2 className="text-[26px] sm:text-[32px] font-medium text-[#0E291E] tracking-tight leading-tight">
                  {selectedEvent.title}
                </h2>
                <p className="text-[14px] text-[#55645C]">
                  {selectedEvent.location} · {selectedEvent.year}
                </p>
              </div>
              <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#738479] sm:text-end">
                {eventCounts(selectedEvent)}
              </div>
            </div>

            {selectedEvent.photos.length > 0 && (
              <div className="space-y-6">
                <SectionHeading label={t.eventPhotos} count={formatCount(t.photosCount, selectedEvent.photos.length)} />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {selectedEvent.photos.map((photo, photoIndex) => (
                    <motion.button
                      key={photo.id}
                      type="button"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="group space-y-3 cursor-pointer text-start"
                      onClick={() => openLightbox(selectedEvent.photos, photoIndex)}
                    >
                      <div className="relative aspect-[16/11] w-full rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#F0F3F1] border border-[#E5EBE6] shadow-xs">
                        <Image
                          src={photo.image}
                          alt={photo.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#738479]">{photo.eyebrow}</div>
                        <div className="flex items-center justify-between gap-3 text-[16px] sm:text-[17px] font-semibold text-[#0E291E] tracking-tight group-hover:text-[#00A859] transition-colors">
                          <span>{photo.title}</span>
                          <LuArrowUpRight className="w-4 h-4 shrink-0 rtl:-scale-x-100 text-[#18251E] group-hover:text-[#00A859]" />
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Certificates: their own row under the event's photos */}
            {selectedEvent.certificates && selectedEvent.certificates.length > 0 && (
              <div className="space-y-6">
                <SectionHeading
                  label={t.participationCertificates}
                  count={formatCount(t.certificatesCount, selectedEvent.certificates.length)}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {selectedEvent.certificates.map((cert, certIndex) => (
                    <button
                      key={cert.id}
                      type="button"
                      className="group space-y-3 cursor-pointer text-start"
                      onClick={() => openLightbox(selectedEvent.certificates!, certIndex)}
                    >
                      <div className="relative aspect-[16/11] w-full rounded-[18px] overflow-hidden bg-[#FAFBFA] border border-[#E3ECE6] shadow-xs">
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                          className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-103"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#738479]">{cert.eyebrow}</div>
                        <div className="text-[15px] sm:text-[16px] font-semibold text-[#0E291E] tracking-tight group-hover:text-[#00A859] transition-colors">
                          {cert.title}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedEvent.video && (
              <div className="space-y-6">
                <SectionHeading label={t.videos} count={formatCount(t.relatedVideoCount, 1)} />
                <div className="max-w-2xl space-y-4">
                  <div className="relative aspect-[16/9] w-full rounded-[20px] overflow-hidden bg-black border border-[#E5EBE6] shadow-sm group">
                    {playingVideoId === selectedEvent.video.id ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${selectedEvent.video.youtubeId}?autoplay=1&rel=0`}
                        title={selectedEvent.video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        aria-label={t.playVideo}
                        onClick={() => setPlayingVideoId(selectedEvent.video!.id)}
                        className="relative w-full h-full cursor-pointer"
                      >
                        <Image
                          src={selectedEvent.video.thumbnail}
                          alt={selectedEvent.video.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 672px"
                          className="object-cover object-center"
                        />
                        <span className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="w-14 h-10 rounded-[12px] bg-[#FF0000] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                            <LuPlay className="w-5 h-5 fill-current ms-0.5" />
                          </span>
                        </span>
                      </button>
                    )}
                  </div>
                  <a
                    href={selectedEvent.video.videoUrl || `https://youtube.com/shorts/${selectedEvent.video.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0E291E] hover:text-[#00A859] transition-colors"
                  >
                    <span>{t.watchOnYoutube}</span>
                    <LuArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                </div>
              </div>
            )}
          </div>
        ) : visibleEvents.length > 0 ? (
          /* ======================================================= */
          /* ALL EVENTS: one card per event                            */
          /* ======================================================= */
          <div className="pt-10 sm:pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {visibleEvents.map((ev, idx) => {
              const cover = ev.photos[0]?.image ?? ev.certificates?.[0]?.image;
              const coverIsCertificate = !ev.photos[0];
              return (
                <motion.button
                  key={ev.id}
                  type="button"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(idx, 6) * 0.04 }}
                  onClick={() => selectEvent(ev.id)}
                  className="group flex flex-col text-start rounded-[22px] border border-[#E5EBE6] bg-white overflow-hidden hover:border-[#00A859]/40 hover:shadow-[0_10px_30px_-14px_rgba(14,42,30,0.25)] transition-all duration-300 cursor-pointer"
                >
                  <div className={`relative aspect-[16/11] w-full overflow-hidden ${coverIsCertificate ? "bg-[#FAFBFA]" : "bg-[#F0F3F1]"}`}>
                    {cover && (
                      <Image
                        src={cover}
                        alt={ev.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                        className={`${coverIsCertificate ? "object-contain p-4" : "object-cover"} transition-transform duration-500 ease-out group-hover:scale-105`}
                      />
                    )}
                    <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-white/95 text-[10.5px] font-mono uppercase tracking-wider text-[#18251E] shadow-xs">
                      {ev.year}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
                    <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#738479] line-clamp-1">
                      {ev.location}
                    </div>
                    <h3 className="text-[18px] sm:text-[19px] font-semibold text-[#0E291E] tracking-tight leading-snug group-hover:text-[#00A859] transition-colors">
                      {ev.title}
                    </h3>
                    <div className="mt-auto pt-3 flex items-center justify-between gap-3 border-t border-[#EEF2EF]">
                      <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#738479]">{eventCounts(ev)}</span>
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0E291E] group-hover:text-[#00A859] transition-colors whitespace-nowrap">
                        {t.viewEvent}
                        <LuArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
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
                selectEvent("all");
              }}
              className="mt-3 px-5 py-2 rounded-full bg-[#0E291E] text-white text-[12.5px] font-medium hover:bg-[#00A859] transition-colors cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        )}

        {/* Bottom note & totals across all events */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-[#EAEFEA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[#738479] leading-relaxed max-w-2xl font-normal">{t.footerNote}</p>
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#738479] whitespace-nowrap">
            {[
              formatCount(t.photosCount, totals.photos),
              totals.certificates > 0 && formatCount(t.certificatesCount, totals.certificates),
              totals.videos > 0 && formatCount(t.relatedVideoCount, totals.videos),
            ]
              .filter(Boolean)
              .join(" · ")}
          </div>
        </div>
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
