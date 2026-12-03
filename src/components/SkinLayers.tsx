"use client";

import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import type { Zone } from "@/lib/content";

type Props = {
  active?: Zone | null;
  /** Build the layers in one by one on first render (used in the hero) */
  animateIn?: boolean;
  /** Outline colour for the active zone */
  highlight?: string;
  className?: string;
};

function Layer({
  zone, order, active, animateIn, children,
}: { zone: Zone | "base"; order: number; active?: Zone | null; animateIn?: boolean; children: ReactNode }) {
  const dimmed = active && zone !== "base" && active !== zone;
  return (
    <motion.g
      initial={animateIn ? { opacity: 0, y: 18 } : false}
      animate={{ opacity: dimmed ? 0.35 : 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: animateIn ? order * 0.18 : 0 }}
    >
      {children}
    </motion.g>
  );
}

export default function SkinLayers({ active = null, animateIn = false, highlight = "#029592", className }: Props) {
  const ring = (z: Zone) => (active === z ? { stroke: highlight, strokeWidth: 3.5 } : {});

  return (
    <MotionConfig reducedMotion="user">
      <svg
        viewBox="0 0 400 480"
        className={className}
        role="img"
        aria-label="Cross-section of skin showing the epidermis, dermis, a hair follicle and a sweat gland"
      >
        {/* Hypodermis */}
        <Layer zone="base" order={0} active={active} animateIn={animateIn}>
          <path d="M0 320 C80 330 160 312 240 324 S350 318 400 322 V480 H0 Z" fill="var(--color-skin-fat)" />
          {[[60,392,26],[132,424,22],[212,388,28],[292,428,24],[352,384,22],[40,452,16],[250,462,14]].map(([x,y,r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="var(--color-skin-fat-cell)" stroke="#EBCB8E" strokeWidth="1.5" />
          ))}
        </Layer>

        {/* Dermis */}
        <Layer zone="dermis" order={1} active={active} animateIn={animateIn}>
          <path
            d="M0 128 C90 138 150 116 230 126 S350 134 400 124 V326 C330 318 250 332 180 322 S60 330 0 324 Z"
            fill="var(--color-skin-dermis)" {...ring("dermis")}
          />
          {/* sweat gland and duct */}
          <path d="M96 272 C96 220 112 180 100 130 C94 108 104 90 98 74" fill="none" stroke="#B4533B" strokeWidth="2.5" />
          <path d="M82 288 C82 268 112 268 112 288 C112 302 90 302 90 290 C90 282 102 282 102 290"
            fill="#F4C4B3" stroke="#B4533B" strokeWidth="3" strokeLinecap="round" />
          {/* collagen fibres */}
          <path d="M280 220 C310 200 330 250 360 230" fill="none" stroke="#F6D2C3" strokeWidth="3" strokeLinecap="round" />
          <path d="M290 270 C320 250 340 300 370 280" fill="none" stroke="#F6D2C3" strokeWidth="3" strokeLinecap="round" />
        </Layer>

        {/* Epidermis */}
        <Layer zone="surface" order={2} active={active} animateIn={animateIn}>
          <path
            d="M0 78 C30 66 55 86 90 76 S150 64 190 78 S270 90 310 76 S370 66 400 76 V132 C340 140 280 120 220 130 S80 142 0 132 Z"
            fill="var(--color-skin-epidermis)" {...ring("surface")}
          />
          {[[34,118],[78,122],[150,118],[262,114],[320,118],[372,112]].map(([x,y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#B5714F" />
          ))}
        </Layer>

        {/* Hair follicle, shaft, sebaceous gland */}
        <Layer zone="follicle" order={3} active={active} animateIn={animateIn}>
          <path d="M188 84 C188 150 186 210 190 246 H210 C214 210 212 150 212 84 Z" fill="var(--color-skin-deep)" {...ring("follicle")} />
          <ellipse cx="240" cy="172" rx="18" ry="26" fill="#F7E6A6" stroke="#E2C86A" strokeWidth="1.5" />
          <circle cx="200" cy="256" r="20" fill="var(--color-skin-deep)" />
          <circle cx="200" cy="262" r="8" fill="#C9705A" />
          <path d="M200 252 V74 C200 50 210 30 202 4" fill="none" stroke="#2B1D1A" strokeWidth="6" strokeLinecap="round" />
        </Layer>
      </svg>
    </MotionConfig>
  );
}
