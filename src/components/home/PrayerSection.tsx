import { Reveal } from "@/components/motion/Reveal";
import { WordRise } from "@/components/motion/WordRise";
import { PrayerDay } from "./PrayerDay";

export function PrayerSection() {
  return (
    <section className="relative z-10 -mt-6 rounded-t-[2.5rem] bg-sand px-6 pb-24 pt-20 md:-mt-8 md:rounded-t-[3.5rem] md:px-12 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep md:text-sm">
            Prayer times
          </p>
          <WordRise
            as="h2"
            text="Five times a day, we meet in the row."
            className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] md:text-6xl"
          />
          <p className="mt-5 max-w-xl text-base text-muted md:text-lg">
            Adhan and Iqamah times for LASU Central Mosque, Ojo, set by MSSN LASU and updated whenever
            the times change.
          </p>
        </Reveal>
        <PrayerDay />
      </div>
    </section>
  );
}