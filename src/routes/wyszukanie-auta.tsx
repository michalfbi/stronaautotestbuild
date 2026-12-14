import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone, ClipboardList, Search, ShieldCheck, BadgePercent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/wyszukanie-auta")({
  head: () => ({
    meta: [
      { title: "Wyszukanie auta na zlecenie — znajdziemy samochód za Ciebie | Autotest" },
      { name: "description", content: "Szukanie samochodu na zlecenie: podajesz budżet i wymagania, my przeszukujemy rynek, sprawdzamy wybrane auta i negocjujemy cenę. Z Kielc w całą Polskę, od 399 zł." },
      { property: "og:title", content: "Znajdziemy auto za Ciebie — Autotest" },
      { property: "og:description", content: "Podajesz budżet i wymagania, my szukamy, sprawdzamy i negocjujemy cenę." },
      { property: "og:url", content: "https://autotest-ap.com/wyszukanie-auta" },
    ],
    links: [{ rel: "canonical", href: "https://autotest-ap.com/wyszukanie-auta" }],
  }),
  component: CarSearchPage,
});

const STEPS = [
  { n: "01", icon: ClipboardList, t: "Budżet i wymagania", d: "Mówisz, czego szukasz: model, rocznik, przebieg, wyposażenie i kwotę, jaką chcesz wydać." },
  { n: "02", icon: Search, t: "Przeszukanie rynku", d: "Przeglądamy ogłoszenia w całej Polsce i od razu odrzucamy ryzykowne oferty." },
  { n: "03", icon: ShieldCheck, t: "Sprawdzenie aut", d: "Wybrane egzemplarze weryfikujemy: historia VIN, dokumenty i inspekcja na miejscu." },
  { n: "04", icon: BadgePercent, t: "Negocjacja ceny", d: "Dajemy Ci realną wycenę i negocjujemy ze sprzedającym, żebyś nie przepłacił." },
];

const BENEFITS = [
  "Nie tracisz czasu na setki ogłoszeń i telefonów",
  "Nie jeździsz po Polsce do aut, które nie są warte oględzin",
  "Każde polecone auto ma sprawdzoną historię i stan techniczny",
  "Wiesz, ile auto jest naprawdę warte, zanim zapłacisz",
];

const FAQ = [
  { q: "Jak zacząć?", a: "Zadzwoń albo napisz, jakiego auta szukasz i jaki masz budżet. Na krótkiej, bezpłatnej rozmowie ustalimy wymagania i realne możliwości na rynku." },
  { q: "Ile kosztuje wyszukanie auta?", a: "Samo wyszukanie zaczyna się od 399 zł. Inspekcję wybranych aut i negocjacje możesz dobrać osobno albo wziąć pakiet Standard, który obejmuje wyszukanie do 3 egzemplarzy. Do inspekcji na miejscu doliczamy dojazd z Kielc, wyceniany indywidualnie. Pełną kwotę podajemy przed rozpoczęciem." },
  { q: "Ile to trwa?", a: "Zwykle od kilku dni do dwóch tygodni. Zależy to od tego, jak popularnego auta szukasz i jak szerokie masz wymagania. O każdej ciekawej ofercie informujemy Cię na bieżąco." },
  { q: "Czy to ja decyduję, które auto kupić?", a: "Tak. Pokazujemy Ci sprawdzone propozycje z naszą rekomendacją, a decyzja zawsze należy do Ciebie." },
  { q: "Czy szukacie w całej Polsce?", a: "Tak. Przeszukujemy ogłoszenia z całego kraju i dojeżdżamy do wybranych aut na inspekcję." },
];

function CarSearchPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Search className="h-3.5 w-3.5" /> Wyszukanie auta dla klienta
          </span>
          <h1 className="mt-6 font-display text-3xl sm:text-5xl font-bold">
            Znajdziemy auto <span className="text-gradient-primary">za Ciebie</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Nie masz czasu przeglądać setek ogłoszeń i jeździć na oględziny? Podaj budżet i wymagania.
            My szukamy, sprawdzamy i pomagamy kupić taniej.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow">
              <Link to="/kontakt">Opisz auto, którego szukasz <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="tel:+48690976790"><Phone className="mr-2 h-4 w-4" /> +48 690 976 790</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-center">Jak to działa</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-2xl border border-border bg-gradient-card p-6">
                <span className="font-display text-3xl font-bold text-gradient-primary">{s.n}</span>
                <s.icon className="mt-3 h-5 w-5 text-primary" />
                <h3 className="mt-3 font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-surface/40 border-y border-border/60">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold">Ty oszczędzasz czas, nerwy i pieniądze</h2>
            <p className="mt-4 text-muted-foreground">My bierzemy na siebie szukanie i sprawdzanie.</p>
            <p className="mt-6 font-display text-4xl font-bold text-gradient-primary">od 399 zł</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Albo w pakiecie Standard razem z inspekcją i negocjacjami. <Link to="/cennik" className="text-primary underline-offset-4 hover:underline">Zobacz cennik</Link>
            </p>
          </div>
          <ul className="space-y-3">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" /> <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">Najczęstsze pytania</h2>
          <Accordion type="single" collapsible className="mt-10">
            {FAQ.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow">
              <Link to="/kontakt">Zacznij od krótkiej rozmowy <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
