"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";

const SCROLL_DURATION = 1100;

// easeOutQuint: moves quickly at first, then eases to a near stop at the target
const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

const scrollToSection = (id: string) => {
  const target = document.querySelector(id);
  if (!target) return;

  const start = window.scrollY;
  const end = start + target.getBoundingClientRect().top;
  const distance = end - start;

  if (Math.abs(distance) < 1) return;

  // Visitors who ask for reduced motion go straight there
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: end, behavior: "instant" });
    history.replaceState(null, "", id);
    return;
  }

  let startTime: number | null = null;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / SCROLL_DURATION, 1);

    window.scrollTo({ top: start + distance * easeOutQuint(progress), behavior: "instant" });

    if (progress < 1) requestAnimationFrame(step);
    else history.replaceState(null, "", id);
  };

  requestAnimationFrame(step);
};

const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
  const id = event.currentTarget.getAttribute("href");
  if (!id?.startsWith("#")) return;

  event.preventDefault();
  scrollToSection(id);
};

/** An in-page link (href="#section") that eases the scroll to its section. */
export const ScrollLink = (props: ComponentPropsWithoutRef<"a">) => (
  <a {...props} onClick={handleClick} />
);
