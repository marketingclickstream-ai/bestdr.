// Topic slugs in one place. Content files and links should import these instead of typing the slug.

/**
 * Botulinum toxin page slug. Option B (generic name) is the default; the lawyer decides on "/botox-treatment".
 * Changing it is this one line. next.config.ts redirects the other spelling to this one.
 */
export const TOXIN_SLUG = "botulinum-toxin-injections";
export const TOXIN_ALT_SLUG = TOXIN_SLUG === "botulinum-toxin-injections" ? "botox-treatment" : "botulinum-toxin-injections";

export const SLUGS = {
  acne: "acne-treatment",
  hydrafacial: "hydrafacial",
  toxin: TOXIN_SLUG,
  antiAging: "anti-aging-treatment",
  prp: "prp-treatment",
  hairTransplant: "hair-transplant",
} as const;

/** The four cities every skin and hair topic has a page for. */
export const SKIN_HAIR_CITY_SLUGS = ["delhi", "gurgaon", "lucknow", "kanpur"] as const;

// ------------------------------------------------------------------ plastic surgery expansion (release 5)
/** Every plastic surgery procedure with a hub (/<slug>), a national cost page and a city page in each of the four cities. */
export const PLASTIC_PILLAR_SLUGS = [
  "tummy-tuck", "rhinoplasty", "breast-augmentation", "breast-reduction", "blepharoplasty", "otoplasty",
  "arm-lift", "thigh-lift", "neck-lift", "brow-lift", "body-lift", "scar-revision",
  "facelift", "chin-augmentation", "cheek-augmentation", "breast-lift", "mommy-makeover", "earlobe-repair",
] as const;
/** Release 4 cost-only kind. Empty since release 5: every procedure is a full pillar. Kept so older imports compile. */
export const PLASTIC_COST_ONLY_SLUGS = [] as const;

/** The four cities every plastic, skin and hair topic has a page for. */
export const PLASTIC_CITY_SLUGS = ["delhi", "gurgaon", "lucknow", "kanpur"] as const;

/** Menu groups for plastic surgery navigation. Every pillar appears in exactly one group. */
export const PLASTIC_GROUPS: readonly { id: string; label: string; slugs: readonly (typeof PLASTIC_PILLAR_SLUGS)[number][] }[] = [
  { id: "face-neck", label: "Face and neck", slugs: ["facelift", "rhinoplasty", "blepharoplasty", "brow-lift", "neck-lift", "chin-augmentation", "cheek-augmentation"] },
  { id: "breast", label: "Breast", slugs: ["breast-augmentation", "breast-lift", "breast-reduction"] },
  { id: "body", label: "Body", slugs: ["tummy-tuck", "mommy-makeover", "arm-lift", "thigh-lift", "body-lift"] },
  { id: "ears-scars", label: "Ears and scars", slugs: ["otoplasty", "earlobe-repair", "scar-revision"] },
];

/**
 * The only plastic surgery city pages that exist: every pillar x every city (18 x 4 = 72), generated, one constant.
 * Anything else (for example /tummy-tuck-in-pune) is a 404.
 */
export const PLASTIC_CITY_PAGE_SLUGS: readonly string[] = PLASTIC_PILLAR_SLUGS.flatMap((t) => PLASTIC_CITY_SLUGS.map((c) => `${t}-in-${c}`));

export const isPlasticPillar = (slug: string): boolean => (PLASTIC_PILLAR_SLUGS as readonly string[]).includes(slug);
export const isCostOnly = (slug: string): boolean => (PLASTIC_COST_ONLY_SLUGS as readonly string[]).includes(slug);

/** The (treatment, city) pairs behind PLASTIC_CITY_PAGE_SLUGS. */
export const PLASTIC_CITY_PAIRS: readonly { treatmentSlug: string; citySlug: string }[] = PLASTIC_PILLAR_SLUGS.flatMap((t) =>
  PLASTIC_CITY_SLUGS.map((c) => ({ treatmentSlug: t, citySlug: c })),
);

/** True when a city page may exist for this pair. Topics outside the plastic expansion keep every city. */
export function cityPageAllowed(treatmentSlug: string, citySlug: string): boolean {
  if (isCostOnly(treatmentSlug)) return false;
  if (!isPlasticPillar(treatmentSlug)) return true;
  return PLASTIC_CITY_PAGE_SLUGS.includes(`${treatmentSlug}-in-${citySlug}`);
}

/** Reviewer slots (content/reviewers.ts). Unassigned placeholders until a real reviewer is appointed. */
export const REVIEWER_IDS = {
  plasticSurgeon: "reviewer-plastic-surgeon",
  dermatologist: "reviewer-dermatologist",
  hairSpecialist: "reviewer-hair-specialist",
  legacySample: "sample-reviewer",
} as const;
