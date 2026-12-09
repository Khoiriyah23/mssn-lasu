import type { Metadata } from "next";
import { WordRise } from "@/components/motion/WordRise";

export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false },
};

const swatches = [
  { name: "Ink", hex: "#0B1A2B", cls: "bg-ink" },
  { name: "Ink soft", hex: "#13263B", cls: "bg-ink-soft" },
  { name: "Sand", hex: "#F4EBDD", cls: "bg-sand border border-ink/10" },
  { name: "Sand deep", hex: "#E8DAC3", cls: "bg-sand-deep" },
  { name: "Copper", hex: "#B8763E", cls: "bg-copper" },
  { name: "Copper deep", hex: "#8F5524", cls: "bg-copper-deep" },
  { name: "Copper light", hex: "#D49A62", cls: "bg-copper-light" },
  { name: "Emerald", hex: "#1F6B4F", cls: "bg-emerald" },
];

export default function Home() {
  return (
    <main className="min-h-svh px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl space-y-16">
        <header className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper-deep">
            Design system preview
          </p>
          <WordRise
            text="Muslim Students' Society of Nigeria, LASU"
            className="font-display text-5xl leading-[1.05] md:text-7xl"
          />
          <div className="flex flex-wrap items-center gap-3">
            <a href="#" className="btn btn-primary">Primary button</a>
            <a href="#" className="btn btn-outline">Outline button</a>
            <a href="#" className="link-sweep font-semibold text-copper-deep">Sweep link</a>
          </div>
          <p className="max-w-2xl text-lg text-muted">
            Temporary page for checking colours and type. It will be replaced by the real home page.
          </p>
          <p lang="ar" dir="rtl" className="font-arabic text-3xl text-emerald">
            بسم الله الرحمن الرحيم
          </p>
        </header>

        <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {swatches.map((s) => (
            <div key={s.name} className="space-y-2">
              <div className={`h-24 rounded-2xl ${s.cls}`} />
              <p className="text-sm font-semibold">{s.name}</p>
              <p className="text-xs text-muted">{s.hex}</p>
            </div>
          ))}
        </section>

        <section className="space-y-4 rounded-3xl bg-ink p-8 text-sand md:p-12">
          <h2 className="font-display text-4xl md:text-5xl">A dark section sample</h2>
          <p className="max-w-xl text-mist">
            Muted text on ink. Body copy should stay readable on cheaper phone screens.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="btn btn-light">Light button</a>
            <a href="#" className="link-sweep font-semibold text-copper-light">
              A copper link on ink
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}