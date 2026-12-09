import Link from "next/link";
import { WordRise } from "@/components/motion/WordRise";
import { SaffScroll } from "./SaffScroll";

export function Hero() {
  return (
    <SaffScroll
      intro={
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-light md:text-sm">
            Muslim Students&apos; Society of Nigeria · Lagos State University
          </p>
          <WordRise
            text="Shoulder to shoulder, from Ojo to the Ummah."
            className="mt-5 max-w-4xl font-display text-[2.75rem] leading-[1.02] md:text-7xl lg:text-[min(5.5rem,8svh)]"
          />
          <p className="mt-6 max-w-xl text-base text-mist md:text-lg">
            MSSN LASU is home for Muslim students at Lagos State University: daily prayers, circles of
            knowledge, welfare and a community that keeps a place for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/join" className="btn btn-light join-cta">
              Join MSSN
            </Link>
            <Link href="/prayer-times" className="btn btn-ghost-light">
              See prayer times
            </Link>
          </div>
        </>
      }
      lineA="From every faculty, every level, every corner of campus…"
      lineB="…we stand as one row."
    />
  );
}