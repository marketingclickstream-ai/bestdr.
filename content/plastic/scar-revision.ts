import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// scar-revision: hub, national cost page, cost lines, FAQs and four city pages (Delhi, Gurgaon, Lucknow, Kanpur).
// Rules applied: no outcome promise, no counts, no named facility or doctor, no figure for price.
// Promoted from the cost-only file in release 5. Sample data / To be confirmed on every price line.

const SCAR = "scar-revision";

const scarCosts: CostLine[] = [
  line(SCAR, 1, "Consultation and scar assessment", "The doctor and how the scar formed"),
  line(SCAR, 2, "Surgical excision and re-closure of a wide scar", "Size, place and anaesthesia"),
  line(SCAR, 3, "Release of a tight scar (contracture)", "Size, joint involvement and technique"),
  line(SCAR, 4, "Injections and silicone care for a raised scar, per visit", "Number of visits and the doctor"),
  line(SCAR, 5, "Procedures for acne scars, per session", "See the acne treatment page for the skin team's options"),
  line(SCAR, 6, "Dressings, garments and follow-up", "Ask in writing before you book"),
];

const scarCostPage: NationalCostPage = {
  seoTitle: "Scar Revision Cost in India: Scar Type and Total Bill",
  metaDescription: "How scar revision cost is built: type of scar, size and place, one step or several, and how many visits. Ranges follow real, dated quotes only.",
  h1: "Scar revision cost in India",
  answer: "The cost of scar revision follows the type of scar (wide, raised, tight or pitted), its size and place, and whether one operation or several visits are needed. No price is shown yet. A range will be added per type of care once dated quotes exist.",
  unit: "total",
  rangeHeading: "Sample totals by type of care",
  rangeCaption: "Rows show types of care, not a bill to be summed.",
  planner: {
    heading: "Identify the scar before you ask for the price",
    formula: "Total = assessment + (surgery or injections or a course of sessions) + dressings and garments + follow-up over months",
    steps: [
      "Ask the doctor what type your scar is and how long ago it formed.",
      "Ask whether the scar is mature, because many doctors wait before surgery. A scar can look red and raised for many months and settle.",
      "Ask whether the plan is one operation, a series of visits or both.",
      "Ask whether follow-up care, such as silicone or pressure garments, is in the price.",
      "Ask how the doctor will judge whether the scar has improved, and what that costs.",
    ],
  },
  extraSections: [
    {
      id: "scar-types",
      heading: "Scar types and the plan each one may need",
      tocLabel: "Scar types",
      lead: "No single price fits scar revision, because scars are not one problem. The table lists common types and what a doctor may consider. A doctor decides. {pending}",
      table: {
        caption: "General notes by scar type. A doctor examines the scar first.",
        head: ["Scar type", "What it looks and feels like", "What a doctor may consider", "Why the cost moves"],
        rows: [
          ["Wide or stretched scar", "Flat but wide, often after surgery or injury under tension", "Cutting out the scar and closing it again", "An operation, with anaesthesia and stitches"],
          ["Hypertrophic scar", "Raised and red but within the original wound", "Silicone, pressure, injections or surgery in selected cases", "Number of visits over months"],
          ["Keloid", "Raised and growing beyond the wound, often itchy", "A combined plan, because a keloid can return after cutting", "More visits and a higher chance of repeat care"],
          ["Contracture scar", "Tight, pulling at skin or a joint, often after a burn", "Releasing the tightness with surgery, sometimes with skin from elsewhere", "A larger operation and a longer plan"],
          ["Acne scar", "Pitted or uneven skin from past acne", "Options in the skin team's pages, such as sessions of peels or other procedures. See [acne treatment](/acne-treatment)", "Number of sessions"],
          ["Old, flat, pale scar", "Mature scar that bothers you for appearance", "Sometimes nothing, and a doctor may say so plainly", "Depends on the plan"],
        ],
      },
    },
    {
      id: "wait-and-see",
      heading: "Why waiting is often part of the plan",
      tocLabel: "Why wait",
      paragraphs: [
        "A scar keeps changing for many months. It may be red and raised at first and then soften and fade. Many doctors prefer to wait until a scar has matured before cutting it, and may suggest silicone, massage or sun protection first. Ask the doctor how long to wait for your scar. {pending}",
        "A repeat scar from a second operation can be worse than the first, especially in people who form keloids. Tell the doctor if keloids run in your family or if you have formed one before.",
      ],
    },
    {
      id: "one-step-or-many",
      heading: "One operation, or visits over months",
      tocLabel: "One step or many",
      paragraphs: [
        "Surgery is one bill. Injections, silicone and pressure garments are many small bills over months. Both add up, and they are priced differently. Ask the doctor to give you a plan with the number of visits and what each costs.",
        "Do not assume that a cheaper plan means fewer visits. A keloid plan that starts small can need many reviews. Ask the doctor what a typical course looks like. {pending}",
      ],
    },
  ],
  factors: [
    { factor: "Type of scar", why: "A wide scar, a raised keloid, a tight burn scar and acne pits need different plans." },
    { factor: "Size and place", why: "A large scar on a joint or the face takes more planning and time." },
    { factor: "One step or several", why: "Surgery, injections and scar care over months are each a line in the plan." },
    { factor: "Anaesthesia", why: "Local anaesthesia and general anaesthesia are priced differently." },
    { factor: "Skin grafts or flaps", why: "A contracture release may need skin from another site, which adds time." },
    { factor: "Garments and silicone", why: "Pressure garments and silicone products may be listed separately." },
    { factor: "Follow-up", why: "Review visits and scar care over many months may be separate lines." },
    { factor: "City and clinic", why: "A dermatology clinic and a surgical unit bill differently, and local costs add to the difference." },
  ],
  notIncluded: [
    "A second operation or more injection visits",
    "Pressure garments and silicone products",
    "Skin grafts, if needed",
    "Tests before the operation",
    "Medicines after the procedure",
    "Follow-up visits beyond those in the plan",
    "GST, if shown separately",
    "Time off for wound care and your travel for repeated visits",
  ],
  compareQuotes: [
    "Ask each doctor what type of scar they think you have and what plan they advise.",
    "Compare plans that cover the same type of care and the same number of visits.",
    "Ask which doctor will treat you and where to check their registration.",
    "Ask what happens if the scar returns, and what that costs.",
    "Pay only once a doctor has examined the scar in person.",
  ],
  insurance: "Scar revision for appearance is usually not covered by health policies. A tight scar that limits movement may be treated differently, so check your policy wording and ask your insurer in writing.",
  payment: "Visits and procedures may be billed one by one. No instalment terms are listed, and GST wording is to be confirmed. {tbc}",
  method: "No price for revising a scar appears yet. Each future line will show its source type, the number of dated quotes behind it and the month collected. Three dated quotes from separate sources are needed before the pending label comes off, and no figure from another website is used.",
  faqs: [
    { q: "What decides the cost of scar revision?", a: "The type of scar, its size and place, whether one operation or many visits are needed and the follow-up." },
    { q: "Can a scar be removed?", a: "A scar cannot be removed. A doctor may change how it looks or feels, and sometimes advises leaving it alone." },
    { q: "Why do doctors ask me to wait?", a: "A scar keeps changing for many months, and surgery on an immature scar can make it worse. Ask how long to wait for yours." },
    { q: "Does a keloid come back after surgery?", a: "It can. Doctors often combine surgery with other care, and ask about keloids in your family." },
    { q: "Does insurance cover it?", a: "Usually not for appearance. A tight scar that limits movement may be treated differently. Read your policy and ask the insurer to reply in writing." },
    { q: "Where do I look for acne scar options?", a: "The skin team's pages cover them. See [acne treatment](/acne-treatment)." },
  ],
  sources: [NMC_SOURCE],
};

