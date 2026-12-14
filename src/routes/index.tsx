import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight, CheckCircle2, Shield, Search, FileText, Gauge,
  MapPin, Fingerprint, Phone, Activity, Zap, Car, Cpu, AlertTriangle, ClipboardList, BadgePercent,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { submitLead } from "@/lib/leads.functions";
import { GoogleReviews } from "@/components/GoogleReviews";
import { ConsentNote, Honeypot, getTimeOnSiteSeconds, useVisitStart } from "@/components/LeadFormExtras";
import { isValidPhone } from "@/lib/leads.schema";
import { useReveal } from "@/hooks/use-reveal";
import heroCar from "@/assets/hero-car.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sprawdzenie auta przed zakupem i pomoc w zakupie — Kielce | Autotest" },
      { name: "description", content: "Sprawdzenie auta przed zakupem, pomoc w zakupie samochodu i wyszukanie auta na zlecenie. Mobilny ekspert z Kielc: świętokrzyskie i cała Polska. Raport VIN od 99 zł." },
      { property: "og:title", content: "Autotest — Niezależna weryfikacja i pomoc w zakupie auta" },
      { property: "og:description", content: "Ekspercka inspekcja pojazdów, raport VIN, negocjacje ceny i pomoc w zakupie samochodu w całej Polsce." },
      { property: "og:url", content: "https://autotest-ap.com/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://autotest-ap.com/" }],
  }),
  component: Home,
});

