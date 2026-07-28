import { useEffect } from "react";

/** Fades .rv elements in on scroll and plays the .clip headline wipe once on mount. */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll<HTMLElement>(".rv").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });

    document.querySelectorAll<HTMLElement>(".clip").forEach((el, i) => {
      el.style.transitionDelay = `${i * 110}ms`;
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
    });

    return () => io.disconnect();
  }, []);
}
