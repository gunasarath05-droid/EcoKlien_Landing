"use client";

import React from "react";
import Image from "next/image";
import { images } from "@/data/images";
import { LuShrink, LuBlocks, LuPlug } from "react-icons/lu";
import { motion } from "motion/react";
import { useMessages } from "@/i18n/LocaleProvider";
import { productGalleryMessages } from "@/i18n/messages/gallery";

const ease = [0.16, 1, 0.3, 1] as const;

// Left: the system family shot; right: the point-of-source sink shot.
// Interim images until the final photos for this section are supplied.
const FAMILY_IMAGE = images.heroAdvancedTreatmentCabinet;
const SINK_IMAGE = images.bloodToWater;

export default function ProductGalleryTechSection() {
  const { tech } = useMessages(productGalleryMessages);
  const features = [
    { icon: LuShrink, ...tech.features.compact },
    { icon: LuBlocks, ...tech.features.modular },
    { icon: LuPlug, ...tech.features.plugAndPlay },
  ];

  return (
    <section>
      {/* ===================================================== */}
      {/* Tinted band: heading + system family / sink photos     */}
      {/* ===================================================== */}
      <div className="bg-[#F0F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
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
                <span className="text-[11px] font-mono uppercase tracking-[0.04em] text-[#5d6762]">{tech.eyebrow}</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-normal text-[#0e2a1e] tracking-[-0.01em] leading-[1.1]">
                {tech.titleLine1}
                <br />
                {tech.titleLine2}
              </h2>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.15, ease }}
              className="lg:col-span-5 lg:pb-2 text-[14px] sm:text-[15px] text-[#5d6762] leading-[1.6] font-normal max-w-[420px]"
            >
              {tech.description}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* System family */}
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease }}
              className="lg:col-span-7"
            >
              <div className="relative w-full h-[280px] sm:h-[380px] lg:h-[460px] rounded-[20px] overflow-hidden bg-[#E4E9E3]">
                <Image
                  src={FAMILY_IMAGE}
                  alt={tech.familyAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover object-center"
                />
                <div className="absolute bottom-4 start-4 sm:bottom-5 sm:start-5 bg-white/95 rounded-[10px] px-3.5 py-2 sm:px-4 sm:py-2.5 shadow-sm">
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.03em] text-[#1b2a22] font-medium">
                    {tech.familyBadge}
                  </span>
                </div>
              </div>
              <figcaption className="mt-4 text-[10.5px] font-mono uppercase tracking-[0.06em] text-[#5d6762]">
                {tech.familyCaption}
              </figcaption>
            </motion.figure>

            {/* Point-of-source collection */}
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="lg:col-span-5"
            >
              <div className="relative w-full h-[280px] sm:h-[380px] lg:h-[460px] rounded-[20px] overflow-hidden bg-[#E4E9E3]">
                <Image
                  src={SINK_IMAGE}
                  alt={tech.sinkAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-4 text-[10.5px] font-mono uppercase tracking-[0.06em] text-[#5d6762]">
                {tech.sinkCaption}
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>

      {/* ===================================================== */}
      {/* White band: three features with a rule above each      */}
      {/* ===================================================== */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-10">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: idx * 0.08, duration: 0.55, ease }}
                  className="border-t border-[#DCE3DD] pt-6"
                >
                  <Icon className="w-5 h-5 mb-5 text-[#0e2a1e]" strokeWidth={1.6} />
                  <h3 className="text-[18px] sm:text-[20px] font-normal text-[#0e2a1e] mb-3 leading-[1.2]">{feat.title}</h3>
                  <p className="text-[14px] sm:text-[15px] text-[#5d6762] leading-[1.6] font-normal max-w-[340px]">
                    {feat.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