const T = SCAR;

// ------------------------------------------------------------------ hub
// TODO-VERIFY: every timing, waiting period, dressing period and plan description is a general statement for the plastic surgeon
// reviewer to confirm or replace. Marked {pending} where shown. Legal review is pending for any wording on injections and lasers,
// which stays generic with no product or brand names.

export const scarRevisionDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What scar revision changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar after surgical scar revision, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do after a surgical revision, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/scar-revision#risks",
  priceLabel: "Surgical revision of a scar, usual total bill",
  priceLinkText: "Scar type and the plan",
  costMode: "options",
  costHeading: "What scar revision costs, by type of care",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Ways a doctor can change a scar",
    techniquesCaption: "Plain differences between the approaches. A doctor decides which fits your scar, and sometimes advises leaving it alone.",
    tocTechniques: "Types of scar care",
  },
  tocLabels: { surgery: "What it changes", choices: "Scar types and plans" },
};

export const scarRevisionContent: TreatmentContent = {
  dek: "Scar revision means changing how a scar looks or feels, by surgery, by injections and silicone, by releasing a tight scar or by a mix. A scar cannot be removed, and a doctor sometimes advises waiting or leaving it alone. The [cost](/cost/scar-revision) follows the type of scar and the number of steps. A doctor decides the plan, and the right time is often many months after the injury {pending}.",

  shortAnswers: [
    { q: "Can a scar be removed?", a: "No. A doctor can change how it looks or feels, and sometimes the right advice is to wait or leave it.", href: "#surgery", linkText: "What it changes" },
    { q: "When is the right time?", a: "Often after the scar has matured, which can take many months. Cutting a young, red scar can make it worse.", href: "#timing", linkText: "Timing" },
    { q: "What about keloids?", a: "A keloid can come back after cutting, so doctors usually combine steps and ask about your history.", href: "#keloid", linkText: "Keloid caution" },
    { q: "What comes before surgery?", a: "Silicone, pressure, massage, sun cover and sometimes injections or skin procedures, often tried first.", href: "#non-surgical", linkText: "Non-surgical options" },
  ],

  operation: {
    lead: "Scar revision covers several different steps, and the doctor picks by the type of scar. For a wide scar, the doctor may cut it out and close the wound again with finer stitches. For a tight scar, the doctor may release it and bring in extra skin. For a raised scar, the plan may begin with injections and silicone. A doctor decides whether any of this suits you.",
    body: "A scar changes with time, and a revision makes a new scar of its own. It can look better, but it does not disappear, and in some people the new scar is no better than the old one. Revision for a scar left by a [tummy tuck](/tummy-tuck), a [rhinoplasty](/rhinoplasty) or a [breast reduction](/breast-reduction) is usually planned with the surgeon who did the first operation. Pitted acne scars are covered in the skin team's [acne treatment page](/acne-treatment).",
    caption: "Scar types: a wide scar, a raised scar, a scar beyond the wound edge and a tight scar that pulls on the skin.",
    ask: "What type of scar do I have, how mature is it, and what will you try first?",
    how: [
      "Consultation: the doctor looks at the scar, feels its thickness and tightness, and asks how it formed, how old it is and what you have already tried.",
      "History: past keloids, healing problems, family history, diabetes, smoking and skin medicines are reviewed. Photographs may be taken for comparison.",
      "Plan: the doctor says whether to wait, to try silicone, pressure or injections, or to operate, and in what order.",
      "Anaesthesia: usually local anaesthesia. A large or tight scar may need sedation or general anaesthesia.",
      "Procedure: for a surgical revision, the scar is cut out or reshaped and closed in layers. For a tight scar, it is released and the gap is filled with local skin or a graft.",
      "Aftercare: dressings, tape or silicone, sun cover and sometimes pressure are used for months. Follow-up visits decide whether more is needed.",
      "Review: improvement is judged over months, because a new scar takes about a year to settle {pending}.",
    ],
    whoItSuits: [
      { term: "A mature scar that bothers you", text: "Adults with a scar that has stopped changing, which is wide, uneven, raised or tight and which affects looks or movement." },
      { term: "Realistic expectations", text: "People who accept that a revision changes a scar and does not remove it, and who can wait for the result." },
      { term: "Healing in good order", text: "People who do not smoke, whose diabetes is controlled and who have not formed severe keloids that the doctor has not planned for." },
      { term: "Willingness to follow aftercare", text: "People who can tape, massage, protect from the sun and attend visits for months." },
    ],
  },

  techniques: {
    lead: "A doctor often combines steps. Ask which step comes first, which can be skipped and what each one costs.",
    rows: [
      { name: "Waiting, silicone and massage", how: "Silicone sheets or gel, gentle massage and sun cover while the scar matures", often: "Young scars, and raised scars that may settle", ask: "How long should I try this before deciding on anything else?" },
      { name: "Injections into a raised scar", how: "A doctor injects medicine into a thick scar at intervals to flatten it", often: "Hypertrophic scars and keloids, as part of a plan", ask: "How many visits, and what are the effects on the skin around the scar?" },
      { name: "Cutting out and re-closing", how: "The scar is cut out and the wound is closed in layers with fine stitches, sometimes in a zig-zag line", often: "Wide, stretched or poorly placed scars that are mature", ask: "Will the new scar be narrower, and could it be wider?" },
      { name: "Release of a tight scar", how: "A tight band is released, and the gap is filled with nearby skin or a graft", often: "Contracture scars, often after burns, that limit movement", ask: "Will I need physiotherapy, and for how long?" },
      { name: "Skin procedures for surface scars", how: "Sessions of peels, microneedling or light-based care to change surface texture", often: "Shallow acne scars and surface irregularity", ask: "How many sessions, and what is the plan if the scar does not respond?" },
    ],
    note: "Pitted acne scars have their own pages with the skin team. See [acne treatment](/acne-treatment), [PRP treatment](/prp-treatment) and the [anti-ageing page](/anti-aging-treatment).",
  },

  extraSections: [
    {
      id: "scar-types",
      heading: "Scar types and the plan each may need",
      tocLabel: "Scar types",
      lead: "No single plan fits every scar. The table lists common types and what a doctor may consider. A doctor examines the scar first. {pending}",
      table: {
        caption: "General guide by scar type.",
        head: ["Scar type", "What it looks and feels like", "What a doctor may consider", "Ask"],
        rows: [
          ["Wide or stretched scar", "Flat but wide, often on the back, shoulder, knee or after a surgery under tension", "Cutting it out and closing it again, once it has matured", "Why did it widen, and what will you do to stop it widening again?"],
          ["Hypertrophic scar", "Raised, red and firm, but within the edge of the original wound", "Silicone, pressure, injections, then surgery in selected cases", "How long before I know whether it will settle?"],
          ["Keloid", "Raised and growing beyond the wound edge, often itchy or tender", "A combined plan, because a keloid can return after cutting", "What is your plan to lower the chance of it returning?"],
          ["Contracture scar", "Tight and pulling on the skin or a joint, often after a burn", "Releasing the tightness with surgery, skin cover and physiotherapy", "What movement can I expect to regain?"],
          ["Atrophic or pitted scar", "Sunken, often from acne or chickenpox", "Skin team options, such as sessions of peels or other procedures", "Which skin page is relevant to my scar?"],
          ["Pigment change", "Dark or pale patch where the skin healed", "Sun cover, skin care and time, with a skin doctor's advice", "Is this a colour change and not a texture change?"],
        ],
      },
    },
    {
      id: "timing",
      heading: "Timing: why waiting is often the first step",
      tocLabel: "Timing",
      paragraphs: [
        "A scar keeps changing for many months. It is often red, raised and itchy at first, then softens, flattens and fades. Many doctors prefer to wait until the scar has matured, often six to twelve months or more, before cutting it. Surgery on a scar that would have settled can give a worse scar. Ask the doctor how long to wait for yours. {pending}",
        "Waiting is not doing nothing. Silicone, massage, sun cover and avoiding tension on the area all help while the scar matures. A scar over a joint, or one that limits movement, may need action sooner, and the doctor should say so.",
      ],
    },
    {
      id: "non-surgical",
      heading: "Non-surgical options and where to read about them",
      tocLabel: "Non-surgical options",
      paragraphs: [
        "Many scars improve without an operation. Silicone sheets or gel, massage, pressure garments for burn scars and strict sun cover on a fresh scar are the common first steps. For a raised scar, a doctor may inject medicine into it at intervals. For shallow surface scars, skin procedures such as peels, microneedling and light-based care are common, and the skin team covers them.",
        "Read the skin team's pages for these: [acne treatment](/acne-treatment) for acne and pitted scars, [PRP treatment](/prp-treatment) for the blood-based option some clinics use, and the [anti-ageing page](/anti-aging-treatment) for skin texture. Each page says what the option can and cannot do. Results vary, and a doctor decides what fits.",
      ],
    },
    {
      id: "keloid",
      heading: "Keloid caution",
      tocLabel: "Keloid caution",
      paragraphs: [
        "A keloid grows beyond the edge of the original wound and often itches or hurts. Cutting out a keloid alone can lead to a larger keloid. Doctors usually combine steps, such as injections before or after the operation, pressure or other care, and they follow the scar for many months. Even then it can return. Ask what the plan is and what the doctor will do if it does. {pending}",
        "Keloids are more common in some families and some skin types, and they often follow ear piercing, acne, a vaccination mark or a surgical scar on the chest or shoulder. Tell the doctor if you have formed a keloid before, even a small one, and before any new surgery or piercing, tell that doctor too.",
        "Be careful with home remedies, oils and pastes on a keloid. Ask the doctor what you may apply and what to avoid.",
      ],
    },
    {
      id: "anaesthesia",
      heading: "Anaesthesia in general terms",
      tocLabel: "Anaesthesia",
      paragraphs: [
        "Most scar revisions are done under local anaesthesia, where the area is numbed and you stay awake. A large scar, a scar on a child or a release of a contracture may need sedation or general anaesthesia. The doctor and the anaesthetist decide which fits.",
        "Tell the doctor about every medicine, past reactions to anaesthesia, bleeding problems and skin medicines used for acne. Ask whether stitches dissolve, and when they come out.",
      ],
    },
    {
      id: "questions",
      heading: "Questions to put to your doctor before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "What type of scar do I have, and how mature is it?",
        "What do you advise first, and what can wait?",
        "What will the scar look like after the revision, and how could it look worse?",
        "How many visits does your plan need, and what does each cost?",
        "If it is a keloid, what is your plan if it returns?",
        "Which steps are surgery, which are injections and which are skin procedures?",
        "How long is the aftercare, and what does it cost?",
        "What is the plan if the scar does not improve?",
      ],
    },
    {
      id: "price-drivers",
      heading: "What moves the price",
      tocLabel: "Price drivers",
      lead: "No price is shown yet. These are the lines that change a quote.",
      bullets: [
        "The type of scar, its size and where it sits.",
        "One operation, or injection visits and sessions over months.",
        "Local anaesthesia or sedation.",
        "A graft or skin cover, if a tight scar is released.",
        "Silicone, garments and dressings.",
        "The number of review visits.",
      ],
      note: { label: "Next", text: "Read the [scar revision cost page](/cost/scar-revision) for the line-by-line quote checker." },
    },
  ],

  recovery: {
    lead: "Recovery looks like this after a surgical revision, though your doctor sets your own plan. A course of injections or sessions has its own schedule. The days and weeks below are general figures that the reviewer will confirm or replace. {pending}",
    body: "Expect a dressing, mild swelling, tightness at the new wound and itching as it heals. Avoid pulling on the wound, keep it covered from the sun and follow the aftercare closely, because the first weeks decide much of the new scar.",
    highlights: [
      { pre: "about", big: "1 to 2 weeks", text: "Before stitches usually come out, and many return to light work" },
      { pre: "about", big: "6 weeks", text: "Before stretching, lifting or exercise near the scar are usually allowed" },
      { pre: "months", big: "6 to 12", text: "The new scar matures and fades" },
    ],
    timeline: [
      { when: "Day 0 to 2", notice: "A numb area, a dressing, mild soreness and swelling", doThis: "Keep the dressing clean and dry. Rest the area. Take medicines as prescribed." },
      { when: "Day 3 to 7", notice: "Swelling and bruising peak. The wound edge is pink", doThis: "Avoid stretching the area. Keep the dressing on. Attend the first review." },
      { when: "Week 2", notice: "Stitches out, or a suture line with tape. The wound is closed but fragile", doThis: "Tape or silicone as advised. No stretching or heavy work." },
      { when: "Week 3 to 6", notice: "The scar is red, firm and a little raised. Itching is common", doThis: "Gentle massage once the doctor agrees. Sun cover. Do not pick at the scar." },
      { when: "Month 3", notice: "The scar is still pink and firm. It starts to soften", doThis: "Review. Ask whether injections or any further step are needed." },
      { when: "Month 6", notice: "The scar is paler and flatter in most people", doThis: "Continue sun cover and silicone as advised. Review." },
      { when: "Month 12", notice: "The scar has largely matured", doThis: "Final review. Discuss any further step only now." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 6"],
      rows: [
        { label: "Desk work", cells: [{ state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Washing the area", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Massage the scar", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Sun without cover", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }] },
        { label: "Gym or strenuous work", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. The scar changes for many months, and it varies with the type, the place, your skin and your care. Keep weddings, travel and photographs well clear.",
  },

  risks: {
    lead: "Every procedure carries risk. The ten below come up most often, with a plain description and a question for each. Your doctor will go through the full list for you.",
    rows: [
      { risk: "A wider or worse scar", means: "The new scar can be wider, raised or darker than the old one, especially if the old scar was not yet mature.", ask: "How do you lower this chance, and what is the plan if it happens?" },
      { risk: "Keloid recurrence", means: "A keloid can return after surgery and grow larger.", ask: "What is your plan for a keloid, and how long do you follow it?" },
      { risk: "Infection", means: "Redness, heat, pus or fever at the wound.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "Wound opening", means: "The new wound can open under tension, especially over joints or the back.", ask: "How do you lower tension on the wound, and how long should I rest the area?" },
      { risk: "Bleeding and bruising", means: "Blood collecting under the skin, sometimes needing a return to the clinic.", ask: "What do you do if I bleed, and where would I be treated?" },
      { risk: "Colour change", means: "The scar or the skin around it can turn darker or paler.", ask: "How do you lower the chance of a colour change, and what sun care do you advise?" },
      { risk: "Numbness and altered feeling", means: "The skin round the scar can feel numb or odd for months.", ask: "How long does it usually last?" },
      { risk: "Tightness returning", means: "A released contracture can tighten again without physiotherapy and pressure.", ask: "What do I need to do to keep the release open, and for how long?" },
      { risk: "Skin changes from injections", means: "Injections can thin or lighten the skin round a scar, or show small vessels.", ask: "How do you reduce these changes, and how many injections are planned?" },
      { risk: "Anaesthesia risks", means: "Reactions and nausea are uncommon with local anaesthesia and higher with sedation or general anaesthesia.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your doctor at once for fever, spreading redness or heat, pus, severe pain, a fast-growing swelling or a wound that opens. If your doctor is unreachable, go to an emergency department at once.",
    wait: [
      "The scar is still young, red and changing, and your doctor advises waiting",
      "You smoke or use nicotine and have not stopped as advised",
      "Your diabetes is uncontrolled",
      "You have an active skin infection or rash near the scar",
      "You formed a keloid before and have no plan for it",
      "You took a skin medicine for acne recently and have not told the doctor",
      "You expect the scar to disappear",
      "You cannot follow weeks of aftercare, including sun cover",
    ],
    tell: [
      "How the scar formed and when",
      "Past keloids or wide scars in you or your family",
      "All medicines, supplements, skin creams and blood thinners",
      "Skin medicines for acne, now or in the past year",
      "Diabetes, bleeding or healing problems",
      "Smoking, nicotine and alcohol",
    ],
  },

  patientQuestions: [
    { q: "What type of scar do I have?", href: "#scar-types", linkText: "Read: scar types" },
    { q: "Should I wait?", href: "#timing", linkText: "Read: timing" },
    { q: "Are there options without surgery?", href: "#non-surgical", linkText: "Read: non-surgical options" },
    { q: "Is my scar a keloid?", href: "#keloid", linkText: "Read: keloid caution" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
    { q: "What do I ask the doctor?", href: "#questions", linkText: "Read: questions to ask" },
  ],

  quoteProcess: [
    { title: "A coordinator takes your first call", text: "Phone or WhatsApp. Tell them your town, the place and age of the scar and your questions. Nobody should push you to book on this call." },
    { title: "A doctor examines the scar", text: "In person, in good light. Photos give a first view, but the scar type and the plan are decided at the examination." },
    { title: "The plan arrives in writing", text: "It names the scar type, the steps in order and the number of visits, and lists the doctor, the place and the price of each step." },
    { title: "You take your time", text: "Put two plans side by side for the same scar and the same number of visits. No package is paid before the examination." },
    { title: "Care after the procedure", text: "A call after the procedure, visits for the wound, and reviews that continue over months." },
  ],

  quoteChecks: [
    "name the scar type and say how the doctor judged it?",
    "list each step and its price, as surgery, injections or sessions?",
    "say how many visits are planned and what an extra one costs?",
    "state whether silicone, garments and dressings are included?",
    "explain the plan if the scar does not improve or returns?",
    "say what aftercare is in the price and for how long?",
  ],

  extras: [
    "More injection visits or sessions",
    "Pressure garments and silicone products",
    "A skin graft, if needed",
    "Tests before the operation",
    "Medicines after the procedure",
    "GST, if shown separately",
    "Physiotherapy for a released scar",
    "Travel for repeated visits, and your time off work",
  ],
  insurance:
    "Insurance. Scar revision for appearance is usually not covered by health policies. A scar that limits movement, such as a burn contracture, may be treated differently, so read your policy wording and put the question to your insurer in writing before you book. Cashless approval is never promised here.",
  payment:
    "Payment. Visits and procedures may be billed one by one, and clinics and lenders set their own payment methods. None are listed here. Keep your money back until the scar has been examined. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "Medical review is pending. A reviewer name, qualification and date will appear once a registered plastic surgeon or dermatologist signs off.",
    "The timing, waiting periods, dressing periods and plan descriptions are general and await the reviewer. Legal review of wording on injections and lasers is pending.",
    "No satisfaction or complication figure appears, because none has been verified.",
    "Insurance and payment wording is general and still to be confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all cities): road times, station and airport names, metro and expressway status, stays and follow-up arrangements are
// general and must be checked against the partner facility and a dated public source before any page leaves noindex.

const srDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Scar Revision in Delhi: Cost, Types, Timing",
  h1: "Scar revision in Delhi",
  metaDescription: "Scar revision in Delhi: sample cost lines, scar types and timing, sun and pollution on a fresh scar, referral from other cities and how a plastic surgeon and a dermatologist divide the work.",
  intro: "The sample total for scar revision in Delhi depends on the scar type, its place and whether the plan is one operation or visits over months. No partner facility is confirmed in Delhi yet, so no price is shown. Delhi patients plan around strong sun and pollution on a fresh scar, and often see both a plastic surgeon and a dermatologist.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Delhi has hospitals, day-care units and many skin clinics. A scar may need steps from both a plastic surgeon and a dermatologist, so ask who plans the whole course. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital, day-care surgical unit or skin clinic in Delhi, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "A doctor who names the scar type", why: "A wrong type means a wrong plan", ask: "Which scar type is mine, and how did you decide?" },
      { check: "One plan across both fields", why: "Many scars need steps from surgery and skin care", ask: "Who does which step, and who holds the whole plan?" },
      { check: "A year of reviews", why: "A scar changes for months", ask: "How many reviews are in the price, and can I be seen if the scar changes?" },
    ],
  },
  travel: {
    intro: "Delhi patients come from the NCR and from many states. A scar visit is short, but a course of injections or sessions means repeated trips. The questions are how many visits the plan needs and how to shield a fresh scar from sun on the way.",
    airport: "Indira Gandhi International Airport (to be verified). Some travellers come in by road or rail from other states. Cover the scar from sun during the transfer.",
    station: "New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar (to be verified). Cover the scar from sun and dust on the platform.",
    stayDays: "To be confirmed by the partner. A minor revision is usually day care, and a larger release may need a night {pending}",
    metro: "Delhi's metro is wide, though a fresh scar on the face, hands or legs should stay out of strong sun and crowd. Plan the clothing and the route before each visit.",
    roadTimes: [
      { from: "Noida", time: "45 to 120 min", tip: "For a course of visits, ask for slots that avoid the peak hours" },
      { from: "Ghaziabad", time: "45 to 120 min", tip: "From Ghaziabad, ask whether some visits can be bundled to save trips" },
      { from: "Faridabad", time: "45 to 100 min", tip: "From Faridabad, ask whether a review can be a photograph and a call when the scar is settling" },
      { from: "Gurgaon", time: "45 to 120 min", tip: "From Gurgaon, compare local options before you commit to a long course" },
    ],
    privacyNote: "A visible scar and a long course raise questions. Decide who is told what, and ask the clinic to keep the procedure name out of calls and messages.",
    mapCaption: "Roads into Delhi from the NCR and other states, no building shown, drawn for scar revision visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Delhi unit or clinic that will do scar revision, and what it does in a single visit", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi UV index and air quality by month (IMD and CPCB records, with dates)", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: how a plastic surgeon and a dermatologist share scar care in a partner Delhi facility", source: "", asOf: "" },
  ],
  usefulness: "For people in Delhi and the NCR who want to know how scar care fits strong sun, pollution and pigment change on a fresh scar, a plastic surgeon and dermatologist who both treat scars, and a course of visits that must fit a metro commute.",
  localCopy: [
    "In Delhi the sun and the air decide how a fresh scar behaves, so sun cover is part of the plan from day one.",
    "Plastic surgeons and dermatologists both treat scars here, so a clear division of steps matters.",
    "A long course of visits needs a calendar that fits the metro and the office.",
  ],
  localNotes: [
    { heading: "Sun on a fresh scar", text: "Delhi summers bring strong sun and long days, and a fresh scar darkens easily in it. Ask which sun cover to use on the scar, whether a hat or clothing is better than a cream and how many months to keep it up. A scar on the face or hands needs the most care. {pending}" },
    { heading: "Pollution, grit and the dressing", text: "Delhi air carries dust and grit, especially in winter. A fresh wound needs a clean dressing, and a sweaty one can rub. We make no claim about what air does to scars. Ask the doctor how to keep the wound clean on a bad air day and what to do if it looks wet or red." },
    { heading: "A plastic surgeon and a dermatologist", text: "In Delhi, both plastic surgeons and dermatologists see scar patients, and the steps overlap. Ask who plans the whole course and who does each step, and make sure two doctors are not giving you the same treatment twice. Ask for one written plan. {pending}" },
    { heading: "Patients from other states", text: "People from Punjab, Uttar Pradesh, Bihar and further come to Delhi for scar care, often after burns or accidents. Ask whether an assessment can begin from photographs, whether some visits can be local and how many trips the plan needs." },
  ],
  sections: [
    {
      heading: "Strong sun, pigment and a scar that darkens",
      paragraphs: [
        "A scar that is new or recently revised is more sensitive to sun for months, and in darker skin it can turn darker than the skin around it. Delhi has long, bright summers, and a motorbike or a metro walk puts the scar in the sun. Ask the doctor which cover to wear, how often to apply a cream and what to do on a long drive with the window open.",
        "A dark scar is not always a bad scar. It can fade over a year, and the doctor can say what to expect. Be wary of anyone who promises to lighten a scar fast, and ask about any cream or procedure a clinic proposes.",
      ],
    },
    {
      heading: "Whom to see first",
      paragraphs: [
        "A plastic surgeon is usually the right first call for a wide, tight or contracted scar, and for a scar from an operation. A dermatologist is often the first call for a raised scar, a keloid or pitted acne scars. Many Delhi patients see both. Ask each what the other would do, and ask for a written plan from the one who will manage the course. The skin team's pages on [acne treatment](/acne-treatment) and [PRP treatment](/prp-treatment) cover the skin side.",
      ],
    },
    {
      heading: "Revising a scar from another operation",
      paragraphs: [
        "Delhi patients often ask about the scar left by a past operation, such as a tummy tuck, a breast operation or a nose operation. The surgeon who did the first operation knows the plan, so start there if you can. If you go to another doctor, bring the operation notes. Ask how long to wait, and whether the scar is likely to settle without a revision. See the [tummy tuck](/tummy-tuck), [breast reduction](/breast-reduction) and [rhinoplasty](/rhinoplasty) pages for what those scars look like.",
      ],
    },
    {
      heading: "A course of visits across a metro city",
      paragraphs: [
        "A plan with injections or sessions means several visits over months. In Delhi, that can mean an hour each way on the metro or in traffic. Ask whether some visits can be combined, whether a review can be a photograph and a call, and whether a clinic nearer home can do some of them. Write down the dates for the first three months before you start.",
      ],
    },
    {
      heading: "Starting before a wedding season",
      paragraphs: [
        "Delhi weddings cluster from autumn to winter, and a scar on the face, neck or hands shows in every photograph. A revision needs months to settle, and a scar can look worse before it looks better. A plan begun a month before a function is a risk. Ask the doctor how far ahead to start and how to cover a fresh scar in the meantime. {pending}",
      ],
    },
  ],
};

const srGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Scar Revision in Gurgaon: Cost, Types, Timing",
  h1: "Scar revision in Gurgaon",
  metaDescription: "Scar revision in Gurgaon: sample cost lines, acne and C-section scars, gym and sports injuries, skin clinic courses and fitting visits around office hours.",
  intro: "The sample total for scar revision in Gurgaon depends on the scar type, its place and whether the plan is one operation or visits over months. No partner facility is confirmed in Gurgaon yet, so no price is shown. Gurgaon patients often ask about acne scars, C-section scars and scars from sport or the gym, and want visits that fit office hours.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Gurgaon has many skin clinics and several large hospitals. Scars are often sold as packages here, so the first question is who examined the scar and chose the plan. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital, day-care surgical unit or skin clinic in Gurgaon, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "A package that states its sessions", why: "Skin clinics often sell packs of sessions", ask: "How many sessions are in this pack, and what if I need fewer or more?" },
      { check: "A doctor who examines before selling", why: "A plan sold before a doctor has seen the scar is a risk", ask: "Will a doctor examine the scar before I pay anything?" },
      { check: "Visit times after work", why: "Working people need early or late slots", ask: "Can reviews be after office hours or on a Saturday?" },
    ],
  },
  travel: {
    intro: "Most people who have scar care in Gurgaon live in the city or nearby sectors. Some come from Delhi, Faridabad or Rewari. The questions are how to fit repeated visits into a workday and how to shield a fresh scar from sun on the road.",
    airport: "Indira Gandhi International Airport is close to Gurgaon (to be verified). Cover the scar from sun during the transfer.",
    station: "Gurgaon railway station, and Delhi stations for long-distance trains (to be verified). Cover the scar from sun and dust on the platform.",
    stayDays: "To be confirmed by the partner. A minor revision is usually day care {pending}",
    metro: "Gurgaon has a metro link and a rapid metro loop. Most scar visits are short, so a cab or a car works, and cover from the sun on the way matters more than the vehicle.",
    roadTimes: [
      { from: "Delhi", time: "45 to 120 min", tip: "The expressway can double the trip at peak hours, so ask for a mid-day slot" },
      { from: "Faridabad", time: "60 to 120 min", tip: "From Faridabad, ask whether sessions can be bundled to save trips" },
      { from: "Rewari", time: "60 to 100 min", tip: "From Rewari, a written plan lets a local doctor check the wound" },
      { from: "Noida", time: "75 to 150 min", tip: "From Noida, compare options nearer home before committing to a long course" },
    ],
    privacyNote: "A scar course in a busy corporate town raises questions at work. Decide who is told what, and keep the procedure name off messages and invoices that reach an employer.",
    mapCaption: "Roads into Gurgaon from Delhi, Faridabad, Rewari and Noida, no building shown, drawn for scar revision visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Gurgaon unit or clinic that will do scar revision, and its review hours", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: expressway peak-hour travel time between Delhi and Gurgaon, with source and date, to time the reviews after scar revision", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether a Gurgaon corporate group policy pays for scar care after an injury or an operation", source: "", asOf: "" },
  ],
  usefulness: "For office workers and families in Gurgaon who want to know how scar care fits acne and C-section scars, gym and sports injuries, skin clinic packages, a corporate workday and a drive to repeated visits, with notes on how to judge a package.",
  localCopy: [
    "In Gurgaon, skin clinic packages are common, so the first question is who examined the scar and chose the plan.",
    "Acne scars and C-section scars lead many consults here, and the plans differ.",
    "Visits need to fit office hours, and a course should say how many there are.",
  ],
  localNotes: [
    { heading: "Packages of sessions", text: "Many Gurgaon clinics sell packages of sessions for scars, with a fixed number of visits. A scar does not follow a package. Ask a doctor to name your scar type, to say how many sessions are likely and to explain what happens if the scar does not respond. Compare the package with a pay-as-you-go plan. {pending}" },
    { heading: "Acne scars and the skin pages", text: "Pitted acne scars are one of the most common reasons young professionals ask about scars. They are covered with the skin team, not with the surgical options here. Read the [acne treatment page](/acne-treatment) and the [anti-ageing page](/anti-aging-treatment) before you see a clinic, and ask which sessions are shallow and which deep." },
    { heading: "C-section scars", text: "A C-section scar can be wide, pulled in or raised, and some women ask about it years after the delivery. A revision is often done with a tummy tuck, or on its own once the scar has matured. Ask the surgeon what is advised for your scar and whether another pregnancy is planned. See the [tummy tuck page](/tummy-tuck)." },
    { heading: "Gym and sports scars", text: "Gurgaon has many gyms and sports clubs, and scars from falls, cuts and surgery on joints are common. A scar over a joint is pulled every time you move, so ask the doctor when the area can be stretched and weighted again." },
  ],
  sections: [
    {
      heading: "A corporate workday and a scar course",
      paragraphs: [
        "A course of injections or sessions means several short visits over months. In Gurgaon, a visit often means leaving the office during a busy day and a long road trip. Ask the clinic how long each visit takes, whether late slots are possible and whether some reviews can be a photograph and a call. Write down the first three months of dates before you start.",
        "A surgical revision needs a few days to a week of lighter work, depending on the place. A scar on the face is visible at work, so ask how long the dressing and the bruising last.",
      ],
    },
    {
      heading: "Insurance and what a record needs",
      paragraphs: [
        "Many Gurgaon patients are on group health policies through an employer. Scar revision for appearance is usually outside them. A scar that limits movement, or the treatment of an injury scar soon after the event, may be judged differently. Put the question to the insurer in writing, and ask for the reply in writing before you pay. We cannot say what your policy covers. {pending}",
      ],
    },
    {
      heading: "Sun, heat and a fresh scar",
      paragraphs: [
        "Gurgaon has a hot, bright summer and a long driving habit, and a scar on the arm or the face is in the sun every day. A fresh or revised scar darkens easily. Ask which sun cover to use, how to apply it and how long to keep it up. We make no claim about what dust or air does to scars, and ask how to keep a wound clean.",
      ],
    },
    {
      heading: "Revising a scar from a past operation",
      paragraphs: [
        "Many Gurgaon patients have had surgery at a different clinic, and now want a scar changed. Bring the operation notes, and ask the doctor how mature the scar is. If the first surgeon is available, ask for an opinion, because the surgeon knows the plan. See the [breast reduction](/breast-reduction), [tummy tuck](/tummy-tuck) and [rhinoplasty](/rhinoplasty) pages for the scars those operations leave.",
        "Do not accept an immediate promise that the scar will vanish. A scar can be changed, and a doctor should say how it may look and how it may not.",
      ],
    },
    {
      heading: "Pigment, sun and the Gurgaon commute",
      paragraphs: [
        "A long commute with the window open puts one arm, one cheek or one hand in the sun every day. A fresh scar on that side darkens first. Ask the doctor which cover to use, how to apply it and how to protect the scar in a car. A dark scar can fade over a year, though a doctor should say what to expect. {pending}",
        "Be wary of a quick lightening promise from a counter. Ask for the doctor's name and the plan in writing.",
      ],
    },
  ],
};

const srLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Scar Revision in Lucknow: Cost, Types, Timing",
  h1: "Scar revision in Lucknow",
  metaDescription: "Scar revision in Lucknow: sample cost lines, C-section and keloid scars, home remedies on scars, mehendi and bridal dates, and stays for patients from district towns.",
  intro: "The sample total for scar revision in Lucknow depends on the scar type, its place and whether the plan is one operation or visits over months. No partner facility is confirmed in Lucknow yet, so no price is shown. Lucknow patients often ask about C-section scars, keloids after piercing or surgery, and what to do about home remedies applied for months before any doctor was seen.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Lucknow has hospitals and clinics of many sizes. Scars here often arrive after months of home care, so look for a doctor who asks what you have already applied. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital, day-care surgical unit or skin clinic in Lucknow, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "A doctor who asks about home remedies", why: "Remedies and steroid creams change the skin", ask: "Do you want to see what I applied, and does it change your plan?" },
      { check: "Keloid experience", why: "A keloid needs a combined plan", ask: "What is your plan for a keloid, and how long do you follow it?" },
      { check: "Reviews near home", why: "Visits come over months", ask: "Can some reviews be near my home, and who takes a call if the scar changes?" },
    ],
  },
  travel: {
    intro: "Lucknow draws people from Barabanki, Sitapur, Hardoi, Raebareli and Unnao, and some from Kanpur. A scar course needs repeated trips, so the questions are how many and how far.",
    airport: "Chaudhary Charan Singh International Airport, Amausi (to be verified). Cover the scar from sun during the transfer.",
    station: "Lucknow Charbagh, and Lucknow Junction (to be verified). Cover the scar from sun and dust on the platform.",
    stayDays: "To be confirmed by the partner. A minor revision is usually day care {pending}",
    metro: "Lucknow's metro runs north to south. Most scar visits are short, so a cab or a family car is fine, with sun cover on the way.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "From Barabanki, a same-day trip for a visit is workable for many" },
      { from: "Sitapur", time: "90 to 150 min", tip: "From Sitapur, ask whether visits can be bundled with a stay of a day" },
      { from: "Hardoi", time: "90 to 150 min", tip: "From Hardoi, a written plan lets a doctor near home follow the scar" },
      { from: "Kanpur", time: "90 to 150 min", tip: "From Kanpur, compare options on both sides before committing" },
    ],
    privacyNote: "A visible scar draws questions in a close community. Decide who is told what, and ask the clinic to keep the procedure name out of messages.",
    mapCaption: "Roads into Lucknow from Barabanki, Sitapur, Hardoi and Kanpur, no building shown, drawn for scar revision visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Lucknow unit or clinic that will do scar revision, and what it does in a single visit", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Lucknow UV index and winter conditions by month (IMD records, with dates)", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses near the partner unit, with rates and distance", source: "", asOf: "" },
  ],
  usefulness: "For patients from Lucknow and the districts around it who want to know how scar care fits C-section and keloid scars, home remedies and oils, mehendi and bridal dates, a joint household and repeated trips from a district town.",
  localCopy: [
    "A Lucknow consultation often starts with what has already been applied, because home remedies are common.",
    "Mehendi and wedding dates set the calendar, and a scar needs months, not weeks.",
    "A keloid plan needs a doctor you can reach for a year.",
  ],
  localNotes: [
    { heading: "Home remedies and creams already used", text: "Many Lucknow households apply turmeric, ghee, herbal oils, onion extracts or cream from a shop to a scar. Some are harmless, and some irritate the skin or darken the scar. Bring what you have used, tell the doctor how long you used it and ask what to stop. Do not apply anything to an open wound without asking. {pending}" },
    { heading: "C-section scars", text: "A C-section scar can be wide, tight or raised, and many women ask about it years after delivery. Ask the doctor whether the scar is mature, and whether it will matter in another pregnancy. A revision is sometimes done with a tummy tuck. See the [tummy tuck page](/tummy-tuck)." },
    { heading: "Keloids after piercing or surgery", text: "Ear piercing, surgery on the chest or shoulder and acne can all leave a keloid in people who form them. A keloid that has returned after cutting needs a combined plan and a doctor who follows it for months. Tell any doctor, or a piercer, about a past keloid before anything new is done." },
    { heading: "District towns and repeated visits", text: "Barabanki, Sitapur and Hardoi send many patients to Lucknow. A scar plan with monthly visits is a lot of travel. Ask whether some visits can be near home and which must be in Lucknow. {tbc}" },
  ],
  sections: [
    {
      heading: "Mehendi, bridal dates and a scar on view",
      paragraphs: [
        "Weddings fill the Lucknow calendar, and brides and grooms spend weeks in front of cameras. A scar on the hand, forearm, neck or face is on view, and mehendi covers the hands for days. Starting scar care just before a wedding is risky, because a fresh revision is red and swollen. Ask the doctor how many months ahead to start, and how to cover a scar without harming it. {pending}",
        "Do not put mehendi, make-up or cover-up on an open or healing wound. Ask which camouflage products the doctor allows, and when.",
      ],
    },
    {
      heading: "Care that began at home",
      paragraphs: [
        "By the time many Lucknow patients see a doctor, the scar has been treated at home for months. That is understandable. Tell the doctor plainly what you used, for how long and what you saw. It helps the doctor judge the scar, and it is not a mistake to admit. Ask the doctor which steps are worth continuing and which to stop.",
        "A scar that is red, itchy and growing beyond the wound edge may be a keloid, and that needs a doctor. A scar that is only red and young may just need time, silicone and sun cover.",
      ],
    },
    {
      heading: "Heat, humidity and winter cold",
      paragraphs: [
        "Lucknow summers are hot and the monsoon is humid. A dressing or a pressure garment over a scar holds sweat, and rash is common. Ask which cotton layers to use and how to dry the area. In winter, dry skin around a scar itches more. We make no claim about what the weather does to scars. Ask what to apply to dry skin that suits a healing scar.",
      ],
    },
    {
      heading: "Who helps with dressings and massage",
      paragraphs: [
        "Scar aftercare is daily: a dressing, tape or silicone, and later gentle massage. In a Lucknow household that often falls to a mother, a sister or a spouse. Ask the nurse to teach one person, and agree who covers when that person is away.",
        "How much you share about the scar and why is your choice. The doctor still needs the whole history, including past creams and remedies.",
      ],
    },
    {
      heading: "Dry skin in winter, sweat in summer",
      paragraphs: [
        "Lucknow winters dry the skin, and a scar itches more. Summers bring sweat under a pressure garment or tape. We make no claim about what the weather does to scars. Ask what to apply to dry skin that suits a healing scar, and how to keep tape on when you sweat.",
      ],
    },
  ],
};

const srKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Scar Revision in Kanpur: Cost, Types, Timing",
  h1: "Scar revision in Kanpur",
  metaDescription: "Scar revision in Kanpur: sample cost lines, burn and road injury scars, tight scars and physiotherapy, heat and pressure garments, and travel from Unnao and nearby towns.",
  intro: "The sample total for scar revision in Kanpur depends on the scar type, its place and whether the plan is one operation or visits over months. No partner facility is confirmed in Kanpur yet, so no price is shown. Kanpur patients often ask about scars from burns, kitchen and factory injuries and road accidents, where tightness and movement matter more than looks.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Kanpur has hospitals and nursing homes of different sizes. A release of a tight scar needs a theatre and a physiotherapy team, while a small revision can be done in day care. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit with physiotherapy in Kanpur, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Physiotherapy after a release", why: "A released scar tightens again without stretching", ask: "Who teaches me the exercises, for how long, and is it in the price?" },
      { check: "Skin graft arrangements", why: "A large release may need skin from another site", ask: "Where would the graft come from, and what is the recovery for that site?" },
      { check: "A person to call", why: "A wound that opens needs an answer the same day", ask: "Whom do I call between visits, and who covers at night?" },
    ],
  },
  travel: {
    intro: "Scar patients in Kanpur are mostly local, with some from nearby districts. Scars here often follow burns and road injuries, so visits are about movement, exercises and pressure garments as much as looks.",
    airport: "Kanpur Airport at Chakeri has limited services (to be verified). Many travellers use Lucknow airport. Cover the scar from sun during the transfer.",
    station: "Kanpur Central. Cover the scar from sun and dust on the platform.",
    stayDays: "To be confirmed by the partner. A minor revision is usually day care, and a release with a graft may need a night or more {pending}",
    metro: "Kanpur's metro covers only part of the city. A cab or a family car is easier than a crowded auto for a person with a tight scar or a splint.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Set reviews for mid-morning, away from the bridge queues at Unnao" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "From Kanpur Dehat, ask whether physiotherapy can be done nearer home" },
      { from: "Fatehpur", time: "90 to 150 min", tip: "From Fatehpur, ask for a written exercise plan a local physiotherapist can follow" },
      { from: "Lucknow", time: "90 to 150 min", tip: "From Lucknow, compare hospitals before committing to a complex release" },
    ],
    privacyNote: "You do not need to explain dressings or a splint to neighbours. Ask the hospital to keep the procedure name out of calls and messages.",
    mapCaption: "Roads into Kanpur from Unnao, Kanpur Dehat, Fatehpur and Lucknow, no building shown, drawn for scar revision visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Kanpur unit does scar release with physiotherapy", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: April to June heat in Kanpur, from IMD records, as it bears on pressure garment sweat", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: current Kanpur to Lucknow drive time, as it bears on a physiotherapy plan that needs a second opinion", source: "", asOf: "" },
  ],
  usefulness: "For women and men in Kanpur and nearby towns who want to know how scar care fits burn, kitchen, factory and road injury scars, tight scars that limit movement, physiotherapy, a hot summer under a pressure garment and a long drive for reviews.",
  localCopy: [
    "In Kanpur many scar questions begin with an injury, so movement comes before looks.",
    "A pressure garment in the heat is a daily problem that needs a plan.",
    "Physiotherapy near home matters as much as the operation.",
  ],
  localNotes: [
    { heading: "Burn and injury scars", text: "Scars from kitchen burns, factory injuries and road accidents are a common reason for a visit in Kanpur. A tight scar over a joint or the neck can limit movement. Ask the doctor whether the scar is limiting movement now, what a release would involve and how soon it should be done. A scar that limits movement may need action sooner than one that only looks wide. {pending}" },
    { heading: "Physiotherapy and splints", text: "After a release, a person has to stretch the scar daily, and a splint may be worn at night. Ask who teaches the exercises, how many weeks they continue and whether a physiotherapist near home can follow a written plan. Missed exercises are a main reason a scar tightens again." },
    { heading: "Pressure garments in the heat", text: "A pressure garment helps a thick or burn scar, and it is worn for many hours a day for months. In Kanpur from April to June this is hard to bear. Ask what to wear under it, how many to buy and how to wash and dry it. {pending}" },
    { heading: "Two-wheeler scars and sun", text: "Scars on the legs, arms and face from two-wheeler falls are common. Sun on a fresh scar darkens it, and a helmet strap or boot can rub. Ask the doctor which cover to use and how to ride again once the scar allows." },
  ],
  sections: [
    {
      heading: "When movement matters more than looks",
      paragraphs: [
        "In Kanpur, many scar patients come after a burn, a machine injury or a road accident. A scar that pulls on the neck, an elbow, a knee or the fingers can limit what a person can do, and that changes the plan. Ask the doctor to check your movement, to say whether the scar is the limit and to say how soon a release is advised. A scar that only bothers looks can wait for it to mature. One that locks a joint should not wait long.",
        "Children with burn scars need a plan that follows their growth. Ask how the doctor reviews a child and how often.",
      ],
    },
    {
      heading: "A Lucknow second opinion for complex scars",
      paragraphs: [
        "A simple wide scar can be handled locally. A large burn contracture, a keloid that keeps returning or a scar needing a graft may need a larger unit, and Lucknow is the nearest other city we cover. Ask each doctor for the same written plan, with the steps, the visits and the physiotherapy named, before you compare totals.",
      ],
    },
    {
      heading: "A pressure garment in the Kanpur heat",
      paragraphs: [
        "Pressure garments for burn scars are worn for many hours a day for months. From April to June in Kanpur that is hard, and sweat under the garment causes rash. Ask what to wear under it, how many to buy and how to wash and dry it. A cooler room helps, though the garment must not be left off to cool down. {pending}",
        "Dust gets under a dressing, so ask how often it is changed and who changes it.",
      ],
    },
    {
      heading: "Who helps with exercises and dressings",
      paragraphs: [
        "Many Kanpur households have several adults at home in the day. Decide who helps with dressings, who does the stretching exercises with you and who goes with you to visits. Missed exercises are a main reason a released scar tightens again.",
        "If the scar came from an injury at work, ask whether an employer scheme applies, and keep the records. {pending}",
      ],
    },
    {
      heading: "Records and a written plan",
      paragraphs: [
        "Many people reach a plastic surgeon through a family doctor, a burn unit or an orthopaedic doctor. Hindi and Hinglish are common in consultations. Ask for the steps, the exercises and the visits in writing in the language you read most easily, and bring the injury and treatment records.",
        "If anyone promises that a scar will vanish, ask for the plan in writing and take a second opinion.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 4 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "sr-remove", 1, "Can a scar be removed?", "No. A doctor can change how a scar looks or feels, and sometimes the advice is to wait or leave it. A revision makes a new scar of its own."),
  faqRow(T, null, "sr-wait", 2, "How long should I wait before revising a scar?", "Often six to twelve months or more, until the scar has matured. A doctor decides for your scar. {pending}"),
  faqRow(T, null, "sr-keloid", 3, "Will a keloid come back after surgery?", "It can. Doctors usually combine steps, such as injections, and follow the scar for months. Tell the doctor about any past keloid."),
  faqRow(T, null, "sr-nonsurg", 4, "What can I try without surgery?", "Silicone, massage, pressure and sun cover are common first steps. Injections and skin procedures are options for some scars. See [acne treatment](/acne-treatment) for pitted scars."),
  faqRow(T, null, "sr-acne", 5, "Can acne scars be treated here?", "Pitted acne scars are usually treated with the skin team's options, such as sessions of peels or other procedures. See [acne treatment](/acne-treatment) and [PRP treatment](/prp-treatment)."),
  faqRow(T, null, "sr-csection", 6, "Can a C-section scar be revised?", "Often, once it has matured, and sometimes together with a tummy tuck. A doctor decides, and plans for another pregnancy matter. See the [tummy tuck page](/tummy-tuck)."),
  faqRow(T, null, "sr-sun", 7, "Why does sun cover matter for a scar?", "A new scar darkens easily in the sun, especially in darker skin. Cover with clothing and an advised cream for many months."),
  faqRow(T, null, "sr-hi-kharcha", 8, "Scar revision ka kharcha kis par depend karta hai?", "Scar ke type, size aur jagah par, ek operation hai ya kai visits ke injection ya session hain, aur follow-up par. Quote mein har step likhwa lein. Dekhein [cost page](/cost/scar-revision)."),
  faqRow(T, null, "sr-hi-nishan", 9, "Kya scar poori tarah hat sakta hai?", "Nahi. Doctor scar ko badal sakte hain, jaise use patla ya halka kar sakte hain, lekin hata nahi sakte. Kabhi kabhi doctor intezaar ya chhodne ki salah dete hain."),
  faqRow(T, null, "sr-hi-keloid", 10, "Keloid dobara kyun ban jata hai?", "Keloid wound ki seema se bahar badhta hai aur sirf kaatne se dobara badh sakta hai. Isliye doctor aksar injection jaise kai kadam saath mein karte hain. Pehle kabhi keloid bana ho to doctor ko zaroor batayein."),

  // ---- Delhi
  faqRow(T, "delhi", "sr-del-sun", 20, "How do I protect a fresh scar from the Delhi sun?", "Cover it with clothing and a cream the doctor advises, and avoid direct sun for the months the doctor sets. {pending}"),
  faqRow(T, "delhi", "sr-del-who", 21, "Should I see a plastic surgeon or a dermatologist?", "A plastic surgeon often suits wide, tight or operation scars, and a dermatologist often suits raised scars and pitted acne scars. Many people see both. Ask for one written plan."),
  faqRow(T, "delhi", "sr-del-visits", 22, "How do I fit repeated visits around work?", "Ask for late or early slots, for visits to be bundled and for some reviews to be photos and a call."),
  faqRow(T, "delhi", "sr-del-state", 23, "I live in another state. Can the first look be remote?", "A doctor may give a first view from photographs, but the plan is decided at an in-person examination. {pending}"),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "sr-ggn-package", 20, "Should I buy a package of scar sessions?", "Only after a doctor has examined the scar and named its type. Ask how many sessions are likely and what happens if the scar needs fewer or more."),
  faqRow(T, "gurgaon", "sr-ggn-acne", 21, "Where do I read about acne scar options?", "The skin team's pages cover them. See [acne treatment](/acne-treatment) and the [anti-ageing page](/anti-aging-treatment)."),
  faqRow(T, "gurgaon", "sr-ggn-gym", 22, "When can I return to the gym after a scar revision?", "It depends on the place and the plan. A scar near a joint is pulled by every move, so ask the doctor for a date. {pending}"),
  faqRow(T, "gurgaon", "sr-ggn-insurance", 23, "Will my corporate policy cover it?", "Usually not for appearance. A scar that limits movement may be treated differently. Ask the insurer in writing before you book."),

  // ---- Lucknow
  faqRow(T, "lucknow", "sr-lko-remedy", 20, "I used turmeric and oils on my scar. Should I tell the doctor?", "Yes. Bring what you used and say for how long. It helps the doctor judge the scar, and the doctor can say what to stop."),
  faqRow(T, "lucknow", "sr-lko-mehendi", 21, "Can I apply mehendi near a healing scar?", "Not on an open or healing wound. Ask the doctor which cover is allowed and when. {pending}"),
  faqRow(T, "lucknow", "sr-lko-keloid", 22, "I formed a keloid after ear piercing. What should I do?", "See a doctor before any new piercing or surgery. A keloid needs a combined plan, and a doctor follows it for months."),
  faqRow(T, "lucknow", "sr-lko-district", 23, "I live in Sitapur or Hardoi. How do I manage repeated visits?", "Ask which visits must be in Lucknow and which can be near home, and ask for a written plan that a local doctor can follow."),

  // ---- Kanpur
  faqRow(T, "kanpur", "sr-knp-burn", 20, "My burn scar limits movement. Should I wait for it to mature?", "Not always. A scar that locks a joint may need action sooner. Ask the doctor to check your movement."),
  faqRow(T, "kanpur", "sr-knp-physio", 21, "Do I need physiotherapy after a release?", "Often, because a released scar tightens again without stretching and splints. Ask who teaches the exercises and for how many weeks."),
  faqRow(T, "kanpur", "sr-knp-hot", 22, "Is a pressure garment manageable in a Kanpur summer?", "It is hot, and rash is common. Ask the doctor what to wear under it, how to wash it and whether a cooler room helps."),
  faqRow(T, "kanpur", "sr-knp-lko", 23, "Should I compare Kanpur with Lucknow for a complex scar?", "Many people do. Compare the same written plan, with the steps and the physiotherapy named, and line items in writing."),
];

export const scarRevision: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Scar Revision: Types, Timing, Keloid Caution",
      description: "How scar revision works, scar types, when to wait, non-surgical options, keloid caution, a recovery calendar, risks and what sets the price. Results vary.",
      cityTitle: "Scar Revision in {city}: Cost, Types, Timing",
    },
    content: scarRevisionContent,
    display: scarRevisionDisplay,
    deskWork: "About 1 to 2 weeks after a surgical revision, to be confirmed by the reviewer",
    costPage: scarCostPage,
    costFactors: scarCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: scarCosts,
  faqs,
  cityPages: [srDelhi, srGurgaon, srLucknow, srKanpur],
};
