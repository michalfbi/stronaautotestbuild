import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Award } from "lucide-react";

const COLS = [
  {
    title: "Usługi",
    links: [
      { to: "/sprawdzenie-auta-przed-zakupem", label: "Sprawdzenie auta przed zakupem" },
      { to: "/pomoc-w-zakupie", label: "Pomoc w zakupie" },
      { to: "/wyszukanie-auta", label: "Wyszukanie auta" },
      { to: "/raport-vin", label: "Raport VIN" },
      { to: "/dla-firm", label: "Dla firm i flot" },
      { to: "/uslugi", label: "Wszystkie usługi" },
      { to: "/cennik", label: "Cennik" },
    ],
  },
  {
    title: "Firma",
    links: [
      { to: "/o-nas", label: "O nas" },
      { to: "/kontakt", label: "Kontakt" },
      { to: "/polityka-prywatnosci", label: "Polityka prywatności" },
    ],
  },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border bg-[oklch(0.135_0.008_255)]">
      <div className="mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-10 pt-14 pb-10">
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-12">
          <div className="md:col-span-6" data-reveal>
            <Link to="/" className="flex items-center gap-2">
              <span className="font-logo text-lg font-semibold">
                Auto<span className="text-logo-gradient">test</span>
              </span>
            </Link>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground max-w-md">
              Niezależni eksperci w weryfikacji i zakupie pojazdów. Chronimy Twoje pieniądze na każdym etapie transakcji.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Award className="h-3.5 w-3.5 text-primary" /> 1000+ zrealizowanych zleceń</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-primary" /> 7 dni w tygodniu</span>
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.title} className="md:col-span-3" data-reveal>
              <h3 className="text-sm font-semibold mb-4 pb-3 border-b border-border">{c.title}</h3>
              <ul className="space-y-2.5 text-[15px]">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="foot-link text-muted-foreground hover:text-foreground">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-border grid gap-x-10 gap-y-5 md:grid-cols-12 md:items-end text-[15px] text-muted-foreground" data-reveal>
          <a href="tel:+48690976790" className="footer-phone md:col-span-6 inline-flex items-center gap-4 text-foreground hover:text-primary"><Phone className="h-7 w-7 sm:h-9 sm:w-9 text-primary shrink-0" /> +48 690 976 790</a>
          <a href="mailto:dual1518@gmail.com" className="md:col-span-3 inline-flex items-center gap-2 hover:text-foreground"><Mail className="h-4 w-4 text-primary" /> dual1518@gmail.com</a>
          <div className="md:col-span-3 inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Cała Polska</div>
        </div>

        <div className="mt-10 text-xs text-muted-foreground">
          © {year} Autotest. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </footer>
  );
}
