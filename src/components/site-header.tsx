"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { NAV_ITEMS, SITE_IDENTITY } from "@/data/project";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#3d3a39] bg-[#101010]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 text-[#f2f2f2] transition-colors hover:text-[#ffffff]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] text-[#00d992]"
          >
            <Zap className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="truncate text-[14px] font-semibold leading-[20px] tracking-[-0.01em] text-[#f2f2f2]">
            {SITE_IDENTITY.shortTitle}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-[6px] px-3 py-2 text-[14px] leading-[20px] transition-colors ${
                  isActive
                    ? "border border-[#3d3a39] bg-[#1a1a1a] font-semibold text-[#ffffff]"
                    : "border border-transparent text-[#bdbdbd] hover:text-[#f2f2f2]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#00d992]"
                    />
                  )}
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-panel"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#3d3a39] bg-[#101010] text-[#f2f2f2] transition-colors hover:bg-[#1a1a1a] lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-[#3d3a39] bg-[#101010] px-4 py-4 sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between rounded-[6px] px-3 py-3 text-[14px] leading-[20px] ${
                    isActive
                      ? "border border-[#3d3a39] bg-[#1a1a1a] font-semibold text-[#ffffff]"
                      : "border border-transparent text-[#bdbdbd] hover:bg-[#1a1a1a] hover:text-[#f2f2f2]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="rounded-full border border-[#3d3a39] px-2.5 py-0.5 font-mono text-[12px] text-[#00d992]">
                      Active
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="mt-3 border-t border-[#3d3a39] pt-3">
              <Link
                href="/results"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-[6px] bg-[#00d992] px-4 py-3 text-[16px] font-semibold leading-[24px] text-[#101010] transition-colors hover:bg-[#2fd6a1]"
              >
                Explore the Results
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
