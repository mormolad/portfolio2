import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

let registered = false;

export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  registered = true;
}

export { gsap, ScrollTrigger, ScrollToPlugin };

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(id: string) {
  registerGsap();
  const el = document.getElementById(id);
  if (!el) return;
  gsap.to(window, {
    duration: prefersReducedMotion() ? 0 : 1.1,
    scrollTo: { y: el, offsetY: 0 },
    ease: "power3.out",
  });
}
