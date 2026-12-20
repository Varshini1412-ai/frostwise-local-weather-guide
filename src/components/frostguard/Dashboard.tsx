import { useEffect, useState } from "react";
import {
  AlertTriangle, ArrowDown, ArrowRight, ArrowUp, CheckCircle2, Clock, CloudFog, Copy, MapPin, MoonStar, Send, Share2, Sparkles, Square, Thermometer, Volume2, Wind, type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ADVICE, LANGUAGES, PERSONAS, WINDOW_LABEL, alertText, tierFor } from "@/lib/frostguard-content";
import { LEVEL_LABEL, explain, formatHour, formatVisibility, levelFor, riskScore, safeWindow, type Lang, type Level, type Location, type PersonaId, type SlotStatus } from "@/lib/frostguard";
import { cn } from "@/lib/utils";
import { Mascot } from "./Mascot";
import { LanguagePicker, PERSONA_ICON, PersonaPicker } from "./RiskForm";

const LEVEL_TEXT: Record<Level, string> = { safe: "text-risk-safe", moderate: "text-risk-moderate", high: "text-risk-high", danger: "text-risk-danger" };
const LEVEL_BORDER: Record<Level, string> = { safe: "border-risk-safe/50", moderate: "border-risk-moderate/50", high: "border-risk-high/50", danger: "border-risk-danger/60" };
const LEVEL_VAR: Record<Level, string> = { safe: "var(--risk-safe)", moderate: "var(--risk-moderate)", high: "var(--risk-high)", danger: "var(--risk-danger)" };
const LEVEL_SUMMARY: Record<Level, string> = {
  safe: "No winter danger today. Carry on with your normal day.",
  moderate: "Some winter risk in the early morning. A little care is enough.",
  high: "High winter risk. Change your morning plans if you can.",
  danger: "Dangerous conditions. Stay in until the safe window opens.",
};
const SLOT_CLASS: Record<SlotStatus, string> = { danger: "bg-risk-danger", caution: "bg-risk-moderate", safe: "bg-risk-safe" };

function useCountUp(target: number) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 900);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

