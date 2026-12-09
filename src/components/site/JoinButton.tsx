import Link from "next/link";

/** Primary CTA. Saff motif: three dots in the row, one empty place that fills on hover. */
export function JoinButton({ className = "" }: { className?: string }) {
  return (
    <Link href="/join" className={`btn btn-primary group ${className}`}>
      <span aria-hidden="true" className="flex items-center gap-1">
        <span className="size-1.5 rounded-full bg-copper-light transition-colors duration-500 ease-saff group-hover:bg-sand group-focus-visible:bg-sand" />
        <span className="size-1.5 rounded-full bg-copper-light transition-colors duration-500 ease-saff group-hover:bg-sand group-focus-visible:bg-sand" />
        <span className="size-1.5 rounded-full bg-copper-light transition-colors duration-500 ease-saff group-hover:bg-sand group-focus-visible:bg-sand" />
        <span className="size-1.5 rounded-full border border-copper-light transition-[background-color,border-color,scale] delay-150 duration-500 ease-saff group-hover:scale-125 group-hover:border-sand group-hover:bg-sand group-focus-visible:scale-125 group-focus-visible:border-sand group-focus-visible:bg-sand" />
      </span>
      Join MSSN
    </Link>
  );
}