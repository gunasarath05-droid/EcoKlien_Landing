"use client";

import React from "react";
import Image from "next/image";
import { ProductDetail, defaultProduct } from "@/data/products";
import { images } from "@/data/images";
import { LuHospital, LuFlaskConical, LuMicroscope, LuPipette, LuTestTube, LuDroplet } from "react-icons/lu";
import { motion } from "motion/react";
import { useMessages } from "@/i18n/LocaleProvider";
import { productMessages } from "@/i18n/messages/products";

interface ProductTreatmentFlowSectionProps {
  closerSection?: ProductDetail["closerSection"];
  fluidsSection?: ProductDetail["fluidsSection"];
}

const ease = [0.16, 1, 0.3, 1] as const;

/** "A. B. C." -> ["A. B.", "C."]: the closing sentence gets its own paragraph, as in the design. */
function splitLastSentence(text: string): string[] {
  const sentences = text.split(/(?<=[.!?؟])\s+(?=\S)/);
  return sentences.length > 1 ? [sentences.slice(0, -1).join(" "), sentences[sentences.length - 1]] : [text];
}

export default function ProductTreatmentFlowSection({
  closerSection = defaultProduct.closerSection,
  fluidsSection = defaultProduct.fluidsSection,
}: ProductTreatmentFlowSectionProps) {
  const t = useMessages(productMessages).flow;

  // Positions are relative to the fluid image's box (the splash fills ~71% of it, centred),
  // placed so every badge overlaps the splash's edge.
  // "dark" badges sit on the dark band, "light" ones on white.
  const streamBadges = [
    { id: "lab", title: t.streams.lab, icon: LuMicroscope, dark: true, position: "top-[15%] start-[1%]" },
    { id: "dialysis", title: t.streams.dialysis, icon: LuFlaskConical, dark: true, position: "top-[23%] start-[70%]" },
    { id: "sputum", title: t.streams.sputum, icon: LuPipette, dark: false, position: "top-[48%] start-[-8%]" },
    { id: "urine", title: t.streams.urine, icon: LuTestTube, dark: false, position: "top-[46%] start-[78%]" },
    { id: "fluids", title: t.streams.fluids, icon: LuFlaskConical, dark: false, position: "top-[67%] start-[60%]" },
    { id: "blood", title: t.streams.blood, icon: LuDroplet, dark: false, position: "top-[78%] start-[18%]" },
  ];

  // Same floating card style as the landing page's fluid section.
  const badgeClass = (dark: boolean) =>
    `flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2 sm:py-3 rounded-xl text-[13px] sm:text-[16px] lg:text-lg font-medium whitespace-nowrap shadow-sm backdrop-blur-lg border border-white/15 bg-[#C2C2C2]/10 ${
      dark ? "text-white" : "text-[#18251E]"
    }`;

  return (
    <section className="relative w-full bg-white overflow-hidden">
      <div className="relative">
        {/* Dark fluid background: runs from the top to about the middle of the splash image */}
        <div className="absolute inset-x-0 top-0 bottom-[170px] sm:bottom-[275px] lg:bottom-[315px] z-0 pointer-events-none">
          <Image src={images.enquiry} alt={t.backgroundAlt} fill sizes="100vw" className="object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061912]/90 via-[#061912]/20 to-[#061912]/45" />
        </div>

        {/* ===================================================== */}
        {/* PART 1: THE APPROACH                                    */}
        {/* ===================================================== */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-20 sm:pb-28 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-12 sm:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="lg:col-span-6"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-1.5 h-1.5 bg-[#13a538] shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-[0.04em] text-white/70">{closerSection.eyebrow}</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-normal text-white tracking-[-0.01em] leading-[1.12]">
                {closerSection.headingLeft}
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="lg:col-span-6 lg:pt-9 space-y-3"
            >
              {splitLastSentence(closerSection.headingRight).map((para, i) => (
                <p key={i} className="text-[14px] sm:text-[15px] text-white/85 leading-relaxed font-normal">
                  {para}
                </p>
              ))}
            </motion.div>
          </div>

          {/* Glass panel with the four step cards */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease }}
            className="rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 sm:p-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {closerSection.steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  className="rounded-[14px] bg-[#04110C]/70 p-5 sm:p-6 min-h-[170px]"
                >
                  <LuHospital className="w-6 h-6 text-[#13C062] mb-4" strokeWidth={1.5} />
                  <h3 className="text-[17px] sm:text-[18px] font-normal text-white leading-snug mb-3">{step.title}</h3>
                  <p className="text-[13px] sm:text-[13.5px] text-white/75 leading-relaxed font-normal">{step.description}</p>
                </motion.div>
              ))}
            </div>
            {closerSection.footerNote && (
              <p className="mt-4 text-[13px] sm:text-[13.5px] text-white/85 font-medium leading-relaxed">
                {closerSection.footerNote}
              </p>
            )}
          </motion.div>
        </div>

        {/* ===================================================== */}
        {/* PART 2: FROM BLOOD TO BODY FLUIDS                       */}
        {/* ===================================================== */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2.5 mb-4"
          >
            <span className="w-1.5 h-1.5 bg-[#13a538] shrink-0" />
            <span className="text-[11px] font-mono uppercase tracking-[0.04em] text-white/70">{fluidsSection.eyebrow}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="relative z-30 text-[28px] sm:text-[34px] lg:text-[38px] font-normal text-white tracking-[-0.01em] leading-[1.12]"
          >
            {t.fluidsHeadingLines[0]}
            <br />
            {t.fluidsHeadingLines[1]}
          </motion.h2>

          {/* Splash image with floating badges; it starts just under the heading */}
          <div className="relative mx-auto -mt-10 sm:-mt-14 aspect-square w-[340px] sm:w-[540px] lg:w-[620px] max-w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease }}
              className="absolute inset-0"
            >
              <Image
                src={fluidsSection.fluidImage || images.liquid1}
                alt={t.fluidAlt}
                fill
                sizes="(max-width: 640px) 380px, 620px"
                className="object-contain drop-shadow-2xl"
              />
            </motion.div>

            {/* Badges around the splash (tablet and up) */}
            {streamBadges.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + idx * 0.08, duration: 0.5, ease }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                  className={`hidden sm:flex absolute z-20 cursor-default ${badge.position}`}
                >
                  <div className={badgeClass(badge.dark)}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" strokeWidth={1.6} />
                    <span>{badge.title}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Phones: the same streams as a simple list under the splash */}
      <div className="sm:hidden relative z-10 px-4 mt-8 flex flex-wrap justify-center gap-2">
        {streamBadges.map((badge) => {
          const Icon = badge.icon;
          return (
            <div
              key={badge.id}
              className="flex items-center gap-2 px-3 py-2 rounded-[6px] bg-[#F2F5F0] border border-[#E1E8E3] text-[13px] text-[#18251E]"
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} />
              <span>{badge.title}</span>
            </div>
          );
        })}
      </div>

      {/* Note on white, with a soft shadow under it */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-xl mx-auto px-4 pt-10 sm:pt-12 pb-16 sm:pb-24 text-center"
      >
        <p className="text-[13px] sm:text-[13.5px] text-[#1b2a22] leading-relaxed font-normal">{fluidsSection.footerText}</p>
        <div aria-hidden="true" className="mx-auto mt-5 h-5 w-4/5 rounded-[50%] bg-black/10 blur-xl" />
      </motion.div>
    </section>
  );
}
