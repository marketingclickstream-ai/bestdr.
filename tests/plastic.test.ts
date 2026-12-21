import { describe, expect, it } from "vitest";
import { fixtures } from "@/lib/data/fixtures";
import { PLASTIC_CITY_PAGE_SLUGS, PLASTIC_CITY_SLUGS, PLASTIC_GROUPS, PLASTIC_PILLAR_SLUGS, cityPageAllowed, isCostOnly } from "@/content/slugs";
import { buildRegistry, cityPageStatus, resolveSlug, sitemapPaths } from "@/lib/pages";
import { groupPlastic, hasHub } from "@/lib/topic";

const NOW = new Date("2026-11-10");
const pillars = [...PLASTIC_PILLAR_SLUGS] as string[];

describe("plastic surgery catalog (release 5)", () => {
  it("has 18 pillars, 4 cities and 72 allowed pairs from one constant", () => {
    expect(pillars).toHaveLength(18);
    expect(new Set(pillars).size).toBe(18);
    expect(PLASTIC_CITY_SLUGS).toHaveLength(4);
    expect(PLASTIC_CITY_PAGE_SLUGS).toHaveLength(72);
    for (const t of pillars) for (const c of PLASTIC_CITY_SLUGS) expect(cityPageAllowed(t, c), `${t}-in-${c}`).toBe(true);
  });
  it("rejects other cities and the topics that are not built", () => {
    expect(cityPageAllowed("tummy-tuck", "pune")).toBe(false);
    expect(cityPageAllowed("tummy-tuck", "mumbai")).toBe(false);
    for (const slug of ["labiaplasty", "bbl", "hymenoplasty", "v-line-jaw"]) {
      expect(resolveSlug(fixtures, slug)).toBeNull();
      expect(resolveSlug(fixtures, `${slug}-in-delhi`)).toBeNull();
    }
    expect(resolveSlug(fixtures, "tummy-tuck-in-pune")).toBeNull();
  });
  it("no longer has a cost-only kind: the six promoted topics have hubs", () => {
    for (const s of ["arm-lift", "thigh-lift", "neck-lift", "brow-lift", "body-lift", "scar-revision"]) {
      expect(isCostOnly(s)).toBe(false);
      expect(pillars).toContain(s);
      expect(hasHub({ slug: s })).toBe(true);
      expect(resolveSlug(fixtures, s)?.kind).toBe("treatment");
    }
  });
  it("registry has one surgical entry per pillar, with related slugs that exist", () => {
    const slugs = new Set(fixtures.treatments.map((t) => t.slug));
    for (const s of pillars) {
      const t = fixtures.treatments.find((x) => x.slug === s);
      expect(t, s).toBeDefined();
      expect(t!.category).toBe("surgery");
      expect(t!.nationalRange).toBeUndefined();
      for (const r of t!.related) expect(slugs.has(r), `${s} related ${r}`).toBe(true);
    }
  });
  it("every pillar is in exactly one menu group", () => {
    const all = PLASTIC_GROUPS.flatMap((g) => [...g.slugs]) as string[];
    expect(all.sort()).toEqual([...pillars].sort());
    expect(PLASTIC_GROUPS.map((g) => g.label)).toEqual(["Face and neck", "Breast", "Body", "Ears and scars"]);
    const grouped = groupPlastic(fixtures.treatments.filter((t) => t.category === "surgery"), (t) => t.slug);
    expect(grouped.map((g) => g.label)).toEqual(["Face and neck", "Breast", "Body", "Ears and scars"]);
  });
  it("has a city page for every pair, and none for any other", () => {
    const have = fixtures.pages.filter((p) => pillars.includes(p.treatmentSlug)).map((p) => `${p.treatmentSlug}-in-${p.citySlug}`).sort();
    expect(have).toEqual([...PLASTIC_CITY_PAGE_SLUGS].sort());
    expect(fixtures.pages.every((p) => cityPageAllowed(p.treatmentSlug, p.citySlug))).toBe(true);
  });
  it("resolves all 72 city pages and 18 hubs", () => {
    for (const slug of PLASTIC_CITY_PAGE_SLUGS) expect(resolveSlug(fixtures, slug)?.kind, slug).toBe("city-treatment");
    for (const s of pillars) expect(resolveSlug(fixtures, s)?.kind, s).toBe("treatment");
  });
  it("stays noindex and out of the sitemap while prices are sample or null, with no facility or reviewer", () => {
    const paths = sitemapPaths(fixtures);
    const reg = buildRegistry(fixtures, NOW);
    for (const slug of PLASTIC_CITY_PAGE_SLUGS) {
      expect(paths, slug).not.toContain(`/${slug}`);
      expect(reg.get(`/${slug}`), slug).toBe(false);
      const hit = resolveSlug(fixtures, slug);
      if (hit?.kind === "city-treatment") expect(cityPageStatus(fixtures, hit.treatment, hit.city, hit.page, NOW).indexable, slug).toBe(false);
    }
    for (const s of pillars) expect(paths, `/cost/${s}`).not.toContain(`/cost/${s}`);
  }, 60_000);
});
