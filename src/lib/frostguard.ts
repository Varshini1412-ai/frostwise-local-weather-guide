// Pure winter-risk logic for FrostGuard AI. Everything here is deterministic so the demo is repeatable.

export type PersonaId = "farmer" | "driver" | "elderly" | "student" | "parent";
export type Lang = "en" | "hi" | "te";
export type Level = "safe" | "moderate" | "high" | "danger";
export type SlotStatus = "danger" | "caution" | "safe";

export interface Conditions {
  /** Daytime temperature in °C */
  temp: number;
  /** Fog visibility in metres */
  visibility: number;
  /** Feels-like temperature in °C */
  windChill: number;
  /** Lowest night temperature in °C */
  nightTemp: number;
}

export interface Place {
  name: string;
  state: string;
  today: Conditions;
  yesterday: Conditions;
}

interface City extends Place {
  pinPrefix: string;
  aliases: string[];
}

const c = (temp: number, visibility: number, windChill: number, nightTemp: number): Conditions => ({
  temp,
  visibility,
  windChill,
  nightTemp,
});

export const CITIES: City[] = [
  { name: "Delhi", state: "Delhi NCR", pinPrefix: "110", aliases: ["delhi", "new delhi", "noida", "gurgaon", "gurugram"], today: c(10, 80, 4, 5), yesterday: c(15, 450, 9, 9) },
  { name: "Lucknow", state: "Uttar Pradesh", pinPrefix: "226", aliases: ["lucknow"], today: c(11, 120, 5, 6), yesterday: c(16, 500, 10, 10) },
  { name: "Hyderabad", state: "Telangana", pinPrefix: "500", aliases: ["hyderabad", "secunderabad"], today: c(20, 700, 12, 13), yesterday: c(23, 1400, 15, 16) },
  { name: "Chennai", state: "Tamil Nadu", pinPrefix: "600", aliases: ["chennai", "madras"], today: c(28, 4000, 21, 21), yesterday: c(26, 2500, 19, 19) },
  { name: "Amritsar", state: "Punjab", pinPrefix: "143", aliases: ["amritsar"], today: c(9, 60, 2, 3), yesterday: c(12, 200, 5, 6) },
  { name: "Chandigarh", state: "Chandigarh", pinPrefix: "160", aliases: ["chandigarh", "mohali"], today: c(11, 150, 4, 5), yesterday: c(13, 300, 6, 7) },
  { name: "Shimla", state: "Himachal Pradesh", pinPrefix: "171", aliases: ["shimla"], today: c(6, 600, -2, 0), yesterday: c(8, 900, 1, 2) },
  { name: "Srinagar", state: "Jammu & Kashmir", pinPrefix: "190", aliases: ["srinagar"], today: c(4, 400, -5, -3), yesterday: c(5, 500, -3, -2) },
  { name: "Varanasi", state: "Uttar Pradesh", pinPrefix: "221", aliases: ["varanasi", "banaras", "kashi"], today: c(12, 150, 6, 7), yesterday: c(15, 400, 9, 9) },
  { name: "Jaipur", state: "Rajasthan", pinPrefix: "302", aliases: ["jaipur"], today: c(15, 500, 7, 7), yesterday: c(18, 900, 10, 10) },
  { name: "Patna", state: "Bihar", pinPrefix: "800", aliases: ["patna"], today: c(13, 200, 7, 8), yesterday: c(15, 350, 9, 10) },
  { name: "Kolkata", state: "West Bengal", pinPrefix: "700", aliases: ["kolkata", "calcutta"], today: c(22, 900, 14, 14), yesterday: c(23, 1200, 15, 15) },
  { name: "Mumbai", state: "Maharashtra", pinPrefix: "400", aliases: ["mumbai", "bombay", "thane"], today: c(29, 3000, 20, 20), yesterday: c(29, 3000, 21, 21) },
  { name: "Pune", state: "Maharashtra", pinPrefix: "411", aliases: ["pune"], today: c(26, 1500, 13, 12), yesterday: c(27, 2000, 14, 14) },
  { name: "Bengaluru", state: "Karnataka", pinPrefix: "560", aliases: ["bengaluru", "bangalore"], today: c(25, 1800, 15, 15), yesterday: c(26, 2200, 16, 16) },
];

// First PIN digit → postal region, used when a PIN is valid but outside our city list.
const REGIONS: Record<string, Place> = {
  "1": { name: "North India", state: "Delhi · Haryana · Punjab · Himachal · J&K", today: c(11, 150, 4, 5), yesterday: c(13, 350, 7, 7) },
  "2": { name: "Uttar Pradesh & Uttarakhand", state: "Northern plains", today: c(12, 180, 6, 6), yesterday: c(15, 400, 9, 9) },
  "3": { name: "Rajasthan & Gujarat", state: "Western India", today: c(18, 700, 9, 9), yesterday: c(20, 1000, 11, 11) },
  "4": { name: "Maharashtra · MP · Chhattisgarh", state: "Central & Western India", today: c(25, 1500, 13, 13), yesterday: c(26, 1800, 14, 14) },
  "5": { name: "Telangana · Andhra · Karnataka", state: "Deccan plateau", today: c(22, 900, 13, 14), yesterday: c(24, 1400, 15, 16) },
  "6": { name: "Tamil Nadu & Kerala", state: "South India", today: c(28, 3500, 21, 21), yesterday: c(27, 3000, 20, 20) },
  "7": { name: "Bengal · Odisha · North-East", state: "Eastern India", today: c(20, 700, 12, 12), yesterday: c(22, 1000, 14, 14) },
  "8": { name: "Bihar & Jharkhand", state: "Eastern plains", today: c(14, 250, 8, 8), yesterday: c(16, 400, 10, 10) },
};

