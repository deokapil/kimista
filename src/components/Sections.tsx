"use client";

import Image from "next/image";
import { approach, nav, site, trust } from "@/lib/content";
import { openEnquiry } from "./EnquiryDialog";
import React from "react";

export function TrustStrip() {
  return (
    <div className="border-y border-teal-100 bg-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-3 px-5 py-5 lg:grid-cols-4">
        {trust.map((t) => (
          <li key={t} className="flex items-center gap-2 font-medium text-ink">
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle cx="10" cy="10" r="10" fill="#029592" />
              <path
                d="M5.5 10.5l3 3 6-6.5"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.1fr]">
        <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
          Welcome to Kimista Pharmaceuticals Private Limited!
        </h2>
        <div className="space-y-5 text-lg leading-relaxed">
          <p>
            We at Kimista believe in applying innovative thought to developing
            effective pharmaceutical solutions to skin and hair problems. Our
            products are trusted by dermatologists because they are backed by
            strong scientific knowledge and a robust process that prioritises
            potency but not at the cost of safety. Our motto is to listen, learn
            and adopt the best formulations.
          </p>
          <p>
            We do not compromise with quality control, adopting the best
            manufacturing technology and ethics. We have an active and lively
            sales and marketing team that promptly responds to customer
            inquiries, product demand and feedback.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section className="bg-navy-800 py-24 text-navy-100">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr]">
        <h2 className="text-4xl font-semibold leading-tight !text-white sm:text-5xl">
          Why doctors work with Kimista
        </h2>
        <ul className="divide-y divide-white/15 border-y border-white/15">
          {approach.map((a) => (
            <li key={a.title} className="py-7">
              <h3 className="text-xl font-semibold !text-white">{a.title}</h3>
              <p className="mt-2 max-w-xl text-lg">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PartnerCta() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-3xl bg-teal-600 px-8 py-14 text-white sm:px-14">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-48 h-96 w-96 rounded-full border-[28px] border-white/10"
          />
          <h2 className="relative max-w-2xl text-4xl font-semibold !text-white sm:text-5xl">
            Looking for a dermatology partner you can rely on?
          </h2>
          <p className="relative mt-4 max-w-xl text-lg text-teal-50">
            Talk to our team about our range, distribution and how we work with
            doctors.
          </p>
          <button
            onClick={openEnquiry}
            className="btn btn-lg relative mt-8 border-white bg-white text-navy-700 hover:bg-navy-50"
          >
            Enquire now
          </button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="border-t border-teal-100 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image
            src="/logo.png"
            alt={site.name}
            width={1303}
            height={1207}
            className="h-28 w-auto"
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Contact</h3>
          <address className="mt-3 space-y-1 not-italic">
            <p style={{ whiteSpace: "pre-line" }}>
              {site.address.map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < site.address.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
            <p>
              <a className="link link-hover" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
            <p>
              <a
                className="link link-hover"
                href={`tel:${site.phone.replace(/\s/g, "")}`}
              >
                {site.phone}
              </a>
            </p>
          </address>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Explore</h3>
          <ul className="mt-3 space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a className="link link-hover" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-teal-100 py-5 text-center text-sm">
        © 2026 {site.name} All rights reserved.
      </div>
    </footer>
  );
}
