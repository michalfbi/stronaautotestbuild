import { useEffect } from "react";

/**
 * Subtelne pojawianie się elementów oznaczonych `data-reveal` podczas przewijania — raz.
 *
 * Zasada bezpieczeństwa: treść jest domyślnie widoczna. Element zostaje ukryty dopiero
 * przez ten skrypt i tylko wtedy, gdy leży poniżej ekranu. Gdy skrypt się nie załaduje
 * albo użytkownik ma włączone „ogranicz ruch”, nic nie jest ukrywane.
 */
export function useReveal(routeKey: string) {
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: number[] = [];
    let io: IntersectionObserver | undefined;
    let els: HTMLElement[] = [];

    // Startujemy dopiero w klatce animacji: jeśli przeglądarka nie rysuje klatek
    // (ukryta karta, podgląd w tle), nic nie zostaje ukryte.
    const frame = window.requestAnimationFrame(() => {
      els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      if (els.length === 0) return;

      const show = (el: HTMLElement) => {
        el.dataset.revealState = "in";
        // Po zakończeniu przejścia sprzątamy atrybut, żeby nie spowalniał efektów najechania.
        timers.push(window.setTimeout(() => delete el.dataset.revealState, 1400));
      };

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer.unobserve(entry.target);
            show(entry.target as HTMLElement);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      io = observer;

      const viewport = window.innerHeight;
      for (const el of els) {
        // To, co już widać po wejściu na stronę, zostaje nietknięte (bez mrugnięcia).
        if (el.getBoundingClientRect().top < viewport * 0.9) continue;
        el.dataset.revealState = "pending";
        observer.observe(el);
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
      io?.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      els.forEach((el) => delete el.dataset.revealState);
    };
  }, [routeKey]);
}
