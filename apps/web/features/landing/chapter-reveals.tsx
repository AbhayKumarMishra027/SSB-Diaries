"use client";

import { useEffect } from "react";

export function ChapterReveals() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target;
          if (!media.matches) {
            const animation = element.animate(
              [
                { transform: "translateY(14px)", opacity: 0.72 },
                { transform: "translateY(0)", opacity: 1 },
              ],
              { duration: 460, easing: "cubic-bezier(.2,.65,.3,1)" },
            );
            animations.add(animation);
            const release = () => animations.delete(animation);
            animation.addEventListener("finish", release, { once: true });
          }
          observer.unobserve(element);
        }
      },
      { threshold: 0.16 },
    );
    const elements = document.querySelectorAll("[data-landing] [data-reveal]");
    elements.forEach((element) => observer.observe(element));
    function cancel() {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    }
    media.addEventListener("change", cancel);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", cancel);
      cancel();
    };
  }, []);
  return null;
}
