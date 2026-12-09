"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavItem } from "@/lib/nav";

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className={`relative z-50 grid size-11 place-items-center rounded-full transition-colors duration-500 ease-saff ${
          open ? "text-sand" : "text-ink"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute h-px w-5 bg-current transition duration-500 ease-saff ${
            open ? "rotate-45" : "-translate-y-1"
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute h-px w-5 bg-current transition duration-500 ease-saff ${
            open ? "-rotate-45" : "translate-y-1"
          }`}
        />
      </button>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-ink text-sand transition-[opacity,visibility] duration-500 ease-saff ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile"
          className={`flex h-full flex-col overflow-y-auto px-6 pb-10 pt-24 transition-transform duration-700 ease-saff ${
            open ? "translate-y-0" : "translate-y-4"
          }`}
        >
          <ul className="space-y-5">
            {items.map((item) =>
              "href" in item ? (
                <li key={item.label}>
                  <Link href={item.href} onClick={close} className="font-display text-2xl">
                    {item.label}
                  </Link>
                </li>
              ) : (
                <li key={item.label}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-light">
                    {item.label}
                  </p>
                  <ul className="mt-2 space-y-2">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} onClick={close} className="font-display text-xl">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ),
            )}
          </ul>

          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Link href="/join" onClick={close} className="btn btn-light">
              Join MSSN
            </Link>
            <Link href="/sign-in" onClick={close} className="btn border border-sand/25 text-sand">
              Sign in
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}