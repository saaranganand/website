"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";

// A card with a second card tucked behind it. The one behind peeks out, tilted,
// above the front card's top-right corner; clicking it shuffles the two. The
// card behind keeps its own shape, as large as fits the front card's box, so
// nothing else on the page moves.

type Layer = {
  /** What the card is, for assistive tech, e.g. "Google Research certificate" */
  name: string;
  /** Label for the peeking card's button, e.g. "Show Google Research certificate" */
  showLabel: string;
  /** Shown on the peeking corner */
  tab: ReactNode;
  content: ReactNode;
};

// Poses share one transform list so they interpolate part by part
const FRONT = "translate(0px, 0px) rotate(0deg) scale(1)";
const PEEK = "translate(8px, -30px) rotate(-1.5deg) scale(1)";
// Halfway through a swap the card coming forward has risen clear of the stack
// and the other has dipped back, so they can trade places without clipping
const RISE = "translate(16px, -72px) rotate(-3deg) scale(1)";
const DIP = "translate(0px, 8px) rotate(-0.5deg) scale(0.97)";
const DURATION = 650;

const SwapContext = createContext<(layer: number) => void>(() => {});
const LayerContext = createContext(true);

/** Whether the card this is rendered in is the one in front */
export const useIsFrontCard = () => useContext(LayerContext);

/** A button inside the front card that brings the card behind it forward */
export const SwapButton = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  const show = useContext(SwapContext);
  return (
    <button type="button" onClick={() => show(1)} className={className}>
      {children}
    </button>
  );
};

export const SwapStack = ({
  front: main,
  back: extra,
  className,
}: {
  /** The card shown first; it sets the size of the stack */
  front: Layer;
  /** The card tucked behind it, with its width / height */
  back: Layer & { aspectRatio: number };
  className?: string;
}) => {
  const layers = [main, extra];
  const [front, setFront] = useState(0);
  // Each card sits in a slot: the slot holds its place in the stack, the card
  // inside it moves
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  const show = (next: number) => {
    if (next === front) return;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      layers.forEach((_, i) => {
        const card = cards.current[i];
        const slot = slots.current[i];
        if (!card || !slot) return;
        const coming = i === next;
        // Start from wherever the card is right now, even mid-swap
        const from = card.getAnimations().length
          ? getComputedStyle(card).transform
          : coming
            ? PEEK
            : FRONT;
        card.getAnimations().forEach((animation) => animation.cancel());
        slot.getAnimations().forEach((animation) => animation.cancel());

        card.animate(
          [
            { transform: from },
            { transform: coming ? RISE : DIP },
            { transform: coming ? FRONT : PEEK },
          ],
          { duration: DURATION, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
        );
        // Trade places in the stack halfway, while the cards are apart
        slot.animate([{ zIndex: coming ? 1 : 2 }, { zIndex: coming ? 2 : 1 }], {
          duration: DURATION,
          easing: "steps(2, jump-none)",
        });
      });
    }

    setFront(next);
    // Bring focus along, so keyboard users land on the card they asked for
    cards.current[next]?.focus({ preventScroll: true });
  };

  return (
    <SwapContext.Provider value={show}>
      <div
        className={twMerge("relative isolate", className)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && front !== 0) show(0);
        }}
      >
        {/* The card behind comes first in the page, so once it's in front, Tab
            goes from it to the main card's peeking corner, the way back */}
        {[1, 0].map((i) => {
          const layer = layers[i];
          const isFront = i === front;
          return (
            <div
              key={i}
              ref={(el) => {
                slots.current[i] = el;
              }}
              className={
                i === 0
                  ? // The main card sets the box
                    "relative h-full"
                  : // The other gets the same box to fit itself into
                    "pointer-events-none absolute inset-0 [container-type:size]"
              }
              style={{ zIndex: isFront ? 2 : 1 }}
            >
              <div
                ref={(el) => {
                  cards.current[i] = el;
                }}
                role="group"
                aria-label={layer.name}
                tabIndex={-1}
                className={twMerge(
                  i === 0 ? "relative h-full" : "pointer-events-auto absolute right-0 top-0",
                  "rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-emerald-300",
                  // The peeking card lifts a little on hover. `translate` is
                  // separate from `transform`, so it doesn't fight the swap animation
                  "[transition:translate_200ms_ease-out] has-[>button:hover]:[translate:0_-6px] motion-reduce:transition-none",
                )}
                style={{
                  transform: isFront ? FRONT : PEEK,
                  // In its own shape, as large as fits the main card's box
                  ...(i !== 0 && {
                    aspectRatio: extra.aspectRatio,
                    width: `min(100cqw, calc(100cqh * ${extra.aspectRatio}))`,
                  }),
                }}
              >
                <LayerContext.Provider value={isFront}>
                  <div inert={!isFront} className="h-full">
                    {layer.content}
                  </div>
                </LayerContext.Provider>

                {/* Dims the card behind */}
                <div
                  className={twMerge(
                    "pointer-events-none absolute inset-0 rounded-2xl bg-gray-950 transition-opacity duration-500",
                    isFront ? "opacity-0" : "opacity-50",
                  )}
                />

                {/* Covers the whole card, but only what shows of it is reachable */}
                {!isFront && (
                  <button
                    type="button"
                    aria-label={layer.showLabel}
                    onClick={() => show(i)}
                    className="group absolute inset-0 cursor-pointer rounded-2xl outline-none"
                  >
                    <span className="absolute right-4 top-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-gray-900 px-2.5 py-0.5 text-xs font-semibold text-white/70 shadow-lg transition-colors group-hover:text-white group-focus-visible:ring-2 group-focus-visible:ring-emerald-300">
                      {layer.tab}
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </SwapContext.Provider>
  );
};
