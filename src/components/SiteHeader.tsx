"use client";

import { LinkedInLink } from "@/components/LinkedIn";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { nav } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-40 pt-[env(safe-area-inset-top)]">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-3">
        <Logo />

        <nav className="hidden items-center gap-5 md:flex lg:gap-9" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-medium text-soft transition-colors duration-200 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto md:ml-0"><LinkedInLink compact /></div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex flex-col gap-1.5">
            <span className={`block h-0.5 w-4 rounded-full bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-4 rounded-full bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-4 rounded-full bg-current transition ${open ? "-translate-y-1 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="shell pb-4 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="display py-2.5 text-2xl hover:text-teal"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