function Home() {
  const submit = useServerFn(submitLead);
  const [url, setUrl] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  useVisitStart();
  useReveal("/");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || !url.trim() || !phone.trim()) return;
    if (!isValidPhone(phone)) {
      toast.error("Podaj poprawny numer telefonu (min. 9 cyfr).");
      return;
    }
    setLoading(true);
    try {
      await submit({
        data: {
          kind: "hero",
          url: url.trim(),
          phone: phone.trim(),
          source: "home-hero",
          timeOnSiteSeconds: getTimeOnSiteSeconds(),
          website,
        },
      });
      toast.success("Zgłoszenie wysłane. Oddzwonimy w ciągu 24h.");
      setUrl(""); setPhone("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Coś poszło nie tak.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="hero relative overflow-hidden">
        <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-10 pt-8 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20">
          <span className="pill enter" style={delay(0)}>
            <Zap className="h-3.5 w-3.5" /> Sprawdzenie auta przed zakupem · Kielce i cała Polska
          </span>
          <h1 className="hero-title mt-5 sm:mt-6">
            <span className="hero-mask"><span className="enter-rise" style={delay(60)}>Pomoc w zakupie pojazdów.</span></span><br />
            <span className="tag-stamp enter-stamp mt-[0.08em]" style={delay(420)}>Kupuj bez ryzyka.</span>
          </h1>

          <div className="mt-8 sm:mt-10 lg:mt-12 grid lg:grid-cols-12 gap-x-12 gap-y-12 items-start">
            <div className="lg:col-span-7">
              <p className="enter text-lg sm:text-xl leading-relaxed text-muted-foreground max-w-xl" style={delay(260)}>
                Wklej link do ogłoszenia — w 24h dostaniesz opinię naszego eksperta, analizę ryzyka i realną wycenę.
                Chronimy przed wadami ukrytymi i przepłacaniem.
              </p>

              <form onSubmit={onSubmit} className="lead-form enter mt-7 p-4 sm:p-5" style={delay(360)}>
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <Input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Wklej link do ogłoszenia (OLX, Otomoto...)"
                    aria-label="Link do ogłoszenia"
                    maxLength={600}
                    className="h-14 px-4 text-base md:text-base bg-background/70 sm:col-span-2"
                    required
                  />
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Numer telefonu"
                    aria-label="Numer telefonu"
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={40}
                    className="h-14 px-4 text-base md:text-base bg-background/70"
                    type="tel"
                    required
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    className="h-14 px-9 text-base bg-gradient-primary text-primary-foreground shadow-glow"
                  >
                    {loading ? "Wysyłam..." : (<>Wyślij <ArrowRight className="ml-1 h-4 w-4" /></>)}
                  </Button>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Analiza bezpłatna. Odpowiadamy w 24h. Nie musisz nic decydować od razu.
                </p>
                <p className="mt-2 text-sm font-semibold">
                  Nie masz jeszcze auta?{" "}
                  <Link to="/wyszukanie-auta" className="text-primary underline underline-offset-4">Znajdziemy je za Ciebie</Link>
                </p>
                <div className="mt-2">
                  <ConsentNote />
                </div>
                <Honeypot value={website} onChange={setWebsite} />
              </form>

              <div className="trust-strip enter mt-7 text-sm font-medium text-muted-foreground" style={delay(460)}>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> 1000+ zleceń</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Ocena 5/5</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Cała Polska</span>
              </div>
            </div>

            <div className="lg:col-span-5 enter-side" style={delay(440)}>
              <GoogleReviews />
            </div>
          </div>
        </div>
</section>

      {/* CTA RAPORT VIN */}
      <section className="theme-signal relative">
        <div className="hazard-edge" aria-hidden="true" />
        <div className="mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-10 py-14 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-12 items-end">
            <div className="lg:col-span-7" data-reveal>
              <span className="pill">
                <FileText className="h-3.5 w-3.5" /> Zanim zdecydujesz o zakupie
              </span>
              <h2 className="mt-5 text-[clamp(2.9rem,12.5vw,3.75rem)] sm:text-7xl lg:text-[5.5rem] leading-[0.92]">
                Najpierw poznaj historię pojazdu.<br />
                <span className="tag-inverse">Raport VIN za 99 zł.</span>
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Zanim zdecydujesz się na kosztowną inspekcję, sprawdź historię auta po numerze VIN:
                szkody, przebieg, kradzieże i wcześniejszych właścicieli. Szybka weryfikacja za przystępną cenę,
                która pozwoli Ci podjąć właściwą decyzję.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] font-semibold">
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Odpowiedź w 24h</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Pełna historia pojazdu</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Zniżka na inspekcję</span>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-7" data-reveal style={revealDelay(120)}>
              <div className="lg:text-right">
                <p className="text-base font-semibold">Cena raportu</p>
                <p className="price-figure mt-3">99 zł</p>
              </div>
              <Button asChild size="lg" className="h-14 px-8 bg-gradient-primary text-primary-foreground shadow-glow">
                <Link to="/raport-vin">Zamów raport VIN <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* JAK TO DZIAŁA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl" data-reveal>
            <p className="eyebrow">Jak to działa</p>
            <h2 className="mt-4 text-[3.4rem] sm:text-7xl lg:text-[5.5rem] leading-[0.9]">
              4 kroki dzielą Cię od pewnego zakupu
            </h2>
          </div>
          <div className="steps-rail mt-12 lg:mt-16 grid lg:grid-cols-4 lg:gap-x-10" data-reveal>
            {[
              { n: "01", t: "Wyślij ogłoszenie", d: "Wklej link do OLX/Otomoto i zostaw numer. Odezwiemy się w 24h." },
              { n: "02", t: "Analiza wstępna", d: "Sprawdzamy dokumentację, historię VIN i ryzyka jeszcze przed dojazdem." },
              { n: "03", t: "Inspekcja na miejscu", d: "Test drogowy, komputer diagnostyczny, miernik lakieru, dokumentacja fotograficzna." },
              { n: "04", t: "Raport i negocjacje", d: "Otrzymujesz raport, realną wycenę i wsparcie w negocjacjach ceny." },
            ].map((s) => (
              <div key={s.n} className="relative pl-8 pb-11 last:pb-1 lg:pl-0 lg:pb-0 lg:pt-10">
                <span className="step-marker" aria-hidden="true" />
                <span className="step-num block">{s.n}</span>
                <h3 className="mt-4 font-semibold text-xl">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground max-w-sm lg:max-w-[17rem]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WYSZUKANIE AUTA */}
      <section className="theme-paper py-20 sm:py-28">
        <div className="mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-x-10 gap-y-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28" data-reveal>
              <p className="eyebrow">Nie masz jeszcze auta?</p>
              <h2 className="mt-4 text-[3.4rem] sm:text-7xl lg:text-[5.5rem] leading-[0.9]">
                Znajdziemy auto za Ciebie
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-md">
                Nie musisz przeglądać setek ogłoszeń i jeździć po całej Polsce na oględziny.
                Podaj budżet i wymagania, a my bierzemy na siebie szukanie i sprawdzanie.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="h-13 px-7 text-base bg-gradient-primary text-primary-foreground shadow-glow">
                  <Link to="/wyszukanie-auta">Jak szukamy auta <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-7" data-reveal style={revealDelay(100)}>
              {[
                { icon: ClipboardList, t: "Budżet i wymagania", d: "Model, rocznik, przebieg, wyposażenie i kwota, jaką chcesz wydać" },
                { icon: Search, t: "Przeszukanie rynku", d: "Przeglądamy ogłoszenia w całej Polsce i odrzucamy ryzykowne oferty" },
                { icon: Shield, t: "Sprawdzenie aut", d: "Historia VIN, dokumenty i inspekcja wybranych aut na miejscu" },
                { icon: BadgePercent, t: "Negocjacja ceny", d: "Realna wycena i twarde argumenty, żebyś kupił taniej" },
              ].map((f, i) => (
                <div key={f.t} className="protocol-row grid grid-cols-[auto_1fr] sm:grid-cols-[auto_minmax(0,14.5rem)_1fr] items-center gap-x-5 gap-y-0.5 py-5">
                  <span className="protocol-icon row-span-2 sm:row-span-1 font-semibold">{i + 1}</span>
                  <h3 className="font-semibold text-lg">{f.t}</h3>
                  <p className="col-start-2 sm:col-start-3 text-[15px] text-muted-foreground">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CO SPRAWDZAMY */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-x-10 gap-y-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28" data-reveal>
              <p className="eyebrow">Zakres inspekcji</p>
              <h2 className="mt-4 text-[3.4rem] sm:text-7xl lg:text-[5.5rem] leading-[0.9]">
                Co dokładnie sprawdzamy w Twoim aucie
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-md">
                Kompleksowa procedura, dzięki której wykrywamy średnio 3–5 istotnych usterek na inspekcję.
                Nasi klienci negocjują średnio 12% zniżki dzięki naszym raportom.
              </p>
              <Button asChild className="mt-8 h-13 px-7 text-base bg-gradient-primary text-primary-foreground shadow-glow">
                <Link to="/sprawdzenie-auta-przed-zakupem">Sprawdzenie auta przed zakupem <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="lg:col-span-7" data-reveal style={revealDelay(100)}>
              {[
                { icon: Shield, t: "Weryfikacja prawna", d: "Historia serwisowa, hipoteki, kradzieże, VIN" },
                { icon: Gauge, t: "Powłoka lakiernicza", d: "Miernik lakieru, ślady napraw powypadkowych" },
                { icon: Activity, t: "Test drogowy", d: "Mechanika, hamulce, zawieszenie, skrzynia" },
                { icon: Cpu, t: "Diagnostyka OBD-II", d: "Błędy silnika, EGR, DPF, czujniki NOx" },
                { icon: Search, t: "Wnętrze i wyposażenie", d: "Elektronika, klimatyzacja, elementy komfortu" },
                { icon: FileText, t: "Dokumenty", d: "Umowy, faktury, książka serwisowa, VIN" },
              ].map((f) => (
                <div key={f.t} className="protocol-row grid grid-cols-[auto_1fr] sm:grid-cols-[auto_minmax(0,14.5rem)_1fr] items-center gap-x-5 gap-y-0.5 py-5">
                  <span className="protocol-icon row-span-2 sm:row-span-1"><f.icon className="h-5 w-5" /></span>
                  <h3 className="font-semibold text-lg">{f.t}</h3>
                  <p className="col-start-2 sm:col-start-3 text-[15px] text-muted-foreground">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DLACZEGO MY */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-x-10 gap-y-10">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start" data-reveal>
              <p className="eyebrow">Dlaczego Autotest</p>
              <h2 className="mt-4 text-[3.4rem] sm:text-7xl lg:text-[5.5rem] leading-[0.9]">Kupujesz mądrzej i taniej</h2>
            </div>
            <div className="lg:col-span-8">
              {[
                { icon: AlertTriangle, t: "Chronimy przed wadami ukrytymi", d: "Wykrywamy naprawy powypadkowe, przekręcony licznik, ukryte awarie." },
                { icon: Car, t: "Negocjujemy cenę", d: "Twarde argumenty z raportu = średnio 12% niżej niż oferta wyjściowa." },
                { icon: MapPin, t: "Cała Polska", d: "Dojeżdżamy do każdego miasta. Weryfikacja mobilna 7 dni w tygodniu." },
              ].map((f, i) => (
                <div
                  key={f.t}
                  className="reason grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-7 py-7 lg:py-9 lg:ml-[calc(var(--i)*9%)]"
                  data-reveal
                  style={{ "--i": i, "--rd": `${i * 90}ms` } as React.CSSProperties}
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-[3px] bg-primary text-primary-foreground">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="reason-title">{f.t}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-muted-foreground max-w-xl">{f.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

{/* CTA */}
      <section className="pb-2 sm:pb-6">
        <div className="mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-10">
          <div className="theme-signal relative overflow-hidden rounded-md" data-reveal>
            <div className="hazard-edge" aria-hidden="true" />
            <div className="grid lg:grid-cols-12 gap-x-10 gap-y-9 items-end p-6 pt-9 sm:p-12 lg:p-16">
              <div className="lg:col-span-8">
                <h2 className="text-[clamp(3.1rem,13.5vw,4.25rem)] sm:text-7xl lg:text-8xl leading-[0.9]">
                  Znalazłeś auto? <span className="tag-inverse">Sprawdź je z nami.</span>
                </h2>
                <p className="mt-7 text-lg leading-relaxed text-muted-foreground max-w-xl">
                  Analiza ogłoszenia jest bezpłatna. Nie masz jeszcze auta? Znajdziemy je za Ciebie. Jedna rozmowa z ekspertem może uchronić Cię przed drogą pomyłką.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Button asChild size="lg" className="h-14 bg-gradient-primary text-primary-foreground shadow-glow">
                  <Link to="/kontakt">Umów konsultację <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-14 border-2 text-foreground">
                  <a href="tel:+48690976790"><Phone className="mr-2 h-4 w-4" /> +48 690 976 790</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Opóźnienie elementu w sekwencji wejścia (góra strony). */
function delay(ms: number): React.CSSProperties {
  return { "--d": `${ms}ms` } as React.CSSProperties;
}

/** Opóźnienie elementu pojawiającego się przy przewijaniu. */
function revealDelay(ms: number): React.CSSProperties {
  return { "--rd": `${ms}ms` } as React.CSSProperties;
}

function StatChip({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-background/80 backdrop-blur border border-border px-3 py-1.5 text-xs font-medium">
      <Icon className="h-3.5 w-3.5 text-primary" /> {label}
    </span>
  );
}
