"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import SkinLayers from "./SkinLayers";
import { areas, type Zone } from "@/lib/content";

export default function TherapeuticAreas() {
  const [active, setActive] = useState<Zone>("surface");
  const current = areas.find((a) => a.zone === active)!;

  return (
    <section id="areas" className="bg-teal-50 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-[360px] rounded-3xl bg-white p-8">
          <SkinLayers active={active} highlight="#029592" className="h-auto w-full" />
        </div>

        <MotionConfig reducedMotion="user">
          <div>
            <h2 className="text-4xl font-semibold sm:text-5xl">Where we work on the skin</h2>
            <p className="mt-4 max-w-lg text-lg">Choose a layer to see the concerns our portfolio is built around.</p>

            <div role="tablist" aria-label="Skin layers" className="mt-8 flex flex-wrap gap-2">
              {areas.map((a) => (
                <button
                  key={a.zone}
                  role="tab"
                  aria-selected={active === a.zone}
                  onClick={() => setActive(a.zone)}
                  className={`btn ${active === a.zone ? "btn-primary" : "btn-outline btn-primary"}`}
                >
                  {a.title}
                </button>
              ))}
            </div>

            <div className="mt-8 min-h-48" role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.zone}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="font-medium text-teal-700">{current.where}</p>
                  <p className="mt-2 max-w-lg text-lg leading-relaxed">{current.blurb}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {current.conditions.map((c) => (
                      <li key={c} className="badge badge-lg border-teal-300 bg-white text-ink">{c}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </MotionConfig>
      </div>
    </section>
  );
}
