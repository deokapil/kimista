"use client";

import React from "react";

type FocusArea = {
  title: string;
  icon: React.ReactNode;
};

const iconProps = {
  viewBox: "0 0 64 64",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  className: "h-12 w-12 md:h-14 md:w-14",
};

const FocusIcons = {
  neurodevelopment: (
    <svg {...iconProps}>
      <path
        d="M25 51c-7-3-12-10-12-18V20c0-8 7-14 15-14h8c8 0 15 6 15 14v13c0 7-4 13-10 16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M24 42c-2-3-3-6-3-10 0-8 6-14 14-14s14 6 14 14c0 5-2 9-6 12"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="28" cy="29" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="38" cy="26" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="42" cy="35" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="31" cy="38" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M30 29l6-3M30 31l0 5M39 28l2 5M33 38l7-3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M31 51v7M31 58h9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),

  autism: (
    <svg {...iconProps}>
      <path
        d="M31 53c-8-2-14-10-14-20V20c0-8 6-14 14-14 9 0 15 7 15 16v12c0 7-4 13-10 16"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M27 20c-4 4-5 10-2 14 2 3 6 4 10 2 3-2 4-6 2-9-2-3-6-4-9-2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="26" cy="30" r="2" stroke="currentColor" />
      <circle cx="38" cy="28" r="2" stroke="currentColor" />
      <circle cx="34" cy="39" r="2" stroke="currentColor" />
      <path
        d="M18 27c-4-2-7-1-9 2M45 21c4-3 7-2 9 1M20 39c-4 1-6 4-5 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),

  adhd: (
    <svg {...iconProps}>
      <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="18" r="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="47" cy="18" r="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="46" r="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="47" cy="46" r="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="32" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="32" cy="54" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M21 21l8 8M43 21l-8 8M21 43l8-8M43 43l-8-8M32 13v15M32 36v15"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  ),

  learning: (
    <svg {...iconProps}>
      <path
        d="M10 15l22-7 22 7-22 7-22-7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 19v16c7 5 15 5 16 5s9 0 16-5V19"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M32 22v18M38 27h6M38 32h6M38 37h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="48" r="4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M32 52v5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  ),

  gutBrain: (
    <svg {...iconProps}>
      <path
        d="M27 15c-5-4-12-1-12 5-5 1-7 7-3 11-3 5 1 11 7 10 2 6 10 7 14 3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M37 15c5-4 12-1 12 5 5 1 7 7 3 11 3 5-1 11-7 10-2 6-10 7-14 3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M32 12v34M23 22c3 2 5 2 7 0M41 22c-3 2-5 2-7 0M22 34c3-2 6-2 8 1M42 34c-3-2-6-2-8 1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M27 48c-2 5-1 8 5 9 6-1 7-4 5-9"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  ),

  growth: (
    <svg {...iconProps}>
      <circle cx="18" cy="18" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="46" cy="13" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="47" cy="42" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="21" cy="45" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="34" cy="30" r="4" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M21 20l9 7M37 28l7-12M37 33l7 7M31 33l-7 9M21 18l20-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M48 24c4-2 7-6 8-11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M51 12l5 1-2 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

const focusAreas: FocusArea[] = [
  {
    title: "Neurodevelopment",
    icon: FocusIcons.neurodevelopment,
  },
  {
    title: "Autism Spectrum\nDisorder",
    icon: FocusIcons.autism,
  },
  {
    title: "ADHD",
    icon: FocusIcons.adhd,
  },
  {
    title: "Learning\nDisorders",
    icon: FocusIcons.learning,
  },
  {
    title: "Gut-Brain\nAxis",
    icon: FocusIcons.gutBrain,
  },
  {
    title: "Growth &\nNutrition",
    icon: FocusIcons.growth,
  },
];

export default function FocusAreas() {
  return (
    <section className="w-full bg-[#00295C]">
      <div className="mx-auto max-w-6xl px-6 py-5 md:px-10">
        {/* Heading */}
        <div className="mb-4 text-center">
          <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">
            Our Focus Areas
          </h2>

          <div className="mx-auto mt-1.5 h-[2px] w-9 bg-[#B8D94E]" />
        </div>

        {/* Focus areas */}
        <div className="grid grid-cols-2 md:grid-cols-6">
          {focusAreas.map((area, index) => (
            <div
              key={area.title}
              className={`
                flex min-h-[92px] flex-col items-center justify-center
                px-4 text-center
                ${index > 0 ? "border-l border-white/40" : ""}
                ${index === 1 ? "border-l-0 md:border-l" : ""}
                ${index === 3 ? "md:border-l" : ""}
              `}
            >
              <div className="mb-1.5 text-[#B8D94E]">{area.icon}</div>

              <p className="whitespace-pre-line text-[11px] font-semibold leading-[1.15] text-white md:text-[12px]">
                {area.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
