import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  MapPin,
  Gauge,
  Paintbrush,
  Car,
  FileText,
  Cpu,
  Wrench,
  ClipboardCheck,
  Camera,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  SERVICE_CITIES,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLd,
  pageHead,
  serviceJsonLd,
} from "@/lib/seo";

const PATH = "/sprawdzenie-auta-przed-zakupem";

const FAQ = [
  {
    q: "Ile kosztuje sprawdzenie auta przed zakupem?",
    a: "Inspekcja mobilna zaczyna się od 300 zł. Do tego doliczamy dojazd z Kielc, który wyceniamy indywidualnie w zależności od odległości. Pełną kwotę podajemy zawsze przed wyjazdem.",
  },
  {
    q: "Gdzie sprawdzacie auta?",
    a: "Tam, gdzie stoi samochód: u sprzedającego, w komisie albo w salonie. Nasza baza jest w Kielcach, najczęściej jeździmy po całym województwie świętokrzyskim, a na życzenie dojeżdżamy w każde miejsce w Polsce.",
  },
  {
    q: "Ile trwa oględziny samochodu?",
    a: "Zwykle od 1 do 2 godzin, razem z jazdą próbną. Wstępną ocenę przekazujemy od razu przez telefon, a pisemny raport ze zdjęciami wysyłamy tego samego dnia.",
  },
  {
    q: "Czy muszę być obecny przy sprawdzeniu auta?",
    a: "Nie. Wystarczy, że umówisz nas ze sprzedającym. Po oględzinach dzwonimy, mówimy, co znaleźliśmy, i doradzamy, czy kupować i za ile.",
  },
  {
    q: "Co jeśli auto okaże się w złym stanie?",
    a: "Mówimy to wprost i odradzamy zakup. Lepiej zapłacić za inspekcję niż kupić auto z ukrytymi wadami za kilkanaście tysięcy złotych napraw.",
  },
  {
    q: "Czy pomagacie też negocjować cenę?",
    a: "Tak. Na podstawie wykrytych usterek wyceniamy koszty napraw i możemy negocjować cenę ze sprzedającym w Twoim imieniu.",
  },
];

const DESCRIPTION =
  "Sprawdzenie auta przed zakupem w Kielcach i całym świętokrzyskim. Mobilny ekspert dojeżdża do samochodu: pomiar lakieru, diagnostyka komputerowa, jazda próbna, historia VIN i raport ze zdjęciami. Od 300 zł.";

export const Route = createFileRoute("/sprawdzenie-auta-przed-zakupem")({
  head: () => ({
    ...pageHead({
      title:
        "Sprawdzenie auta przed zakupem Kielce — mobilny ekspert | Autotest",
      description: DESCRIPTION,
      path: PATH,
      ogTitle: "Sprawdzenie auta przed zakupem — Kielce i świętokrzyskie",
      ogDescription:
        "Mobilny ekspert sprawdzi auto u sprzedającego: lakier, diagnostyka, jazda próbna, VIN i raport.",
    }),
    scripts: [
      jsonLd(
        serviceJsonLd({
          name: "Sprawdzenie auta przed zakupem",
          serviceType: "Inspekcja samochodu używanego przed zakupem",
          path: PATH,
          description: DESCRIPTION,
          price: 300,
        }),
      ),
      jsonLd(
        breadcrumbJsonLd([
          { name: "Sprawdzenie auta przed zakupem", path: PATH },
        ]),
      ),
      jsonLd(faqJsonLd(FAQ)),
    ],
  }),
  component: CarInspectionPage,
});

const CHECKS = [
  {
    icon: Paintbrush,
    t: "Nadwozie i lakier",
    d: "Pomiar grubości lakieru na każdym elemencie, ślady napraw blacharskich, korozja, szyby i oświetlenie.",
  },
  {
    icon: Cpu,
    t: "Diagnostyka komputerowa",
    d: "Odczyt błędów ze wszystkich sterowników i sprawdzenie, czy przebieg w modułach się zgadza.",
  },
  {
    icon: Wrench,
    t: "Silnik i podwozie",
    d: "Wycieki, stan zawieszenia, hamulców, układu wydechowego i opon. Ocena komory silnika.",
  },
  {
    icon: Car,
    t: "Jazda próbna",
    d: "Zachowanie silnika i skrzyni, praca zawieszenia, hamowanie i wszystko, co słychać dopiero w trasie.",
  },
  {
    icon: FileText,
    t: "Dokumenty i VIN",
    d: "Zgodność numerów VIN, dowód rejestracyjny, historia serwisowa, raport z bazy szkód i przebiegu.",
  },
  {
    icon: Gauge,
    t: "Wnętrze i wyposażenie",
    d: "Zużycie kierownicy, foteli i pedałów w odniesieniu do przebiegu, klimatyzacja, elektryka.",
  },
];

