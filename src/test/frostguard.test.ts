import { describe, expect, it } from "vitest";
import { explain, findLocation, levelFor, riskScore, safeWindow, type PersonaId } from "@/lib/frostguard";

const personas: PersonaId[] = ["farmer", "driver", "elderly", "student", "parent"];
const levelOf = (query: string, persona: PersonaId) => {
  const location = findLocation(query);
  if (!location) throw new Error(`no location for ${query}`);
  return levelFor(riskScore(location.place.today, persona));
};

describe("winter risk by city", () => {
  it.each(personas)("Delhi and Lucknow are red alert for %s", (persona) => {
    expect(levelOf("110001 Delhi", persona)).toBe("danger");
    expect(levelOf("226001 Lucknow", persona)).toBe("danger");
  });
  it.each(personas)("Hyderabad is moderate for %s", (persona) => {
    expect(levelOf("500049 Hyderabad", persona)).toBe("moderate");
  });
  it.each(personas)("Chennai is safe for %s", (persona) => {
    expect(levelOf("Chennai", persona)).toBe("safe");
  });
});

describe("location lookup", () => {
  it("finds a city from a PIN alone", () => {
    expect(findLocation("500049")?.place.name).toBe("Hyderabad");
    expect(findLocation("226001")?.place.name).toBe("Lucknow");
  });
  it("falls back to the postal region for an unlisted PIN", () => {
    expect(findLocation("530001")?.estimated).toBe(true);
  });
  it("rejects text it cannot place", () => {
    expect(findLocation("Atlantis")).toBeNull();
    expect(findLocation("  ")).toBeNull();
  });
});

describe("safe window and explanation", () => {
  it("opens later when risk is higher and always covers 5 AM to 12 PM", () => {
    const high = safeWindow(90);
    const low = safeWindow(10);
    expect(high.from).toBe("9:30 AM");
    expect(low.from).toBe("5:00 AM");
    expect(high.slots).toHaveLength(14);
    expect(low.slots.every((slot) => slot.status === "safe")).toBe(true);
  });
  it("says risk went up in Delhi and down in Chennai", () => {
    const delhi = findLocation("Delhi");
    const chennai = findLocation("Chennai");
    if (!delhi || !chennai) throw new Error("missing city");
    const up = explain(delhi.place, "driver");
    expect(up.direction).toBe("up");
    expect(up.text).toContain("night temperature dropped 4 degrees");
    expect(explain(chennai.place, "driver").direction).toBe("down");
  });
});
