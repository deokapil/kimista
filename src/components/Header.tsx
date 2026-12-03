"use client";

import Image from "next/image";
import { useState } from "react";
import { nav } from "@/lib/content";
import { openEnquiry } from "./EnquiryDialog";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-teal-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2">
        <Link href="/" aria-label="Kimista Pharmaceuticals, home">
          <Image
            src="/logo.png"
            alt="Kimista Pharmaceuticals Pvt. Ltd."
            width={1303}
            height={1207}
            priority
            className="h-14 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-medium text-ink transition-colors hover:text-teal-600"
            >
              {l.label}
            </a>
          ))}
          <button onClick={openEnquiry} className="btn btn-accent">
            Enquire now
          </button>
        </nav>

        <button
          className="btn btn-ghost btn-square md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-teal-100 bg-white px-5 pb-5 md:hidden"
        >
          <ul className="menu w-full px-0 text-base">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={() => {
              setOpen(false);
              openEnquiry();
            }}
            className="btn btn-accent w-full"
          >
            Enquire now
          </button>
        </nav>
      )}
    </header>
  );
}
