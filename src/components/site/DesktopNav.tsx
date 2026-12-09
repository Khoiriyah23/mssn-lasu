"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { isActive, type NavItem } from "@/lib/nav";

export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    const onPointer = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <nav ref={navRef} aria-label="Main" className="mx-auto hidden lg:block">
      <ul className="flex items-center gap-7 text-sm font-medium">
        {items.map((item) => {
          if ("href" in item) {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`link-sweep ${active ? "text-copper-deep" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          }

          const isOpen = open === item.label;
          const active = item.children.some((c) => isActive(pathname, c.href));
          const panelId = `nav-${item.label.toLowerCase()}`;

          return (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpen(item.label)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.label)}
                className={`flex items-center gap-1 ${active ? "text-copper-deep" : ""}`}
              >
                {item.label}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  className={`size-3 transition-transform duration-300 ease-saff ${isOpen ? "rotate-180" : ""}`}
                >
                  <path
                    d="M2.5 4.5 6 8l3.5-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div
                id={panelId}
                className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition duration-300 ease-saff ${
                  isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                }`}
              >
                <ul className="min-w-56 rounded-2xl border border-ink/10 bg-sand p-2 shadow-[0_24px_48px_-24px_rgb(11_26_43/0.4)]">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={() => setOpen(null)}
                        aria-current={isActive(pathname, child.href) ? "page" : undefined}
                        className="block rounded-xl px-4 py-2.5 transition-colors hover:bg-sand-deep focus-visible:bg-sand-deep"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}