"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FlaskConical, Minimize2 } from "lucide-react";
import { images } from "@/data/images";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "motion/react";
import { useMessages } from "@/i18n/LocaleProvider";
import { landingMessages } from "@/i18n/messages/landing";
import BuyNowDialog from "./BuyNowDialog";

export default function LandingHeroSection() {
  const { hero } = useMessages(landingMessages);
  const [buyOpen, setBuyOpen] = useState(false);
  const [buyFormKey, setBuyFormKey] = useState(0);
  const highlights = [
    {
      title: hero.highlights.noChemicals,
      icon: (
        <FlaskConical className="w-5 h-5 text-white/90" strokeWidth={1.8} />
      ),
    },
    {
      title: hero.highlights.lowSludge,
      icon: <Minimize2 className="w-5 h-5 text-white/90" strokeWidth={2} />,
    },
    {
      title: hero.highlights.microbeFree,
      icon: <Minimize2 className="w-5 h-5 text-white/90" strokeWidth={2} />,
    },
    {
      title: hero.highlights.noOdor,
      icon: <Minimize2 className="w-5 h-5 text-white/90" strokeWidth={2} />,
    },
  ];

  return (
    <section className="relative min-h-[94vh] flex flex-col justify-between overflow-hidden bg-[#0A1B14] text-white">
      {/* Full Background Laboratory Photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src={images.landingHero}
          alt={hero.imageAlt}
          fill
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 sm:bg-black/50 md:bg-black/0  md:bg-gradient-to-r md:rtl:bg-gradient-to-l md:from-black/50 md:via-black/10 md:to-black/0" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-10 sm:pb-12 flex-1 flex flex-col justify-center w-full">
        <div className="max-w-2xl">
          {/* Eyebrow Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5 mb-8 sm:mb-12"
          >
            <span className="w-1.5 h-1.5 bg-[#13a538] shrink-0" />
            <span className="text-[11px] font-mono uppercase tracking-[0.04em] text-white/75">
              {hero.eyebrow}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[34px] sm:text-[44px] lg:text-[50px] font-semibold text-white tracking-[-0.01em] leading-[1.0] sm:leading-[0.95] max-w-[440px] mb-5 sm:mb-6"
          >
            {hero.titleLines.map((line, i) => (
              <React.Fragment key={i}>
                {i > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[17px] sm:text-[19px] font-normal text-white mb-8 sm:mb-12"
          >
            {hero.subtitle}
          </motion.p>

          {/* Body Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-[14px] sm:text-[15px] text-white/90 leading-[1.55] max-w-[440px] font-normal mb-8 sm:mb-12"
          >
            {hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-6 sm:gap-7"
          >
            {/* Buy now button with diagonal arrow: opens the purchase enquiry pop-up */}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setBuyFormKey((k) => k + 1);
                setBuyOpen(true);
              }}
              className="inline-flex items-center justify-center gap-5 sm:gap-6 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#0a9a3a] hover:bg-[#088231] text-white font-medium text-[14px] transition-all duration-300 shadow-lg hover:shadow-xl group cursor-pointer"
            >
              <span>{hero.buyNow}</span>
              <FaArrowRight className="w-3.5 h-3.5 -rotate-[45deg] group-hover:rotate-0 rtl:-scale-x-100 rtl:rotate-[45deg] rtl:group-hover:rotate-0 transition-all duration-300 ease-in-out" />
            </button>

            {/* Get a quote link with underline */}
            <Link
              href="/contact"
              className="text-[14px] text-white/85 underline underline-offset-4 decoration-white/50 hover:text-white transition-colors"
            >
              {hero.getQuote}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom 4 Feature Cards with Staggered Scroll Animation */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-20 w-full">
        <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: idx * 0.1,
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="inline-flex items-center gap-3 sm:gap-8 px-5 sm:px-10 py-3.5 sm:py-6 rounded-[12px] text-[14px] sm:text-[16px] font-normal text-white bg-black/30 border border-white/[0.25] inset-shadow-sm inset-shadow-white/15  backdrop-blur-md cursor-default whitespace-nowrap"
            >
              <div className="shrink-0">{item.icon}</div>
              <span className="tracking-tight font-normal">{item.title}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <BuyNowDialog open={buyOpen} onClose={() => setBuyOpen(false)} formKey={buyFormKey} />
    </section>
  );
}
