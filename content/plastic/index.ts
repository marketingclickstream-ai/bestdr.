import type { PlasticTopic } from "../types";
import { tummyTuck } from "./tummy-tuck";
import { rhinoplasty } from "./rhinoplasty";
import { breastAugmentation } from "./breast-augmentation";
import { breastReduction } from "./breast-reduction";
import { blepharoplasty } from "./blepharoplasty";
import { otoplasty } from "./otoplasty";
import { armLift } from "./arm-lift";
import { thighLift } from "./thigh-lift";
import { neckLift } from "./neck-lift";
import { browLift } from "./brow-lift";
import { bodyLift } from "./body-lift";
import { scarRevision } from "./scar-revision";
import { facelift } from "./facelift";
import { chinAugmentation } from "./chin-augmentation";
import { cheekAugmentation } from "./cheek-augmentation";
import { breastLift } from "./breast-lift";
import { mommyMakeover } from "./mommy-makeover";
import { earlobeRepair } from "./earlobe-repair";

/**
 * Release 5: eighteen pillars (hub, national cost page, one city page in each of Delhi, Gurgaon, Lucknow and Kanpur).
 * One entry per slug, as the contract in content/types.ts asks. Slugs and menu groups live in content/slugs.ts.
 */
export const plasticTreatments: PlasticTopic[] = [
  tummyTuck,
  rhinoplasty,
  breastAugmentation,
  breastReduction,
  blepharoplasty,
  otoplasty,
  armLift,
  thighLift,
  neckLift,
  browLift,
  bodyLift,
  scarRevision,
  facelift,
  chinAugmentation,
  cheekAugmentation,
  breastLift,
  mommyMakeover,
  earlobeRepair,
];
