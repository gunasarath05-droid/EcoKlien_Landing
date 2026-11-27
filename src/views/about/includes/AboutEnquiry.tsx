"use client";

import React from "react";
import Image from "next/image";
import { images } from "@/data/images";
import { useMessages } from "@/i18n/LocaleProvider";
import { aboutMessages } from "@/i18n/messages/about";
import EnquiryForm from "@/components/contact/EnquiryForm";

export default function AboutEnquiryForm() {
  const { enquiry: t } = useMessages(aboutMessages);

  return (
    <section className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Dark Green Water Texture Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden min-h-[420px] sm:min-h-[480px] h-full p-8 sm:p-12 flex flex-col justify-between text-white shadow-xl">
                {/* Background Fluid Texture */}
                <Image
                  src={images.enquiry}
                  alt={t.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/50 pointer-events-none" />

                {/* Card Top Eyebrow */}
                <div className="relative z-10 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#00A859] inline-block" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-white/80">
                    {t.cardEyebrow}
                  </span>
                </div>

                {/* Card Middle Headings */}
                <div className="relative z-10 space-y-4 my-auto py-8">
                  <h3 className="text-[32px] sm:text-[40px] font-normal text-white tracking-tight leading-[1.1]">
                    {t.cardTitleLines[0]}
                    <br />
                    {t.cardTitleLines[1]}
                  </h3>
                  <p className="text-[14px] text-white/85 leading-relaxed max-w-sm font-normal">
                    {t.cardDescription}
                  </p>
                </div>

                {/* Card Bottom Tag */}
                <div className="relative z-10 text-[10.5px] font-mono text-white/70 tracking-widest uppercase">
                  {t.cardFooterTag}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center bg-white p-2 sm:p-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="w-2 h-2 bg-[#00A859] inline-block" />
        <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5D6B62]">
          {t.eyebrow}
        </span>
      </div>

      <EnquiryForm idPrefix="about-enquiry" />
    </div>
          </div>
        </div>
      </section>
    
  );
}

