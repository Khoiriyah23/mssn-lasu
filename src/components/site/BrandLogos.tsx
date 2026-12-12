/**
 * The two marks shown before the wordmark: MSSN seal | LASU crest.
 * Decorative here (the surrounding link carries the accessible name).
 * mix-blend-multiply melts any white background into the sand header.
 */
export function BrandLogos() {
  return (
    <span aria-hidden="true" className="flex shrink-0 items-center gap-2 md:gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/mssn-seal.png"
        alt=""
        width={83}
        height={83}
        decoding="async"
        className="size-8 mix-blend-multiply md:size-10"
      />
      <span className="h-6 w-px bg-ink/15 md:h-8" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/lasu-crest.png"
        alt=""
        width={216}
        height={218}
        decoding="async"
        className="h-8 w-auto mix-blend-multiply md:h-10"
      />
    </span>
  );
}