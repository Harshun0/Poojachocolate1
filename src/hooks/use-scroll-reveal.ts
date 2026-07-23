import { useEffect } from "react";

/**
 * Wires an IntersectionObserver to every element that carries a
 * [data-reveal] attribute. Once an element enters the viewport the
 * observer adds the `revealed` class, which triggers the matching
 * CSS animation defined in styles.css.
 *
 * Mount this hook once at the root level so it covers the entire page.
 */
export function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");

    // Mark elements as hidden immediately so there's no flash of
    // visible content before the observer fires.
    targets.forEach((el) => {
      el.classList.remove("revealed");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("revealed");
            // Unobserve after reveal so the animation only plays once.
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,   // trigger when 12 % of the element is visible
        rootMargin: "0px 0px -40px 0px", // slight bottom offset for a natural feel
      }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