export interface Location {
  place: Place;
  /** The 6-digit PIN the person typed, if any */
  pin: string | null;
  /** True when we only know the wider region, not the exact city */
  estimated: boolean;
}

/** Finds a place from free text such as "500049 Hyderabad", "Delhi" or "226001". */
export function findLocation(query: string): Location | null {
  const text = query.trim().toLowerCase();
  if (!text) return null;
  const pin = /\b[1-8]\d{5}\b/.exec(text)?.[0] ?? null;

  const byName = CITIES.find((city) => city.aliases.some((alias) => text.includes(alias)));
  if (byName) return { place: byName, pin, estimated: false };

  if (pin) {
    const byPin = CITIES.find((city) => pin.startsWith(city.pinPrefix));
    if (byPin) return { place: byPin, pin, estimated: false };
    const region = REGIONS[pin.charAt(0)];
    if (region) return { place: region, pin, estimated: true };
  }
  return null;
}

// How much each person cares about fog, night cold and wind chill. Each row adds up to 1.
const WEIGHTS: Record<PersonaId, { fog: number; cold: number; chill: number }> = {
  driver: { fog: 0.6, cold: 0.2, chill: 0.2 },
  farmer: { fog: 0.15, cold: 0.6, chill: 0.25 },
  elderly: { fog: 0.2, cold: 0.4, chill: 0.4 },
  student: { fog: 0.45, cold: 0.25, chill: 0.3 },
  parent: { fog: 0.3, cold: 0.35, chill: 0.35 },
};

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/** Winter Risk Score from 0 (safe) to 100 (danger) for one person in one place. */
export function riskScore(conditions: Conditions, persona: PersonaId): number {
  const w = WEIGHTS[persona];
  const fog = clamp(((1200 - conditions.visibility) / 1200) * 100);
  const cold = clamp(((22 - conditions.nightTemp) / 18) * 100);
  const chill = clamp(((22 - conditions.windChill) / 20) * 100);
  return Math.round(clamp(6 + 0.94 * (fog * w.fog + cold * w.cold + chill * w.chill)));
}

export function levelFor(score: number): Level {
  if (score >= 75) return "danger";
  if (score >= 55) return "high";
  if (score >= 30) return "moderate";
  return "safe";
}

export const LEVEL_LABEL: Record<Level, string> = {
  safe: "Safe",
  moderate: "Yellow Alert",
  high: "Orange Alert",
  danger: "Red Alert",
};

export function formatHour(hour: number): string {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${suffix}`;
}

export interface SafeWindow {
  from: string;
  to: string;
  /** Half-hour slots from 5 AM to 12 PM */
  slots: { start: number; status: SlotStatus }[];
}

/** The higher the score, the later the morning becomes safe. */
export function safeWindow(score: number): SafeWindow {
  const safeFrom = score < 30 ? 5 : Math.round((5 + (score / 100) * 5) * 2) / 2;
  const slots = Array.from({ length: 14 }, (_, i) => {
    const start = 5 + i * 0.5;
    const status: SlotStatus =
      start >= safeFrom ? "safe" : start >= safeFrom - 1 ? "caution" : "danger";
    return { start, status };
  });
  return { from: formatHour(safeFrom), to: formatHour(12), slots };
}

export function formatVisibility(metres: number): string {
  return metres >= 1000 ? `${(metres / 1000).toFixed(1)} km` : `${metres} m`;
}

export interface Explanation {
  yesterday: number;
  today: number;
  direction: "up" | "down" | "same";
  text: string;
}

/** Plain-language reason for the change between yesterday and today. */
export function explain(place: Place, persona: PersonaId): Explanation {
  const yesterday = riskScore(place.yesterday, persona);
  const today = riskScore(place.today, persona);
  const reasons: string[] = [];

  const fogChange = place.yesterday.visibility - place.today.visibility;
  if (fogChange >= 100) reasons.push(`fog got thicker (you can see only ${formatVisibility(place.today.visibility)} now, it was ${formatVisibility(place.yesterday.visibility)})`);
  else if (fogChange <= -100) reasons.push(`fog cleared up (you can see ${formatVisibility(place.today.visibility)} now, it was ${formatVisibility(place.yesterday.visibility)})`);

  const nightChange = place.today.nightTemp - place.yesterday.nightTemp;
  if (nightChange <= -1) reasons.push(`night temperature dropped ${Math.abs(nightChange)} degrees`);
  else if (nightChange >= 1) reasons.push(`the night became ${nightChange} degrees warmer`);

  const chillChange = place.today.windChill - place.yesterday.windChill;
  if (chillChange <= -1) reasons.push(`cold wind makes it feel ${Math.abs(chillChange)} degrees colder`);
  else if (chillChange >= 1) reasons.push(`the wind feels ${chillChange} degrees milder`);

  const direction = today > yesterday ? "up" : today < yesterday ? "down" : "same";
  const because =
    reasons.length === 0
      ? "fog, wind and night temperature are almost the same as yesterday"
      : reasons.length === 1
        ? (reasons[0] ?? "")
        : `${reasons.slice(0, -1).join(", ")} and ${reasons[reasons.length - 1] ?? ""}`;
  return { yesterday, today, direction, text: `Yesterday ${yesterday}, Today ${today} because ${because}.` };
}
