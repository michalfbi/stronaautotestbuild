import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import displayFont from "../assets/fonts/sofia-sans-extra-condensed-latin-wght-normal.woff2?url";
import displayFontExt from "../assets/fonts/sofia-sans-extra-condensed-latin-ext-wght-normal.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import { CallNowPopup } from "@/components/CallNowPopup";

function NotFoundComponent() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-24">
      <div>
        <div className="max-w-md text-center">
          <h1 className="text-7xl font-bold text-gradient-primary">404</h1>
          <h2 className="mt-4 text-xl font-semibold">Nie znaleziono strony</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Strona, której szukasz, nie istnieje lub została przeniesiona.
          </p>
          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-md bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
            >
              Wróć na stronę główną
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">Coś poszło nie tak</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Nie udało się załadować tej strony. Spróbuj odświeżyć lub wróć na stronę główną.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-md bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Spróbuj ponownie
          </button>
          <a href="/" className="inline-flex items-center justify-center rounded-md border border-input px-4 py-2 text-sm">
            Strona główna
          </a>
        </div>
      </div>
    </div>
  );
}

const SITE_URL = "https://autotest-ap.com";

/** Dane firmy dla Google (wizytówka w wynikach wyszukiwania). */
const LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: "Autotest",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: "+48690976790",
  email: "dual1518@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kozów 26A",
    addressCountry: "PL",
  },
  areaServed: { "@type": "Country", name: "Polska" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  priceRange: "od 99 zł",
};

const MOTION_READY_SCRIPT =
  "requestAnimationFrame(function(){document.documentElement.classList.add('at-motion')})";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1a1f2e" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Autotest" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(LOCAL_BUSINESS),
      },
      {
        // Animacje wejścia włączamy dopiero, gdy przeglądarka faktycznie rysuje klatki.
        // W ukrytej karcie albo podglądzie bez klatek treść jest po prostu widoczna od razu.
        children: MOTION_READY_SCRIPT,
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // Fonty są hostowane razem ze stroną; krój nagłówków wczytujemy z wyprzedzeniem.
      { rel: "preload", href: displayFont, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: displayFontExt, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pl" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1 pt-16">
          <Outlet />
        </main>
        <Footer />
        <Toaster richColors position="top-right" />
        <CallNowPopup />
      </div>
    </QueryClientProvider>
  );
}
