import type { PlasticTopic } from "../types";

// Release 5: arm-lift, thigh-lift, neck-lift, brow-lift, body-lift and scar-revision were promoted to full pillars
// (hub, cost page and four city pages each) in their own files. No cost-only topic remains.
// The export stays so that content/plastic/index.ts keeps compiling until it drops the import.
export const plasticCostOnlyTopics: PlasticTopic[] = [];
