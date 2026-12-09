import { createFileRoute, redirect } from "@tanstack/react-router";

// Usługa przygotowania aut do sprzedaży (z detailingiem) została wycofana z oferty.
// Stary adres przekierowujemy na pomoc w zakupie, żeby linki z Google i social mediów nie kończyły się błędem.
export const Route = createFileRoute("/przygotowanie-do-sprzedazy")({
  beforeLoad: () => {
    throw redirect({ to: "/pomoc-w-zakupie", statusCode: 301 });
  },
});
