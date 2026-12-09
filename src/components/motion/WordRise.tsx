import { Fragment, type CSSProperties } from "react";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

/**
 * Masked word-by-word headline reveal. Pure CSS (runs on first paint, no JS).
 * Screen readers get the full sentence; the split words are aria-hidden.
 */
export function WordRise({ text, as: Tag = "h1", className }: Props) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={i}>
            <span className="word-mask">
              <span className="word-rise" style={{ "--i": i } as CSSProperties}>
                {word}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}