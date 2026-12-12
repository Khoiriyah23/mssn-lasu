import Link from "next/link";
import { mainNav } from "@/lib/nav";
import { BrandLogos } from "./BrandLogos";
import { DesktopNav } from "./DesktopNav";
import { JoinButton } from "./JoinButton";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-sand/95 px-6 md:px-12">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 md:h-20">
                  <Link
            href="/"
            aria-label="MSSN LASU home"
            className="flex shrink-0 items-center gap-2.5 font-display text-xl font-semibold tracking-tight md:gap-3"
          >
            <BrandLogos />
            <span>
              MSSN <span className="text-copper-deep">LASU</span>
            </span>
          </Link>

        <DesktopNav items={mainNav} />

        <div className="ml-auto flex items-center gap-5 lg:ml-0">
          <Link href="/sign-in" className="link-sweep hidden text-sm font-medium lg:inline">
            Sign in
          </Link>
          <JoinButton className="hidden sm:inline-flex" />
          <MobileNav items={mainNav} />
        </div>
      </div>
    </header>
  );
}