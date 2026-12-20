import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Snowflake } from "lucide-react";
import { Dashboard } from "@/components/frostguard/Dashboard";
import { InfoSections } from "@/components/frostguard/InfoSections";
import { RiskForm } from "@/components/frostguard/RiskForm";
import { Snowfall } from "@/components/frostguard/Snowfall";
import { findLocation, type Lang, type Location, type PersonaId } from "@/lib/frostguard";

const TITLE = "FrostGuard AI — Hyperlocal Winter Risk Shield for India";
const DESCRIPTION =
  "IMD warns a district. FrostGuard AI warns one person: a 0–100 winter risk score, simple action steps and a voice alert in Telugu, Hindi or English.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#check", label: "Check risk" },
  { href: "#different", label: "Why different" },
  { href: "#how", label: "How it works" },
  { href: "#aws", label: "Built on AWS" },
];

function Index() {
  const [query, setQuery] = useState("");
  const [persona, setPersona] = useState<PersonaId>("farmer");
  const [lang, setLang] = useState<Lang>("en");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<Location | null>(null);
  const dashboardRef = useRef<HTMLElement>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (location) dashboardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location]);

  const check = () => {
    if (loading) return;
    if (!query.trim()) {
      setError("Please enter your PIN code or city name first.");
      return;
    }
    const found = findLocation(query);
    if (!found) {
      setError("We could not find that place. Try a 6-digit PIN code or a city like Hyderabad, Delhi or Lucknow.");
      return;
    }
    setError(null);
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setLocation(found);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <header className="sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-extrabold">
            <span className="flex size-9 items-center justify-center rounded-xl bg-ice text-primary-foreground">
              <Snowflake className="size-5" />
            </span>
            FrostGuard AI
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-primary">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative px-4 pb-16 pt-14 text-center sm:px-6 sm:pt-20">
          <Snowfall />
          <div className="relative mx-auto max-w-4xl">
            <p className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-primary sm:text-sm">
              <Snowflake className="size-4" /> Hyperlocal Winter Risk Shield for India
            </p>
            <h1 className="text-ice mt-6 text-6xl font-extrabold leading-none sm:text-8xl">FrostGuard AI</h1>
            <p className="mt-6 font-display text-xl font-semibold sm:text-3xl">
              Weather data is old. <span className="text-primary">Personalized winter action is new.</span>
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              IMD warns a whole district. FrostGuard warns one person, for their own work and their own street, in their own language.
            </p>
          </div>
          <div id="check" className="relative mt-10 scroll-mt-24">
            <RiskForm
              query={query}
              onQuery={(value) => {
                setQuery(value);
                setError(null);
              }}
              persona={persona}
              onPersona={setPersona}
              lang={lang}
              onLang={setLang}
              loading={loading}
              error={error}
              onSubmit={check}
            />
          </div>
        </section>

        {location && (
          <section ref={dashboardRef} id="dashboard" aria-label="Your winter risk result" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-10 sm:px-6">
            <Dashboard location={location} persona={persona} onPersona={setPersona} lang={lang} onLang={setLang} />
          </section>
        )}

        <InfoSections />
      </main>

      <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">Built for Winter Hacks 2026 — WeMakeDevs x AWS Builder Center</p>
        <p className="mt-1">FrostGuard AI · Stay warm, stay safe.</p>
      </footer>

      {loading && (
        <div role="status" aria-live="polite" className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/85 backdrop-blur-md">
          <Snowfall count={48} />
          <Snowflake className="size-20 animate-spin text-primary [animation-duration:2.5s]" />
          <p className="mt-6 font-display text-2xl font-bold">FrostGuard AI is analysing…</p>
          <p className="mt-2 text-muted-foreground">Reading fog, wind chill and night temperature for your location</p>
        </div>
      )}
    </div>
  );
}
