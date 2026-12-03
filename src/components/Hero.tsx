"use client";

import { motion, MotionConfig } from "framer-motion";
import SkinLayers from "./SkinLayers";
import { openEnquiry } from "./EnquiryDialog";
import Image from "next/image";

const chips = [
  { label: "Acne and pigmentation", pos: "left-0 top-[17%] sm:-left-6" },
  { label: "Eczema and itch", pos: "right-0 top-[42%] sm:-right-6" },
  { label: "Hair and scalp", pos: "left-0 top-[60%] sm:-left-6" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
        <div>
          <h1 className="text-5xl font-semibold leading-[1.05] sm:text-6xl">
            Skin and hair care, shaped by what dermatologists ask for.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            Kimista was built by pharmaceutical professionals with long
            experience developing and marketing dermatological solutions. We
            stay in step with doctors, so their patients get better options.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#products" className="btn btn-primary btn-lg">
              View products
            </a>
            <button
              onClick={openEnquiry}
              className="btn btn-outline btn-primary btn-lg"
            >
              Partner with us
            </button>
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <Image
            src="/indian_woman_tagline.png"
            alt="Woman with healthy skin and hair representing Kimista's dermatology range"
            width={520}
            height={520}
            priority
            className="h-auto w-full max-w-md object-contain"
          />
        </div>
        {/* The memorable thing: the logo's arch, holding a living cross-section of skin */}
      </div>
    </section>
  );
}
