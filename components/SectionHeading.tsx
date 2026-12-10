import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  title,
  children,
  className = "",
  id,
  pinned = false,
  startBelowLg = false,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  id?: string;
  /** Pinned scenes: on large screens keep title and text to one line each, leaving height for the stage. */
  pinned?: boolean;
  /** Left-aligned below 1024px, centred above (the home page, L52), so phones and tablets keep one left edge. */
  startBelowLg?: boolean;
}) {
  const align = startBelowLg ? "text-left lg:mx-auto lg:text-center" : "mx-auto text-center";
  return (
    <div data-heading className={`${align} max-w-3xl ${pinned ? "lg:max-w-[72rem]" : ""} ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className={`headline mt-3 text-balance ${pinned ? "lg:mt-2" : ""}`}>
        {title}
      </h2>
      {children && (
        <p
          className={`${startBelowLg ? "lg:mx-auto" : "mx-auto"} mt-4 max-w-[36rem] text-pretty text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted ${pinned ? "lg:mt-3 lg:max-w-[56rem]" : ""}`}
        >
          {children}
        </p>
      )}
    </div>
  );
}