function Gauge({ score, level }: { score: number; level: Level }) {
  const shown = useCountUp(score);
  const radius = 86;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative mx-auto size-56 sm:size-64" role="img" aria-label={`Winter Risk Score ${score} out of 100, ${LEVEL_LABEL[level]}`}>
      <svg viewBox="0 0 200 200" className="size-full -rotate-90 overflow-visible">
        <circle cx="100" cy="100" r={radius} fill="none" strokeWidth="14" className="stroke-secondary" />
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - shown / 100)}
          style={{ stroke: LEVEL_VAR[level], filter: `drop-shadow(0 0 10px ${LEVEL_VAR[level]})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn("font-display text-6xl font-extrabold tabular-nums sm:text-7xl", LEVEL_TEXT[level])}>{shown}</span>
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">out of 100</span>
      </div>
    </div>
  );
}

function Metric({ icon: Icon, label, value, note }: { icon: LucideIcon; label: string; value: string; note: string }) {
  return (
    <div className="glass rounded-2xl p-4 sm:p-5">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="size-4 shrink-0 text-primary" />
        <span className="truncate">{label}</span>
      </div>
      <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-4">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{kicker}</p>
      <h3 className="mt-1 text-xl font-bold sm:text-2xl">{title}</h3>
    </div>
  );
}

function VoiceAlert({ text, lang, shareTitle }: { text: string; lang: Lang; shareTitle: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const language = LANGUAGES.find((item) => item.id === lang);

  // Stop any running voice when the warning changes or the dashboard closes.
  useEffect(() => {
    setNote(null);
    setCopied(false);
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      setSpeaking(false);
    };
  }, [text]);

  const toggleVoice = () => {
    if (!("speechSynthesis" in window)) {
      setNote("This browser cannot speak text aloud. Try Chrome or Edge.");
      return;
    }
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language?.speech ?? "en-IN";
    utterance.rate = 0.92;
    const voices = synth.getVoices();
    const voice = voices.find((item) => item.lang.replace("_", "-").toLowerCase().startsWith(lang));
    if (voice) utterance.voice = voice;
    else if (voices.length > 0 && lang !== "en") setNote(`This device has no ${language?.label ?? ""} voice installed, so the reading may not sound right.`);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    synth.cancel();
    synth.speak(utterance);
    setSpeaking(true);
  };

  const shareText = `❄️ *${shareTitle}*\n\n${text}\n\n— FrostGuard AI`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
    } catch {
      setNote("Could not copy. Please select the text and copy it yourself.");
    }
  };

  return (
    <div className="glass rounded-3xl p-5 sm:p-8">
      <SectionTitle kicker="Voice & Cartoon Alert" title="Frosty says it in your language" />
      <div className="grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)]">
        <Mascot className="animate-float mx-auto w-36 sm:w-44" />
        <div className="min-w-0">
          <div className="relative rounded-3xl rounded-tl-md bg-foreground p-5 text-background sm:rounded-tl-3xl sm:rounded-bl-md">
            <p lang={lang} data-testid="alert-text" className="text-base font-semibold leading-relaxed sm:text-lg">
              {text}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button type="button" variant="hero" size="lg" onClick={toggleVoice}>
              {speaking ? <Square /> : <Volume2 />}
              {speaking ? "Stop Voice" : "Play Voice"}
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button type="button" variant="glass" size="lg">
                  <Share2 />
                  Share Alert
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Share this alert</DialogTitle>
                  <DialogDescription>This is how your message will look in WhatsApp.</DialogDescription>
                </DialogHeader>
                <div className="rounded-2xl bg-background p-4">
                  <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-chat-bubble p-3 shadow-lg">
                    <div className="rounded-xl bg-background/40 p-3">
                      <p className="flex items-center gap-2 text-sm font-bold">
                        <span aria-hidden>❄️</span>
                        <span className="min-w-0">{shareTitle}</span>
                      </p>
                      <p lang={lang} className="mt-2 text-sm leading-relaxed">
                        {text}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">— FrostGuard AI</p>
                    </div>
                    <p className="mt-1 text-right text-[11px] text-muted-foreground">{formatHour(6)} ✓✓</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild variant="hero">
                    <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noreferrer">
                      <Send />
                      Send on WhatsApp
                    </a>
                  </Button>
                  <Button type="button" variant="glass" onClick={copy}>
                    <Copy />
                    {copied ? "Copied" : "Copy message"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          {note && (
            <p role="status" className="mt-3 text-sm text-muted-foreground">
              {note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

interface Props {
  location: Location;
  persona: PersonaId;
  onPersona: (id: PersonaId) => void;
  lang: Lang;
  onLang: (id: Lang) => void;
}

export function Dashboard({ location, persona, onPersona, lang, onLang }: Props) {
  const { place } = location;
  const now = place.today;
  const score = riskScore(now, persona);
  const level = levelFor(score);
  const advice = ADVICE[persona][tierFor(score)];
  const safe = safeWindow(score);
  const change = explain(place, persona);
  const personaLabel = PERSONAS.find((item) => item.id === persona)?.label ?? "";
  const PersonaIcon = PERSONA_ICON[persona];
  const text = alertText({ lang, persona, level, score, city: place.name, from: safe.from, to: safe.to });
  const ChangeIcon = change.direction === "up" ? ArrowUp : change.direction === "down" ? ArrowDown : ArrowRight;
  const changeClass = change.direction === "up" ? "text-risk-danger" : change.direction === "down" ? "text-risk-safe" : "text-muted-foreground";

  return (
    <div className="animate-rise space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-primary" />
            <span className="min-w-0">
              {location.pin ? `PIN ${location.pin} · ` : ""}
              {place.state}
            </span>
          </p>
          <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">
            {place.name} <span className="text-muted-foreground">for a {personaLabel}</span>
          </h2>
          {location.estimated && <p className="mt-1 text-sm text-risk-moderate">We do not cover this exact PIN yet, so this is the reading for your wider region.</p>}
        </div>
        <div className="w-full lg:max-w-md">
          <PersonaPicker value={persona} onChange={onPersona} compact />
        </div>
      </div>

      <div className={cn("glass grid items-center gap-6 rounded-3xl border-2 p-6 sm:p-8 md:grid-cols-[auto_minmax(0,1fr)]", LEVEL_BORDER[level])}>
        <Gauge score={score} level={level} />
        <div className="text-center md:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Winter Risk Score</p>
          <p data-testid="risk-level" className={cn("mt-2 font-display text-4xl font-extrabold sm:text-5xl", LEVEL_TEXT[level])}>
            {LEVEL_LABEL[level]}
          </p>
          <p className="mt-3 text-lg text-muted-foreground">{LEVEL_SUMMARY[level]}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground md:justify-start">
            {(["safe", "moderate", "high", "danger"] as const).map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full" style={{ background: LEVEL_VAR[item] }} />
                {LEVEL_LABEL[item]}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Metric icon={Thermometer} label="Temperature" value={`${now.temp}°C`} note="Daytime high" />
        <Metric icon={CloudFog} label="Fog Visibility" value={formatVisibility(now.visibility)} note={now.visibility < 200 ? "Dense fog" : now.visibility < 1000 ? "Foggy" : "Clear view"} />
        <Metric icon={Wind} label="Wind Chill" value={`${now.windChill}°C`} note="How cold it feels" />
        <Metric icon={MoonStar} label="Night Temperature" value={`${now.nightTemp}°C`} note="Lowest tonight" />
      </div>

      <div className="glass rounded-3xl p-5 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ice text-primary-foreground">
            <PersonaIcon className="size-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Warning for {personaLabel}</p>
            <h3 className="mt-1 text-xl font-bold sm:text-2xl">{advice.title}</h3>
          </div>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-3 flex items-center gap-2 font-bold text-risk-high">
              <AlertTriangle className="size-5" /> 3 Key Risks
            </p>
            <ul className="space-y-3">
              {advice.risks.map((risk) => (
                <li key={risk} className="rounded-2xl border border-risk-high/30 bg-risk-high/10 p-4 text-sm leading-relaxed sm:text-base">
                  {risk}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 flex items-center gap-2 font-bold text-risk-safe">
              <CheckCircle2 className="size-5" /> 3 Action Steps
            </p>
            <ol className="space-y-3">
              {advice.actions.map((action, index) => (
                <li key={action} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-risk-safe/30 bg-risk-safe/10 p-4 text-sm leading-relaxed sm:text-base">
                  <span className="flex size-6 items-center justify-center rounded-full bg-risk-safe text-xs font-bold text-primary-foreground">{index + 1}</span>
                  <span>{action}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl border-2 border-risk-safe/40 p-5 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-risk-safe text-primary-foreground">
            <Clock className="size-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-risk-safe">Safe Action Window</p>
            <p data-testid="safe-window" className="mt-1 font-display text-xl font-bold sm:text-3xl">
              {WINDOW_LABEL[persona]}: {safe.from} to {safe.to}
            </p>
          </div>
        </div>
        <div className="mt-6 flex gap-1" aria-hidden>
          {safe.slots.map((slot) => (
            <div key={slot.start} className={cn("h-8 flex-1 rounded-md transition-colors duration-500", SLOT_CLASS[slot.status])} />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[11px] font-medium text-muted-foreground sm:text-xs">
          {[5, 6, 7, 8, 9, 10, 11, 12].map((hour) => (
            <span key={hour}>{hour === 12 ? "12 PM" : `${hour} AM`}</span>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm bg-risk-danger" /> Danger hours</span>
          <span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm bg-risk-moderate" /> Be careful</span>
          <span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm bg-risk-safe" /> Safe hours</span>
        </div>
      </div>

      <div className="glass rounded-3xl p-5 sm:p-8">
        <SectionTitle kicker="FrostGuard Explain" title="Why your risk changed since yesterday" />
        <div className="grid items-center gap-6 md:grid-cols-[auto_minmax(0,1fr)]">
          <div className="flex items-center justify-center gap-4">
            <div className="rounded-2xl bg-secondary px-5 py-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Yesterday</p>
              <p className={cn("font-display text-4xl font-extrabold", LEVEL_TEXT[levelFor(change.yesterday)])}>{change.yesterday}</p>
            </div>
            <ChangeIcon className={cn("size-8 shrink-0", changeClass)} aria-label={change.direction === "up" ? "went up to" : change.direction === "down" ? "went down to" : "stayed at"} />
            <div className="rounded-2xl bg-secondary px-5 py-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Today</p>
              <p className={cn("font-display text-4xl font-extrabold", LEVEL_TEXT[level])}>{change.today}</p>
            </div>
          </div>
          <p className="flex gap-3 rounded-2xl border border-primary/30 bg-primary/10 p-4 text-base leading-relaxed sm:text-lg">
            <Sparkles className="mt-1 size-5 shrink-0 text-primary" />
            <span data-testid="explain-text">{change.text}</span>
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold text-muted-foreground">Hear this alert in</p>
        <LanguagePicker value={lang} onChange={onLang} />
      </div>
      <VoiceAlert text={text} lang={lang} shareTitle={`${LEVEL_LABEL[level]} · ${place.name} · ${personaLabel}`} />
    </div>
  );
}
