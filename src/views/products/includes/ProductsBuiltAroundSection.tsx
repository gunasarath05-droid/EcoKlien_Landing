"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { LuShrink, LuBlocks, LuPlug, LuCross } from "react-icons/lu";
import { images } from "@/data/images";
import { useMessages } from "@/i18n/LocaleProvider";
import { productsOverviewMessages } from "@/i18n/messages/productsOverview";

const ease = [0.16, 1, 0.3, 1] as const;

export default function ProductsBuiltAroundSection() {
  const { built: t } = useMessages(productsOverviewMessages);

  const features = [
    { ...t.features.compact, Icon: LuShrink },
    { ...t.features.modular, Icon: LuBlocks },
    { ...t.features.plugAndPlay, Icon: LuPlug },
    { ...t.features.purposeBuilt, Icon: LuCross },
  ];

  return (
    <section className="bg-white py-14 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-10 lg:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-1.5 h-1.5 bg-[#13a538] shrink-0" />
              <span className="text-[11px] font-mono uppercase tracking-[0.04em] text-[#5d6762]">{t.eyebrow}</span>
            </div>
            <h2 className="text-[26px] sm:text-[32px] lg:text-[36px] font-normal text-[#0e2a1e] tracking-[-0.01em] leading-[1.12]">
              {t.titleLines.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br className="hidden sm:block" />}
                  {i > 0 && <span className="sm:hidden"> </span>}
                  {line}
                </React.Fragment>
              ))}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
            className="lg:col-span-4 lg:col-start-9 text-[13.5px] sm:text-[14px] text-[#5d6762] leading-[1.6] lg:pb-1"
          >
            {t.intro}
          </motion.p>
        </div>

        {/* Image + feature cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease }}
            className="lg:col-span-7 relative h-[300px] sm:h-[400px] lg:h-auto lg:min-h-[460px] rounded-[18px] overflow-hidden bg-[#E4E9E3]"
          >
            <Image
              src={images.systemfamily}
              alt={t.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              // Fills the frame edge to edge, as in the design.
              className="object-cover object-center"
            />
            <span className="absolute bottom-4 start-4 sm:bottom-5 sm:start-5 z-10 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-[8px] bg-white/95 text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-[0.03em] text-[#1b2a22] shadow-sm">
              {t.imageCaption}
            </span>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:auto-rows-fr lg:min-h-[460px] gap-4 lg:gap-5">
            {features.map(({ title, description, Icon }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.08, duration: 0.55, ease }}
                className="rounded-[16px] bg-[#F0F2EE] p-6 sm:p-7 flex flex-col"
              >
                <Icon size={20} strokeWidth={1.6} className="text-[#0e2a1e] mb-5" />
                <h3 className="text-[17px] sm:text-[18px] font-normal text-[#0e2a1e] leading-snug mb-3">{title}</h3>
                <p className="text-[13px] sm:text-[13.5px] text-[#5d6762] leading-[1.6]">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
