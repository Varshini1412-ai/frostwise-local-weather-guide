import { AudioLines, BrainCircuit, Check, Database, Globe, HardDrive, MapPin, MessageSquareHeart, Network, UserRound, X, Zap, type LucideIcon } from "lucide-react";

const COMPARISON: { feature: string; others: string; ours: string }[] = [
  { feature: "Who gets the warning", others: "A whole district or city", ours: "One person at one PIN code" },
  { feature: "What it tells you", others: "Temperature and fog numbers", ours: "A 0–100 risk score and what to do" },
  { feature: "Made for your work", others: "Same message for everyone", ours: "Different advice for farmer, driver, elderly, student and parent" },
  { feature: "Language", others: "Mostly English, technical words", ours: "Simple Telugu, Hindi and English" },
  { feature: "Can it speak?", others: "Text you have to read", ours: "A voice alert anyone can listen to" },
  { feature: "When is it safe?", others: "Not told", ours: "A clear safe window for your morning" },
  { feature: "Why it changed", others: "Not explained", ours: "Yesterday vs today, in one plain sentence" },
];

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MapPin, title: "Tell us where you are", text: "Type your PIN code or city. FrostGuard reads the fog, wind chill and night temperature for that spot." },
  { icon: UserRound, title: "Tell us who you are", text: "A farmer fears frost, a driver fears fog. The same weather becomes a different score for each person." },
  { icon: MessageSquareHeart, title: "Get your action plan", text: "You get a risk score, three steps to take, a safe time window and a voice alert in your own language." },
];

const AWS: { icon: LucideIcon; name: string; text: string }[] = [
  { icon: BrainCircuit, name: "Amazon Bedrock", text: "Turns raw weather numbers into simple, persona-wise advice and the yesterday vs today explanation." },
  { icon: AudioLines, name: "Amazon Polly", text: "Speaks each alert aloud in natural Hindi and English voices for people who cannot read it." },
  { icon: Zap, name: "AWS Lambda", text: "Calculates the Winter Risk Score for every request without any server to manage." },
  { icon: Network, name: "API Gateway", text: "Gives the app one secure doorway to ask for a risk check by PIN code and persona." },
  { icon: Database, name: "DynamoDB", text: "Stores yesterday's readings and scores for each PIN so we can show how risk changed." },
  { icon: HardDrive, name: "Amazon S3", text: "Keeps the app files, voice clips and shareable alert cards." },
  { icon: Globe, name: "CloudFront", text: "Delivers the app quickly on slow mobile networks in villages and small towns." },
];

function Heading({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{kicker}</p>
      <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      <p className="mt-3 text-muted-foreground">{text}</p>
    </div>
  );
}

export function InfoSections() {
  return (
    <>
      <section id="different" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <Heading kicker="Why FrostGuard is Different" title="A forecast tells you the weather. We tell you what to do." text="Google Weather and IMD warn a region. FrostGuard AI warns you." />
        <div className="glass overflow-hidden rounded-3xl">
          <div className="hidden grid-cols-[1fr_1.2fr_1.4fr] gap-4 border-b border-border px-6 py-4 text-sm font-bold md:grid">
            <span className="text-muted-foreground">Feature</span>
            <span className="text-muted-foreground">Google Weather & IMD</span>
            <span className="text-primary">FrostGuard AI</span>
          </div>
          {COMPARISON.map((row) => (
            <div key={row.feature} className="grid gap-2 border-b border-border px-5 py-4 last:border-b-0 md:grid-cols-[1fr_1.2fr_1.4fr] md:gap-4 md:px-6">
              <p className="font-bold">{row.feature}</p>
              <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-sm text-muted-foreground sm:text-base">
                <X className="mt-0.5 size-5 text-risk-danger" />
                <span><span className="sr-only">Google Weather and IMD: </span>{row.others}</span>
              </p>
              <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-sm font-medium sm:text-base">
                <Check className="mt-0.5 size-5 text-risk-safe" />
                <span><span className="sr-only">FrostGuard AI: </span>{row.ours}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <Heading kicker="How It Works" title="Three steps, under ten seconds" text="No app to install and nothing to learn." />
        <div className="grid gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.title} className="glass rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-ice text-primary-foreground">
                  <step.icon className="size-6" />
                </span>
                <span className="font-display text-5xl font-extrabold text-foreground/10">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="aws" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <Heading kicker="Built on AWS" title="Serverless from the first PIN code to the last voice alert" text="Seven AWS services, each doing one clear job." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AWS.map((service) => (
            <div key={service.name} className="glass rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1">
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-risk-high">
                <service.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{service.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
