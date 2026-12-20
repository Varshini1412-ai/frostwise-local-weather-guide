import { Baby, Car, GraduationCap, HeartPulse, Loader2, MapPin, ShieldCheck, Sprout, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LANGUAGES, PERSONAS } from "@/lib/frostguard-content";
import type { Lang, PersonaId } from "@/lib/frostguard";
import { cn } from "@/lib/utils";

export const PERSONA_ICON: Record<PersonaId, LucideIcon> = {
  farmer: Sprout,
  driver: Car,
  elderly: HeartPulse,
  student: GraduationCap,
  parent: Baby,
};

const EXAMPLES = ["500049 Hyderabad", "110001 Delhi", "226001 Lucknow", "600001 Chennai"];

export function PersonaPicker({ value, onChange, compact = false }: { value: PersonaId; onChange: (id: PersonaId) => void; compact?: boolean }) {
  return (
    <div role="radiogroup" aria-label="Who are you?" className={cn("grid gap-3", compact ? "grid-cols-5" : "grid-cols-2 sm:grid-cols-5")}>
      {PERSONAS.map((persona) => {
        const Icon = PERSONA_ICON[persona.id];
        const active = persona.id === value;
        return (
          <button
            key={persona.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(persona.id)}
            className={cn(
              "glass flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl text-center transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
              compact ? "px-1 py-2.5" : "px-3 py-4 last:col-span-2 sm:last:col-span-1",
              active && "border-primary bg-primary/15 shadow-glow",
            )}
          >
            <span className={cn("flex items-center justify-center rounded-full transition-colors", compact ? "size-8" : "size-11", active ? "bg-ice text-primary-foreground" : "bg-secondary text-primary")}>
              <Icon className={compact ? "size-4" : "size-5"} />
            </span>
            <span className={cn("font-semibold", compact ? "text-xs" : "text-sm")}>{persona.label}</span>
            {!compact && <span className="text-xs text-muted-foreground">{persona.hint}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function LanguagePicker({ value, onChange }: { value: Lang; onChange: (id: Lang) => void }) {
  return (
    <div role="radiogroup" aria-label="Language" className="glass inline-flex rounded-full p-1">
      {LANGUAGES.map((language) => {
        const active = language.id === value;
        return (
          <button
            key={language.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={language.label}
            onClick={() => onChange(language.id)}
            className={cn(
              "cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
              active ? "bg-ice text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {language.native}
          </button>
        );
      })}
    </div>
  );
}

interface Props {
  query: string;
  onQuery: (value: string) => void;
  persona: PersonaId;
  onPersona: (id: PersonaId) => void;
  lang: Lang;
  onLang: (id: Lang) => void;
  loading: boolean;
  error: string | null;
  onSubmit: () => void;
}

export function RiskForm({ query, onQuery, persona, onPersona, lang, onLang, loading, error, onSubmit }: Props) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="glass mx-auto w-full max-w-3xl rounded-3xl p-5 text-left sm:p-8"
    >
      <label htmlFor="place" className="text-sm font-semibold text-muted-foreground">
        1. Where are you?
      </label>
      <div className="relative mt-2">
        <MapPin className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary" />
        <Input
          id="place"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Enter PIN code or city, e.g. 500049 Hyderabad"
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "place-error" : undefined}
          className="h-14 rounded-2xl border-input bg-background/50 pl-12 text-base md:text-base"
        />
      </div>
      {error && (
        <p id="place-error" role="alert" className="mt-2 text-sm font-medium text-risk-high">
          {error}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => onQuery(example)}
            className="cursor-pointer rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {example}
          </button>
        ))}
      </div>

      <p className="mt-7 text-sm font-semibold text-muted-foreground">2. Who are you?</p>
      <div className="mt-2">
        <PersonaPicker value={persona} onChange={onPersona} />
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold text-muted-foreground">3. Your language</p>
        <LanguagePicker value={lang} onChange={onLang} />
      </div>

      <Button type="submit" variant="hero" size="xl" disabled={loading} className="mt-8 w-full">
        {loading ? <Loader2 className="animate-spin" /> : <ShieldCheck />}
        {loading ? "Analysing your winter risk…" : "Check My Winter Risk"}
      </Button>
    </form>
  );
}
