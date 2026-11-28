"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { LuDroplet, LuFlaskConical, LuTestTube, LuPipette, LuMicroscope } from "react-icons/lu";
import { images } from "@/data/images";
import { useMessages } from "@/i18n/LocaleProvider";
import { homeMessages, wasteStreamMessages } from "@/i18n/messages/home";

const ease = [0.16, 1, 0.3, 1] as const;

export default function SourcesSection() {
  const { sources: t } = useMessages(homeMessages);
  const streamNames = useMessages(wasteStreamMessages);
  // Same icons as the landing page's fluid section.
  const sources = [
    { title: streamNames.blood, Icon: LuDroplet },
    { title: streamNames.bodyFluids, Icon: LuFlaskConical },
    { title: streamNames.dialysis, Icon: LuFlaskConical },
    { title: streamNames.urine, Icon: LuTestTube },
    { title: streamNames.sputum, Icon: LuPipette },
    { title: streamNames.laboratory, Icon: LuMicroscope },
  ];

  return (
    <section id="sources" className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative lg:ps-[290px]">
          {/* Liquid splash: mostly outside the panel, its edge overlapping the panel's start side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease }}
            className="relative z-20 mx-auto -mt-6 -mb-20 w-72 sm:w-80 lg:absolute lg:m-0 lg:-top-[40px] lg:-start-4 lg:w-[400px] aspect-square pointer-events-none"
          >
            <Image
              src={images.liquid1}
              alt={t.splashAlt}
              fill
              sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 400px"
              className="object-contain drop-shadow-[0_18px_24px_rgba(60,10,10,0.16)]"
            />
          </motion.div>
          {/* Soft ground shadow under the splash */}
          <div
            aria-hidden
            className="hidden lg:block absolute start-[60px] top-[318px] w-[250px] h-5 rounded-[50%] bg-[#0e2a1e]/15 blur-lg pointer-events-none"
          />

          {/* Sage panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="relative rounded-[22px] bg-[#eef1ec] px-5 pt-20 pb-8 sm:px-10 sm:pt-20 sm:pb-12 lg:min-h-[380px] lg:pt-10 lg:pb-12 lg:ps-14 lg:pe-14"
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="w-1.5 h-1.5 bg-[#0e2a1e] shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.06em] text-[#5d6762]">{t.eyebrow}</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-10">
              <h2 className="shrink-0 lg:whitespace-nowrap text-[28px] sm:text-[34px] lg:text-[38px] font-normal text-[#0e2a1e] tracking-[-0.01em] leading-[1.08]">
                {t.titleLines.map((line, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </h2>
              <p className="text-[13px] sm:text-[14px] text-[#5d6762] leading-[1.6] max-w-[380px] lg:pb-2">
                {t.description}
              </p>
            </div>

            {/* Chips: wrap naturally; the last one stretches to close its row */}
            <ul className="mt-8 lg:mt-9 flex flex-wrap gap-3 sm:gap-4">
              {sources.map((src, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: 0.15 + idx * 0.05, ease }}
                  className={`w-full sm:w-auto sm:min-w-[200px] flex items-center justify-between gap-10 rounded-[8px] bg-white px-5 py-3 shadow-[0_1px_2px_rgba(14,42,30,0.04)] ${
                    idx === sources.length - 1 ? "sm:grow" : ""
                  }`}
                >
                  <src.Icon className="w-[18px] h-[18px] shrink-0 text-[#3d4a43]" strokeWidth={1.6} />
                  <span className="text-[14px] sm:text-[15px] text-[#0e2a1e] text-end">{src.title}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