const STEPS = [
  {
    icon: Phone,
    t: "Wysyłasz ogłoszenie",
    d: "Link do ogłoszenia albo dane auta i kontakt do sprzedającego.",
  },
  {
    icon: ClipboardCheck,
    t: "Analiza i wycena",
    d: "Sprawdzamy ogłoszenie i VIN, podajemy cenę inspekcji razem z dojazdem.",
  },
  {
    icon: Camera,
    t: "Oględziny na miejscu",
    d: "Ekspert jedzie do auta i sprawdza je krok po kroku, robi zdjęcia.",
  },
  {
    icon: CheckCircle2,
    t: "Werdykt i raport",
    d: "Dzwonimy z oceną od razu po oględzinach, raport ze zdjęciami dostajesz tego samego dnia.",
  },
];

function CarInspectionPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <MapPin className="h-3.5 w-3.5" /> Kielce, świętokrzyskie i cała
            Polska
          </span>
          <h1 className="mt-6 font-display text-3xl sm:text-5xl font-bold">
            Sprawdzenie auta{" "}
            <span className="text-gradient-primary">przed zakupem</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Znalazłeś samochód? Zanim zapłacisz, nasz mobilny ekspert pojedzie
            do sprzedającego i sprawdzi auto za Ciebie. Dowiesz się, czy było
            bite, czy przebieg jest prawdziwy i ile będą kosztować naprawy.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-gradient-primary text-primary-foreground shadow-glow"
            >
              <Link to="/kontakt">
                Zamów sprawdzenie auta <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="tel:+48690976790">
                <Phone className="mr-2 h-4 w-4" /> +48 690 976 790
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-center">
            Co sprawdzamy podczas oględzin
          </h2>
          <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
            Oględziny samochodu przed zakupem to nie tylko rzut oka na lakier.
            Sprawdzamy auto tak, jak zrobiłby to doświadczony mechanik i
            rzeczoznawca, i opisujemy wszystko w raporcie.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CHECKS.map((c) => (
              <div
                key={c.t}
                className="rounded-2xl border border-border bg-gradient-card p-6"
              >
                <c.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-semibold">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-surface/40 border-y border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-center">
            Jak wygląda sprawdzenie samochodu
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div
                key={s.t}
                className="rounded-2xl border border-border bg-gradient-card p-6"
              >
                <span className="font-display text-3xl font-bold text-gradient-primary">
                  0{i + 1}
                </span>
                <s.icon className="mt-3 h-5 w-5 text-primary" />
                <h3 className="mt-3 font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-2 items-start">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold">
              Sprawdzenie auta w Kielcach i okolicach
            </h2>
            <p className="mt-4 text-muted-foreground">
              Nasza baza jest w Kielcach, dlatego najszybciej dojeżdżamy do aut
              w województwie świętokrzyskim. Sprawdzamy samochody u osób
              prywatnych, w komisach i w salonach. Na życzenie jedziemy też
              dalej, w dowolne miejsce w Polsce.
            </p>
            <p className="mt-6 font-display text-4xl font-bold text-gradient-primary">
              od 300 zł
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              + dojazd z Kielc, wyceniany indywidualnie przed wyjazdem.{" "}
              <Link
                to="/cennik"
                className="text-primary underline-offset-4 hover:underline"
              >
                Zobacz cennik
              </Link>
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Najczęściej dojeżdżamy do:</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {SERVICE_CITIES.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-primary shrink-0" /> {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Nie masz jeszcze konkretnego auta?{" "}
              <Link
                to="/wyszukanie-auta"
                className="text-primary underline-offset-4 hover:underline"
              >
                Znajdziemy je za Ciebie
              </Link>{" "}
              albo{" "}
              <Link
                to="/pomoc-w-zakupie"
                className="text-primary underline-offset-4 hover:underline"
              >
                poprowadzimy cały zakup
              </Link>
              . Chcesz najpierw sprawdzić samo ogłoszenie?{" "}
              <Link
                to="/raport-vin"
                className="text-primary underline-offset-4 hover:underline"
              >
                Zamów raport VIN
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-surface/40 border-t border-border/60">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">
            Najczęstsze pytania
          </h2>
          <Accordion type="single" collapsible className="mt-10">
            {FAQ.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-12 text-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-primary text-primary-foreground shadow-glow"
            >
              <Link to="/kontakt">
                Umów sprawdzenie auta <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
