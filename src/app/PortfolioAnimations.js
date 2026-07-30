"use client";

import { useEffect } from "react";
import { animate, createTimeline, set, stagger } from "animejs";

export default function PortfolioAnimations() {
  useEffect(() => {
    const root = document.querySelector("[data-portfolio]");

    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const animations = [];
    const observers = [];
    const heroItems = root.querySelectorAll("[data-hero-item]");
    const profile = root.querySelector("[data-profile]");
    const marquee = root.querySelector("[data-marquee]");

    const heroTimeline = createTimeline({
      defaults: {
        duration: 760,
        ease: "outExpo",
      },
    });

    heroTimeline
      .add(heroItems, {
        opacity: { from: 0 },
        y: { from: 34 },
        delay: stagger(90),
      })
      .add(
        profile,
        {
          opacity: { from: 0 },
          x: { from: 44 },
          rotate: { from: 3 },
          scale: { from: 0.94 },
          duration: 950,
        },
        120,
      );

    animations.push(heroTimeline);

    if (profile) {
      animations.push(
        animate(profile, {
          y: -16,
          boxShadow: [
            "0 0 35px rgba(59, 130, 246, 0.4)",
            "0 0 72px rgba(14, 165, 233, 0.78)",
          ],
          duration: 2800,
          ease: "inOutSine",
          loop: true,
          alternate: true,
        }),
      );
    }

    if (marquee) {
      animations.push(
        animate(marquee, {
          x: "-50%",
          duration: 22000,
          ease: "linear",
          loop: true,
        }),
      );
    }

    root.querySelectorAll("[data-reveal-group]").forEach((group) => {
      const targets = group.querySelectorAll("[data-reveal]");

      if (!targets.length) {
        return;
      }

      const initialState = set(targets, {
        opacity: 0,
        y: 30,
        scale: 0.97,
      });
      animations.push(initialState);

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            return;
          }

          animations.push(
            animate(targets, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 720,
              delay: stagger(85),
              ease: "outExpo",
            }),
          );
          observer.unobserve(group);
        },
        {
          threshold: 0.14,
          rootMargin: "0px 0px -8% 0px",
        },
      );

      observer.observe(group);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
      animations.reverse().forEach((animation) => animation.revert());
    };
  }, []);

  return null;
}
