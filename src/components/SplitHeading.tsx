import React, { useEffect, useRef, useState } from "react";

interface SplitHeadingProps {
  children?: React.ReactNode;
  parts: Array<{ text: string; italic?: boolean; className?: string }>;
  as?: "h1" | "h2" | "h3";
  className?: string;
  staggerMs?: number;
  delayMs?: number;
}

export const SplitHeading: React.FC<SplitHeadingProps> = ({
  parts,
  as = "h2",
  className = "",
  staggerMs = 48,
  delayMs = 0,
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -30px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let wordCounter = 0;
  const Tag = as;

  return (
    <Tag ref={ref} className={className}>
      {parts.map((part, pIdx) => {
        const words = part.text.split(" ").filter(Boolean);
        const content = words.map((word, wIdx) => {
          const i = wordCounter++;
          const isLastWordInPart = wIdx === words.length - 1;
          const isLastPart = pIdx === parts.length - 1;
          return (
            <React.Fragment key={`${pIdx}-${wIdx}`}>
              <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
                <span
                  className="inline-block will-change-transform"
                  style={{
                    transform: visible
                      ? "translate3d(0, 0, 0)"
                      : "translate3d(0, 108%, 0)",
                    opacity: visible ? 1 : 0,
                    transition: `transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs + i * staggerMs}ms, opacity 0.65s ease ${delayMs + i * staggerMs}ms`,
                  }}
                >
                  {word}
                </span>
              </span>
              {!(isLastWordInPart && isLastPart) && " "}
            </React.Fragment>
          );
        });

        if (part.italic) {
          return (
            <em key={pIdx} className={`italic ${part.className ?? ""}`}>
              {content}
            </em>
          );
        }
        return (
          <span key={pIdx} className={part.className}>
            {content}
          </span>
        );
      })}
    </Tag>
  );
};
