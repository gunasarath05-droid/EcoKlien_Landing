"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { LuArrowDown } from "react-icons/lu";
import { images } from "@/data/images";
import { useMessages } from "@/i18n/LocaleProvider";
import { productsOverviewMessages } from "@/i18n/messages/productsOverview";

const ease = [0.16, 1, 0.3, 1] as const;

export default function ProductsOverviewHero() {
  const { hero: t } = useMessages(productsOverviewMessages);

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Blood-to-water splash running across the section. On wide screens (xl+) the whole image shows at
          its own proportions (2816x1536, full width) and the hero is as tall as the image; on smaller
          screens it is cropped to cover, so the splash does not run behind the title. */}
      <div className="absolute inset-0 xl:inset-auto xl:top-0 xl:left-0 xl:right-0 xl:aspect-[2816/1536] pointer-events-none">
        <Image
          src={images.bloodToWater}
          alt={t.splashAlt}
          fill
          sizes="100vw"
          priority
          className="object-cover object-[30%_center] md:object-center xl:object-top"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-28 pb-16 xl:pb-10 flex flex-col items-center text-center min-h-[560px] lg:min-h-[640px] xl:min-h-[calc(54.55vw-24px)]">
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          // One title that wraps naturally in a narrow column, as in the design.
          className="max-w-[620px] text-[28px] sm:text-[36px] lg:text-[42px] font-normal text-[#111614] tracking-[-0.01em] leading-[1.15]"
        >
          {t.titleLines.join(" ")}
        </motion.h1>

        {/* Frosted card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
          className="mt-10 sm:mt-14 w-full max-w-[560px] rounded-[18px] bg-[#EFEFEF]/60 backdrop-blur-2xl px-6 sm:px-12 pt-10 sm:pt-14 pb-9 sm:pb-11"
        >
          <div className="mx-auto max-w-[380px] space-y-4 text-[13.5px] sm:text-[14px] text-[#1b1f1d] leading-[1.6]">
            {t.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <a
            href="#configurations"
            className="mt-12 sm:mt-14 inline-flex items-center gap-8 sm:gap-10 ps-5 pe-5 py-3 sm:py-3.5 rounded-full bg-[#9C9C9C] hover:bg-[#123D30] text-white text-[13px] font-normal transition-colors duration-300 group"
          >
            <span>{t.cta}</span>
            <LuArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" strokeWidth={1.8} />
          </a>
        </motion.div>
      </div>

      {/* Divider into the next section; the water runs a little past it, as in the design */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pb-6">
        <div className="border-t border-[#D7DED5]" />
      </div>
    </section>
  );
}
