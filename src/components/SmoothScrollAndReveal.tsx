"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollAndReveal({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth animated scroll for all in-page anchor links (navbar, brand, CTA)
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href) return;

      // Back to top
      if (href === "#" || href === "#top") {
        e.preventDefault();
        lenis.scrollTo(0, {
          duration: 1.15,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
        window.history.replaceState(null, "", window.location.pathname);
        return;
      }

      const section = document.querySelector<HTMLElement>(href);
      if (!section) return;

      e.preventDefault();
      const styles = window.getComputedStyle(section);
      const padTop = parseFloat(styles.paddingTop) || 0;
      const padBottom = parseFloat(styles.paddingBottom) || 0;
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const contentTop = sectionTop + padTop;
      const contentHeight = Math.max(0, section.offsetHeight - padTop - padBottom);
      const vh = window.innerHeight;
      const navSafeTop = 96; // breathing room below floating capsule navbar

      let destination: number;
      if (contentHeight <= vh - navSafeTop - 40) {
        // Center the section's visual content vertically in the viewport
        const centeredTop = contentTop - (vh - contentHeight) / 2;
        destination = Math.min(centeredTop, contentTop - navSafeTop);
      } else {
        // Tall section: align heading cleanly right below the floating navbar
        destination = contentTop - navSafeTop;
      }

      destination = Math.max(0, destination);

      lenis.scrollTo(destination, {
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
      window.history.replaceState(null, "", href);
    };

    document.addEventListener("click", handleAnchorClick);

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      elements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      const timeline = document.querySelector<HTMLElement>("[data-timeline]");
      const timelineLine = document.querySelector<HTMLElement>(
        "[data-timeline-line]"
      );
      if (timeline && timelineLine) {
        gsap.fromTo(
          timelineLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timeline,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          }
        );

        const isDesktop = window.matchMedia("(min-width: 768px)").matches;
        const expItems = gsap.utils.toArray<HTMLElement>("[data-exp-item]");
        expItems.forEach((item) => {
          const isLeft = item.dataset.expSide === "left";
          const startX = isDesktop ? (isLeft ? -28 : 28) : 14;
          gsap.fromTo(
            item,
            { opacity: 0, x: startX, y: 18 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                end: "top 25%",
                toggleActions: "play none none reverse",
              },
            }
          );

          const dot = item.querySelector<HTMLElement>("[data-exp-dot]");
          const dotCore =
            item.querySelector<HTMLElement>("[data-exp-dot-core]");
          if (dot && dotCore) {
            gsap.to(dot, {
              scale: 1.28,
              backgroundColor: "#0a7a8c",
              borderColor: "#ffd43b",
              boxShadow: "0 0 0 6px rgba(255, 212, 59, 0.25)",
              duration: 0.35,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: dot,
                start: "center 70%",
                toggleActions: "play none none reverse",
              },
            });
            gsap.to(dotCore, {
              backgroundColor: "#ffd43b",
              duration: 0.3,
              scrollTrigger: {
                trigger: dot,
                start: "center 70%",
                toggleActions: "play none none reverse",
              },
            });
          }
        });
      }
    });

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
