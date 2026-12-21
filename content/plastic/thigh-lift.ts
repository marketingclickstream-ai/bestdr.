import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// thigh-lift: hub, national cost page, cost lines, FAQs and four city pages (Delhi, Gurgaon, Lucknow, Kanpur).
// Rules applied: no outcome promise, no counts, no named facility or doctor, no figure for price.
// Promoted from the cost-only file in release 5. Sample data / To be confirmed on every price line.

const THIGH = "thigh-lift";

const thighCosts: CostLine[] = [
  line(THIGH, 1, "Consultation and examination", "The surgeon and the facility"),
  line(THIGH, 2, "Inner thigh lift (groin crease cut), both legs, usual total", "Amount of skin and anaesthesia"),
  line(THIGH, 3, "Inner thigh lift (cut down the inner thigh), both legs, usual total", "Scar length and operating time"),
  line(THIGH, 4, "Outer thigh lift as part of a lower body lift", "Staged with other areas"),
  line(THIGH, 5, "Add-on: liposuction of the thighs", "Number of areas"),
  line(THIGH, 6, "Compression garment and dressings", "How many garments and what is included"),
  line(THIGH, 7, "Follow-up visits and medicines", "Ask in writing before you book"),
];

const thighCostPage: NationalCostPage = {
  seoTitle: "Thigh Lift Cost in India: Inner Thigh Scar and Total Bill",
  metaDescription: "How thigh lift cost is built: inner or outer thigh, groin crease or long scar, liposuction and staging. Ranges stay pending until real quotes are collected.",
  h1: "Thigh lift cost in India",
  answer: "A thigh lift removes loose skin from the inner or outer thigh, so the total follows where the cut sits, how long it is, whether fat is also removed and whether it is staged with other lifts. No price is published yet. Ranges will follow, each with its date and source.",
  unit: "total",
  rangeHeading: "Sample totals by plan",
  rangeCaption: "These lines describe different plans and should not be added.",
  planner: {
    heading: "Ask which thigh the plan treats and where the cut sits",
    formula: "Total = surgeon + anaesthesia + facility + (groin crease or long inner scar plan) + liposuction if any + garments + follow-up",
    steps: [
      "Ask whether the plan treats the inner thigh, the outer thigh or both.",
      "Ask whether the cut sits in the groin crease or runs down the inner thigh.",
      "Ask whether liposuction is part of it and whether it is a separate line.",
      "Ask how many garments are included.",
      "Ask whether this is one stage of a longer plan with other areas.",
    ],
  },
  extraSections: [
    {
      id: "which-thigh",
      heading: "Inner thigh, outer thigh and where the cut sits",
      tocLabel: "Which thigh",
      lead: "A thigh lift is two or three operations that share a name. The table sets out the plain differences, and a surgeon decides. {pending}",
      table: {
        caption: "General differences between plans.",
        head: ["Plan", "Where the cut sits", "Usual situation", "What to ask"],
        rows: [
          ["Inner thigh, groin crease cut", "In the crease where the thigh meets the body, hidden by underwear", "Loose skin high on the inner thigh", "Will skin lower down the leg stay loose?"],
          ["Inner thigh, long cut", "From the groin crease down the inner thigh toward the knee", "Loose skin along most of the inner thigh, often after large weight loss", "How long will the scar be, and how does it sit when I sit cross-legged?"],
          ["Outer thigh", "Part of a lower body lift, with a cut around the hips", "Loose skin on the outer thigh and buttock", "Is this included in a body lift quote?"],
          ["With liposuction", "Small cuts for fat removal plus the skin cut", "A fatty layer with loose skin", "Is liposuction a separate line?"],
        ],
      },
    },
    {
      id: "sitting-floor",
      heading: "Sitting, squatting and floor life in the first weeks",
      tocLabel: "Sitting and floors",
      paragraphs: [
        "A thigh lift tightens skin along the inner thigh. Cross-legged sitting on the floor, a squat toilet, prayer postures and low furniture all pull on the wound in the first weeks. Ask the surgeon how long to avoid them, and what to use in the meantime, such as a raised seat or a commode.",
        "Stairs are fine for most people when they have help. Ask about a walking plan and when the garment can come off for a wash.",
        "Wound healing in the groin crease is harder in heat and damp. Ask how to keep the area dry in the monsoon. {pending}",
      ],
    },
    {
      id: "staged-with-others",
      heading: "One stage or several",
      tocLabel: "One stage or several",
      paragraphs: [
        "After large weight loss, loose skin often covers the abdomen, thighs and arms. A surgeon may plan the areas in stages. Each stage is its own operation and its own bill, with its own recovery. See the [body lift cost page](/cost/body-lift), the [arm lift cost page](/cost/arm-lift) and [tummy tuck](/tummy-tuck).",
        "Ask for the full plan and an estimate of the number of stages before you pay for the first.",
      ],
    },
  ],
  factors: [
    { factor: "Inner or outer thigh", why: "Each area is a separate part of the plan with its own time." },
    { factor: "Cut position and length", why: "A groin crease cut and a long inner thigh cut take different amounts of skin and time." },
    { factor: "Liposuction", why: "Fat removal is priced on top of the skin work." },
    { factor: "Both legs", why: "Most quotes cover both legs, so check which one the total is for." },
    { factor: "Anaesthesia", why: "General anaesthesia costs more than other types, and a surgeon decides which fits." },
    { factor: "Facility and stay", why: "A day-care unit and a hospital price the theatre and room differently, and a night or two is common." },
    { factor: "Garments and follow-up", why: "Garments and review visits may be separate lines." },
    { factor: "City", why: "The same plan can price differently across cities, because local costs differ." },
  ],
  notIncluded: [
    "Liposuction of the thighs, if listed separately",
    "Other stages in a combined plan",
    "A second compression garment",
    "Blood work before surgery",
    "Take-home medicines",
    "Review visits past those in the plan",
    "GST on its own line",
    "Help at home while you cannot squat or sit on the floor",
  ],
  compareQuotes: [
    "Ask each surgeon where the cut sits and how long it is, then compare totals for the same plan.",
    "Check that both legs are in the quote.",
    "Ask who the operating surgeon is, and check the register for them.",
    "Ask how many stages a full plan needs and what each stage costs.",
    "Hold back payment until a surgeon has seen you in person.",
  ],
  insurance: "A thigh lift for appearance is usually not covered by health policies. Skin infections or rashes under loose folds may be treated differently, so check your policy wording and ask your insurer in writing.",
  payment: "Whether payment can be split depends on the facility and the lender. Terms are not listed, and GST wording is open. {tbc}",
  method: "Thigh lift prices are absent for now. A line is filled in only when three dated quotes from separate sources exist, and it will show how it was built. Other websites supply none of our figures.",
  faqs: [
    { q: "What decides the cost of a thigh lift?", a: "Where the cut sits and how long it is, whether fat is also removed, the anaesthesia, the facility and whether it is one stage of a longer plan." },
    { q: "Is a thigh lift the same as an outer thigh lift?", a: "No. Inner thigh and outer thigh are different plans, and the outer thigh is often part of a lower body lift. Ask which one the quote means." },
    { q: "Can I sit cross-legged afterwards?", a: "Not for a while. Ask the surgeon how many weeks and what to use in the meantime." },
    { q: "Does insurance cover it?", a: "Usually not for appearance. Skin problems under loose folds may be treated differently. The policy wording decides. Ask your insurer in writing." },
    { q: "Will the scar show?", a: "A groin crease scar is mostly hidden by underwear. A long inner thigh scar shows in some clothes and fades slowly. A surgeon marks it before surgery." },
    { q: "How long is recovery?", a: "Many people return to desk work after about two weeks, with limits on stretching and sitting low. A surgeon sets yours. {pending}" },
  ],
  sources: [NMC_SOURCE],
};

const T = THIGH;

// ------------------------------------------------------------------ hub
// TODO-VERIFY: every day and week range, the garment period, the stay and the scar descriptions are general statements for the
// plastic surgeon reviewer to confirm or replace. Marked {pending} where shown.

export const thighLiftDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What a thigh lift changes, and where the scar goes",
  recoveryHeading: "Recovery calendar for a thigh lift, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/thigh-lift#risks",
  priceLabel: "Inner thigh lift, both legs, usual total bill",
  priceLinkText: "Cut position and add-ons",
  costMode: "options",
  costHeading: "What a thigh lift costs, by plan",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Groin crease, inner thigh and outer thigh lift",
    techniquesCaption: "Plain differences between the plans. A surgeon decides which fits your skin and where a scar can sit.",
    tocTechniques: "Types of thigh lift",
  },
  tocLabels: { surgery: "What it changes", choices: "Plans and situations" },
};

export const thighLiftContent: TreatmentContent = {
  dek: "A thigh lift removes loose skin from the inner or outer thigh, and sometimes some fat, through a scar in the groin crease or down the leg. It does not treat weight or cellulite. The [cost](/cost/thigh-lift) follows where the cut sits, how long it is and the stay. A plastic surgeon decides who it suits, and desk work often resumes after about two weeks {pending}.",

  shortAnswers: [
    { q: "What does it change?", a: "Loose skin on the inner or outer thigh after a large weight change. It leaves muscle, weight and cellulite alone.", href: "#surgery", linkText: "What it changes" },
    { q: "Where are the scars?", a: "In the groin crease for a mild lift, down the inner thigh toward the knee for a larger one, or along the hip for the outer thigh.", href: "#scar-areas", linkText: "Scar areas" },
    { q: "Why do wounds here open?", a: "The groin is warm, moist and moves with every step, so the wound edge is under strain. Surgeons plan for it.", href: "#wound-healing", linkText: "Wound healing" },
    { q: "How long is recovery?", a: "Short steps for the first week, a garment for weeks and no deep squats for about six weeks {pending}.", href: "#recovery", linkText: "The weekly calendar" },
  ],

  operation: {
    lead: "A thigh lift is an operation under anaesthesia. The surgeon marks the loose skin while you stand, cuts in the groin crease or down the inner thigh, removes the extra skin, anchors the deep layer so the repair does not slide, and closes the wound in layers. Liposuction may come first. A surgeon decides whether it suits you.",
    body: "The scar sits in the groin fold or runs along the inner thigh, and it stays for life. It fades over many months, and how far it fades varies. A thigh lift reshapes the thigh after a large weight change. It does not remove dimpling or treat leg weight. It often belongs to a larger plan, so read how it relates to [liposuction](/liposuction), a [tummy tuck](/tummy-tuck) and a [body lift](/body-lift).",
    caption: "Loose skin on the inner thigh, with the groin crease and inner thigh scar lines a surgeon marks.",
    ask: "Where will each scar sit when I stand, sit cross-legged and walk, and which part of the thigh will still hang?",
    how: [
      "Consultation: the surgeon examines the thigh standing and lying, judges how much skin hangs and where, and asks about weight history and rashes in the groin fold.",
      "Fitness check: blood tests and an anaesthesia assessment. Smoking, diabetes, anaemia and blood thinners are reviewed.",
      "Marking: while you stand, the surgeon draws the planned scar and the skin to be taken, often with the legs apart.",
      "Anaesthesia: general anaesthesia, or a spinal or epidural block with sedation. The anaesthetist explains the plan.",
      "Fat removal: if planned, small cuts allow liposuction of the thigh before the skin is cut.",
      "Skin removal and anchoring: the extra skin is removed, and deep stitches fix the tissue to a firm layer near the groin so the repair does not drift down.",
      "Closure and garment: the wound is closed in layers and a compression garment is fitted. A drain may be placed. A stay of one or more nights is common {pending}.",
    ],
    whoItSuits: [
      { term: "Loose skin that hangs", text: "Adults with thigh skin that droops or rubs, after a large weight loss, whom exercise did not change." },
      { term: "Steady weight", text: "People whose weight has held for a period the surgeon finds sensible. Further change alters the result." },
      { term: "Comfort with a scar", text: "People who have seen the planned scar line drawn on their leg and accept where it lies." },
      { term: "Health in order", text: "People who do not smoke, whose diabetes is controlled, and who can walk in short steps and rest for weeks with help at home." },
    ],
  },

  techniques: {
    lead: "Clinics use these names loosely. Ask what is cut, where the scar ends and whether fat is removed in the quote you are given.",
    rows: [
      { name: "Groin crease (minimal) thigh lift", how: "A cut hidden in the groin fold, taking a small amount of skin from the top of the inner thigh", often: "Mild loose skin high on the inner thigh", ask: "Will skin still hang near my knee afterwards?" },
      { name: "Inner thigh lift down the leg", how: "A cut from the groin down the inner thigh, often to the knee. More skin is removed along the length", often: "Loose skin that hangs along the whole inner thigh after weight loss", ask: "How long is the scar, and how does it look when I sit or squat?" },
      { name: "Outer thigh lift", how: "A cut along the hip and outer thigh, often as part of a lower body lift", often: "Loose skin on the outer thigh and hip, usually with loose skin on the abdomen or buttock", ask: "Is this part of a body lift, and how is it billed?" },
      { name: "Thigh lift with liposuction", how: "Fat is removed through small cuts before the skin is cut", often: "People with a fatty layer above loose skin", ask: "Is liposuction a separate line, and does it change my garment period?" },
    ],
    note: "Loose skin on the abdomen and buttocks as well is often planned together. See the [body lift page](/body-lift).",
  },

  extraSections: [
    {
      id: "scar-areas",
      heading: "Scar areas: groin, inner thigh and hip",
      tocLabel: "Scar areas",
      lead: "A thigh lift trades loose skin for a scar in a place that moves, sweats and rubs. The table lists the usual areas. A surgeon decides for you. {pending}",
      table: {
        caption: "Scar areas and what to ask. A surgeon examines you first.",
        head: ["Scar area", "Where it sits", "What it affects", "Ask"],
        rows: [
          ["Groin crease", "In the fold where the thigh meets the pelvis", "Hidden under underwear, rubs with walking and sitting", "How is the fold protected from rubbing in the first weeks?"],
          ["Inner thigh", "From the groin down toward the knee, on the inner side", "Seen in shorts, a swimsuit or when sitting cross-legged", "How far down does it go?"],
          ["Hip and outer thigh", "Along the hip line, joined to a lower body lift", "Hidden under most trousers and a saree, rubs on a waistband", "Is it joined to a scar on the back or abdomen?"],
          ["Back of the thigh", "Under the buttock fold, less often", "Seen when sitting, with a short skirt or on a swing", "Why is this line advised for me?"],
        ],
      },
    },
    {
      id: "wound-healing",
      heading: "Wound healing in the groin and inner thigh",
      tocLabel: "Wound healing",
      paragraphs: [
        "The groin and inner thigh are among the harder places for a wound to heal. The skin is warm and moist, it folds with every step, and the wound edge is pulled each time you walk or sit. That is why surgeons anchor the repair to a firm layer, use garments for weeks and ask you to take short steps early on. Small openings at the wound edge can happen, and they often heal with dressings. {pending}",
        "Fluid under the skin (seroma) and lymph leaking from the groin are more common here than after many operations. Ask how the surgeon lowers the chance and how a collection is treated. Rash from sweat under a garment is common in India's warm months, so ask which dressings and cotton layers you can use and how to dry the area.",
        "Keep the area clean and dry as advised. A fever, a spreading red area or pus at the wound is a reason to call the same day.",
      ],
    },
    {
      id: "floor-life",
      heading: "Sitting, squatting and floor life in the first weeks",
      tocLabel: "Floor life",
      lead: "Many Indian homes live close to the floor. A tight groin wound makes that harder, and it is worth planning for. The table lists common situations.",
      table: {
        caption: "General planning notes. Your surgeon sets yours. {pending}",
        head: ["Your day", "What changes in the first weeks", "Ask your surgeon"],
        rows: [
          ["Squat toilet", "Deep bending strains the groin wound", "Can a commode seat or a stool be arranged, and for how long?"],
          ["Sitting cross-legged at family functions or prayer", "A wide thigh position pulls on the inner thigh scar", "When can I sit on the floor again?"],
          ["Climbing steps and stairs", "Possible, though each step pulls on the groin", "How many flights a day, and with what help?"],
          ["Two-wheeler or pillion ride", "Straddling a seat stretches the inner thigh", "When can I ride or sit pillion?"],
          ["Kitchen work on the floor", "Squatting to a stove or a chakla is hard", "Which tasks can wait, and for how long?"],
        ],
      },
    },
    {
      id: "staging",
      heading: "One stage or several",
      tocLabel: "One stage or several",
      paragraphs: [
        "People who ask for a thigh lift often have loose skin elsewhere. A surgeon may suggest a thigh lift on its own, or a lower body lift, or separate operations months apart. Each stage is its own operation, with its own anaesthesia, recovery and bill. Ask for the whole plan in writing, even if you do only the first stage.",
        "Read the [tummy tuck](/tummy-tuck) and [body lift](/body-lift) pages if loose skin runs from the abdomen to the thigh.",
      ],
    },
    {
      id: "anaesthesia",
      heading: "Anaesthesia in general terms",
      tocLabel: "Anaesthesia",
      paragraphs: [
        "A thigh lift is done under general anaesthesia, which means you are asleep, or sometimes under a spinal or epidural block with sedation, which numbs the lower body. The anaesthetist decides what is fit for your health and meets you before the day.",
        "Tell the anaesthetist about every medicine, past reactions, snoring or sleep apnoea, back problems and your last meal. A block may suit some people and not others. Ask who monitors you afterwards and how pain and nausea are managed.",
      ],
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Which scar do you advise for me, and what would a shorter or longer one change?",
        "Will you mark the scar while I stand and show me where it ends?",
        "How do you anchor the repair, and how do you lower the chance of the wound opening?",
        "Is liposuction part of the plan, and is it a separate line?",
        "Both legs in one sitting, and why or why not?",
        "How many nights do I stay, and what happens if I need more?",
        "How long is the garment worn, and are two garments in the price?",
        "What follow-up visits are in the price, and what does an extra visit cost?",
      ],
    },
    {
      id: "price-drivers",
      heading: "What moves the price",
      tocLabel: "Price drivers",
      lead: "No price is shown yet. These are the lines that change a quote.",
      bullets: [
        "Where the cut sits and its length.",
        "Inner thigh only, or outer thigh and hip as part of a larger plan.",
        "Liposuction first, if planned.",
        "General anaesthesia or a block with sedation.",
        "Nights in hospital and room type.",
        "Garments, drains and review visits.",
      ],
      note: { label: "Next", text: "Read the [thigh lift cost page](/cost/thigh-lift) for the line-by-line quote checker." },
    },
  ],

  recovery: {
    lead: "Recovery looks like this for most people, though your surgeon sets your own plan. The days and weeks below are general figures that the plastic surgeon reviewer will confirm or replace. {pending}",
    body: "Expect to walk in short steps with the legs not too far apart, with a garment on day and night. Swelling, bruising and a pulling feeling in the groin peak in the first fortnight. Keep the legs raised when you sit and keep the area dry.",
    highlights: [
      { pre: "about", big: "2 weeks", text: "Before many people return to desk work" },
      { pre: "about", big: "6 weeks", text: "Before deep squats, wide stretches and exercise are usually allowed" },
      { pre: "months", big: "6 to 12", text: "Swelling settles and the scars mature" },
    ],
    timeline: [
      { when: "Day 0 to 2", notice: "Drowsiness, tight thighs, a garment and perhaps drains, short shuffling steps", doThis: "Walk short distances with help. Take medicines as prescribed. Keep the legs from spreading wide." },
      { when: "Day 3 to 7", notice: "Bruising down the thigh, swelling and tightness at the groin", doThis: "Short walks every few hours. Keep the garment on. Keep the groin dry. Attend the first review." },
      { when: "Week 2", notice: "Drains usually out. Swelling and pulling remain, and the walk loosens", doThis: "Light tasks at home. No squats or wide steps. Desk work if the surgeon agrees and sitting is comfortable." },
      { when: "Week 3 to 4", notice: "More energy. Numb or tight patches on the inner thigh", doThis: "Keep the garment. Gentle walks. No two-wheeler or pillion ride yet." },
      { when: "Week 6", notice: "Most people feel close to usual, with a firm pink scar", doThis: "Ask about squatting, driving and exercise. Review visit." },
      { when: "Month 3 to 4", notice: "Swelling mostly down. The scars are pink and firm", doThis: "Gradual return to exercise. Scar care as advised, and sun cover for the inner thigh." },
      { when: "Month 6 to 12", notice: "Swelling settles and the scars fade slowly", doThis: "Final review. Discuss any scar revision only after the scars have matured." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 6"],
      rows: [
        { label: "Desk work", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Stairs", cells: [{ state: "m", text: "Slowly" }, { state: "m", text: "Slowly" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Squat toilet", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Driving or riding", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Gym or leg exercise", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. Swelling, wound tension and tiredness vary with the plan, whether liposuction was added and your health. Keep weddings, travel and exam dates well clear.",
  },

  risks: {
    lead: "Every operation carries risk. The ten below come up most often, with a plain description and a question for each. Your surgeon will go through the full list for you.",
    rows: [
      { risk: "Wound opening", means: "Parts of the wound edge in the groin or inner thigh may open and heal slowly.", ask: "How do you lower this, and how is an open area treated?" },
      { risk: "Fluid collection (seroma) and lymph leak", means: "Fluid under the skin or leaking from the groin, sometimes needing draining.", ask: "How is it treated, and how long can it last?" },
      { risk: "Infection", means: "Redness, heat, pus or fever at the wound. The groin is warm and moist.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "Bleeding and bruising", means: "Blood collecting under the skin, sometimes needing a return to theatre.", ask: "What do you do if I bleed, and where would I be treated?" },
      { risk: "Blood clots", means: "A clot in the leg or lung is rare and serious. Risk is assessed before surgery.", ask: "What do you do to lower the clot risk, and when do I move around?" },
      { risk: "Scar position drifting", means: "The groin scar can move down and pull on the genital area or the legs.", ask: "How do you anchor the repair so the scar stays in the fold?" },
      { risk: "Numbness and altered feeling", means: "The inner thigh can feel numb or odd for months.", ask: "How long does it usually last?" },
      { risk: "Leg swelling", means: "The leg can stay swollen for weeks, and lymph drains slowly in some people.", ask: "How do I tell normal swelling from a problem?" },
      { risk: "Asymmetry or uneven contour", means: "The two legs may differ, or the tissue may look uneven.", ask: "Which differences are normal, and what is the plan if one persists?" },
      { risk: "Anaesthesia risks", means: "Nausea, breathing and heart events, higher with some illnesses.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your surgeon at once for fever, spreading redness or heat, pus, severe pain, a fast-growing swelling on one side, chest pain, breathlessness or a painful, swollen calf. If your surgeon is unreachable, go to an emergency department at once.",
    wait: [
      "Your weight is still changing",
      "You smoke or use nicotine and have not stopped as advised",
      "Your diabetes or blood pressure is uncontrolled",
      "You are anaemic or low in protein and it is not yet corrected",
      "You have a rash or infection in the groin fold that has not healed",
      "You have a history of blood clots and have not discussed it",
      "You expect the operation to treat cellulite or leg weight",
      "You cannot arrange help at home for several weeks",
    ],
    tell: [
      "Weight changes and any bariatric surgery",
      "All medicines, supplements and blood thinners",
      "Past clots, swollen legs or varicose vein treatment",
      "Diabetes, thyroid, heart, lung or bleeding conditions",
      "Smoking, nicotine and alcohol",
      "Rashes in the groin or skin folds",
    ],
  },

  patientQuestions: [
    { q: "Where will the scars sit?", href: "#scar-areas", linkText: "Read: scar areas" },
    { q: "Why does the wound need care?", href: "#wound-healing", linkText: "Read: wound healing" },
    { q: "Can I sit on the floor?", href: "#floor-life", linkText: "Read: floor life" },
    { q: "One stage or several?", href: "#staging", linkText: "Read: staging" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
    { q: "What do I ask the surgeon?", href: "#questions", linkText: "Read: questions to ask" },
  ],

  quoteProcess: [
    { title: "A coordinator takes your first call", text: "Phone or WhatsApp. Tell them your town and your questions. Nobody should push you to book on this call." },
    { title: "A surgeon examines your thighs", text: "In person, standing and lying. Photos give a first view, but the plan is decided at the examination." },
    { title: "The plan arrives in writing", text: "It names the cut position and length, says whether liposuction is included and lists the surgeon, the facility, the nights and the price." },
    { title: "You take your time", text: "Put two plans side by side for the same cut and the same stay. No package is paid before the examination." },
    { title: "Care after the operation", text: "A call after discharge, reviews for drains and the wound, and visits that continue over months." },
  ],

  quoteChecks: [
    "show where the cut sits and how long it runs?",
    "say whether both legs are covered?",
    "list liposuction as its own line if planned?",
    "state the nights in hospital and the room type?",
    "say whether garments and drains are included?",
    "explain what follow-up is covered and what happens if a wound opens?",
  ],

  extras: [
    "Liposuction of the thighs, if listed separately",
    "A second garment",
    "Dressings for a wound that heals slowly",
    "Blood tests and the anaesthesia fitness check",
    "Medicines after discharge",
    "GST, if shown separately",
    "Extra nights in hospital",
    "Help at home, and your time off work",
  ],
  insurance:
    "Insurance. A thigh lift for appearance is usually not covered by health policies. Repeated rashes or infection in hanging skin after large weight loss may be treated differently, so read your policy wording and put the question to your insurer in writing before you book. Cashless approval is never promised here.",
  payment:
    "Payment. Facilities and lenders set their own payment methods and instalments, and none are listed here. Keep your money back until you have been examined. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "Medical review is pending. A reviewer name, qualification and date will appear once a registered plastic surgeon signs off.",
    "The day and week ranges, garment period, stay and scar descriptions are general and await the reviewer.",
    "No satisfaction or complication figure appears, because none has been verified.",
    "Insurance and payment wording is general and still to be confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all cities): road times, station and airport names, metro and expressway status, stays and follow-up arrangements are
// general and must be checked against the partner facility and a dated public source before any page leaves noindex.

const tlDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Thigh Lift in Delhi: Cost, Scars, Recovery",
  h1: "Thigh lift in Delhi",
  metaDescription: "Thigh lift in Delhi: sample cost lines, groin wound care in heat and humidity, metro stairs and station walks after surgery, and stays for patients from the NCR.",
  intro: "The sample total for a thigh lift in Delhi depends on the cut position, the nights in hospital and whether liposuction is added. No partner facility is confirmed in Delhi yet, so no price is shown. Delhi patients plan around metro stairs, long station walks, summer heat that irritates a groin wound and a lift-less barsati or flat.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Delhi has plenty of hospitals, but a thigh lift needs a bed, a theatre and nurses used to groin wounds and drains. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital with theatre and overnight beds in Delhi, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "A nurse who knows groin wounds", why: "The fold stays moist and moves with each step", ask: "Who dresses my groin wound, and how often in the first week?" },
      { check: "Leg care against clots", why: "Early walking and leg pumps cut the clot risk", ask: "What is done for my legs in hospital, and when do I first walk?" },
      { check: "Marked standing, on the day", why: "Lines drawn lying down shift when you stand", ask: "Will the operating surgeon mark me standing, on the day?" },
    ],
  },
  travel: {
    intro: "Delhi patients come from Noida, Ghaziabad, Faridabad and Gurgaon, and many from further away. After a thigh lift the issues are metro stairs with a tight groin and a long car ride with bent knees.",
    airport: "Indira Gandhi International Airport (to be verified). Some travellers come in by road or rail from other states. Ask for a short, step-free route from the gate, since wide steps pull on the groin wound.",
    station: "New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar (to be verified). Ask for a wheelchair or a cart at the platform, since stairs strain a groin wound.",
    stayDays: "To be confirmed by the partner. One or more nights in hospital are common for a thigh lift {pending}",
    metro: "Delhi's metro has long stairs, interchange walks and packed coaches, and wide steps pull on a groin wound. A cab is easier for the first reviews, with the metro kept for later.",
    roadTimes: [
      { from: "Noida", time: "45 to 120 min", tip: "Ask for a review slot outside peak hours so your knees are not bent in a stuck car" },
      { from: "Ghaziabad", time: "45 to 120 min", tip: "From Ghaziabad, ask for a seat with leg room and plan a stop to walk a little" },
      { from: "Faridabad", time: "45 to 100 min", tip: "From Faridabad, ask whether the first review can fall on a lighter traffic day" },
      { from: "Gurgaon", time: "45 to 120 min", tip: "From Gurgaon, compare local surgeons first and then plan the review trips" },
    ],
    privacyNote: "A guest house or a relative's flat in Delhi spares you from explaining slow walking at home. Ask the hospital to keep the procedure name out of messages.",
    mapCaption: "Roads into Delhi from the NCR and other states, no building shown, drawn for a thigh lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Delhi hospital that will do thigh lifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi May to September heat and humidity (IMD records, with station and date), for the groin wound advice in the thigh lift plan", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses near the partner hospital with a lift or ground-floor rooms, with rates", source: "", asOf: "" },
  ],
  usefulness: "For people in Delhi and the NCR who want to know how a thigh lift fits metro stairs, summer humidity in a groin wound, a flat without a lift and long road trips for reviews, with notes on where to stay and which dates to avoid.",
  localCopy: [
    "In Delhi the groin wound meets heat, sweat and stairs at once, so the plan starts with the route home.",
    "The date matters more in Delhi than the day, because June and July strain a wound that rubs.",
    "Walk in short steps at first, and plan reviews for days when the roads are light.",
  ],
  localNotes: [
    { heading: "Metro stations and long walks", text: "Delhi's metro means stairs, escalators, long interchange walks and crowded coaches. After a thigh lift, wide steps pull on the groin. For the first weeks a cab to and from the facility is the usual choice. Ask the surgeon when a station walk is fine. {pending}" },
    { heading: "Heat and moisture in the groin fold", text: "A Delhi June is hot, and the monsoon that follows is humid. A garment over a groin wound holds sweat, and rash is common. Ask which cotton layer to wear, how many garments to buy and how to keep the fold dry. {pending}" },
    { heading: "Flats without a lift", text: "Many Delhi homes are on a first or second floor, or a barsati, with no lift. Ask the surgeon how many flights a day are fine in the first fortnight, and whether a stay on a lower floor with relatives is easier." },
    { heading: "The NCR trip to a review", text: "From Noida, Ghaziabad or Faridabad, a long drive means sitting with the knees bent. Ask whether you can lie on a back seat and stop on the way. A written wound plan lets a doctor near home check you if you cannot return." },
  ],
  sections: [
    {
      heading: "Delhi summers, the monsoon and the wound",
      paragraphs: [
        "A thigh lift is a wound in a fold, and Delhi's weather works against folds. Temperatures climb in May and June, the monsoon turns the air damp, and a winter morning brings fog and smog. A garment holds sweat against the groin for weeks. The surgeon sets the date on medical grounds, and the season is a fair thing to raise at the consultation.",
        "Ask for plain advice on dressings, powder, cotton layers and washing. Ask which products to avoid on healing skin, and what to do if the fold turns red or smells. We make no claim about what the weather does to healing.",
      ],
    },
    {
      heading: "Walking, stairs and a day outdoors",
      paragraphs: [
        "In the first two weeks you walk in short steps with the legs close. Stairs are possible with help and with a handrail on the side opposite the stronger leg. A walk of a few minutes every couple of hours helps the legs and lowers the clot risk, while standing still for long strains the wound.",
        "Delhi's pavements, steps at markets and train platforms are all hard in this period. Plan errands for later, and ask who will carry anything heavy.",
      ],
    },
    {
      heading: "Saree, lehenga and fitting clothes",
      paragraphs: [
        "A thigh lift is invisible under most clothes, and a saree or a long skirt hides the leg. Tight jeans and trousers rub the groin scar, and a lehenga with a heavy waistband strains it. Ask which fabrics and cuts are fine and when. Many people buy loose cotton salwars and long kurtas before the date.",
        "The wedding calendar in Delhi runs from autumn to winter, and a scar is pink and tender for months. Many surgeons suggest several months between the operation and a function. {pending}",
      ],
    },
    {
      heading: "Barsati rooms, terraces and the stairs to bed",
      paragraphs: [
        "Many Delhi homes have the bedroom upstairs or on a terrace, with steep, narrow stairs and no lift. After a thigh lift the first fortnight is a count of steps, and a trip up at night with a tight groin is a trial. Ask the surgeon how many flights a day are fine, and whether you can sleep on the ground floor of a relative's house.",
        "If the toilet is on another floor, ask for a commode seat in the bedroom, and plan who helps you.",
      ],
    },
    {
      heading: "Several surgeons, several plans",
      paragraphs: [
        "In a city with many surgeons you may hear a groin crease lift from one and a long inner thigh scar from another. Ask each why, where the scar will sit and what is left hanging. Carry the same weight record to each visit and ask for plans in writing.",
        "Compare the nights, the garment and the liposuction line before the totals.",
      ],
    },
  ],
};

const tlGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Thigh Lift in Gurgaon: Cost, Scars, Recovery",
  h1: "Thigh lift in Gurgaon",
  metaDescription: "Thigh lift in Gurgaon: sample cost lines, sitting through office days with a groin wound, driving, leg day at the gym and the road to Delhi.",
  intro: "The sample total for a thigh lift in Gurgaon depends on the cut position, the nights in hospital and whether liposuction is added. No partner facility is confirmed in Gurgaon yet, so no price is shown. Gurgaon patients usually sit for long hours at work, drive themselves and want a plan for the gym.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Gurgaon has large hospitals with theatres and beds, and a thigh lift needs both. The practical question is the order of operations if you plan more than one, so ask which stage this is. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital with theatre and overnight beds in Gurgaon, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "All stages priced in writing", why: "Many Gurgaon patients plan several lifts", ask: "What does each later stage cost, and is any price held for a year?" },
      { check: "Evening review slots", why: "Drain checks fall in the first fortnight", ask: "Can drain and wound checks be after work hours?" },
      { check: "A leave certificate", why: "HR teams ask for a note", ask: "What will the certificate say, and does it name the surgery?" },
    ],
  },
  travel: {
    intro: "Most people who have a thigh lift in Gurgaon live in the city or nearby sectors, and many expect to drive. After the operation, the question is who drives and how long you can sit in traffic with a groin wound.",
    airport: "Indira Gandhi International Airport is close to Gurgaon (to be verified). Ask for a short, step-free route from the gate, since wide steps pull on the groin wound.",
    station: "Gurgaon railway station, and Delhi stations for long-distance trains (to be verified). Ask for a wheelchair or a cart at the platform, since stairs strain a groin wound.",
    stayDays: "To be confirmed by the partner. One or more nights in hospital are common for a thigh lift {pending}",
    metro: "Gurgaon's metro link and rapid metro loop fill at peak hours. A cab or a driver, with the back seat reclined, is kinder to a groin wound in the first fortnight.",
    roadTimes: [
      { from: "Delhi", time: "45 to 120 min", tip: "Ask for a mid-day drain check, outside the worst of the expressway queues" },
      { from: "Faridabad", time: "60 to 120 min", tip: "From Faridabad, take leave for the review days in advance" },
      { from: "Rewari", time: "60 to 100 min", tip: "From Rewari, a written wound plan lets a local doctor help between visits" },
      { from: "Noida", time: "75 to 150 min", tip: "From Noida, plan a night in Gurgaon around the first drain check" },
    ],
    privacyNote: "A society with guards and a visitor log is a small world. Decide who is told what, and keep the procedure name off messages and invoices that go to an employer.",
    mapCaption: "Roads into Gurgaon from Delhi, Faridabad, Rewari and Noida, no building shown, drawn for a thigh lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Gurgaon hospital that will do thigh lifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: expressway peak-hour travel time between Delhi and Gurgaon, with source and date, to time the reviews after a thigh lift", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether a Gurgaon corporate group policy pays for any part of thigh lift work", source: "", asOf: "" },
  ],
  usefulness: "For office workers and families in Gurgaon who want to know how a thigh lift fits a desk and a car, a leg day habit, a society with a lift and a corporate leave policy, with notes on sitting, driving and the order of staged operations.",
  localCopy: [
    "In Gurgaon the question is how long you can sit with a groin wound, and how to stand up from a chair.",
    "The gym matters here, so the plan for squats and cycling needs a date from the surgeon.",
    "Staged operations are common after weight loss, and the order is worth settling first.",
  ],
  localNotes: [
    { heading: "Sitting at a desk with a groin wound", text: "A desk day means hours with the hips bent, which pulls on a groin scar. Ask the surgeon how long you can sit at a time, whether a cushion or a standing desk helps and how long before you can sit through a full meeting. {pending}" },
    { heading: "Driving and the clutch", text: "Gurgaon is a driving city. Working a pedal and checking a blind spot pull on the groin. Ask when driving is allowed, whether an automatic car is easier and who will take you for the first reviews. The date is the surgeon's call." },
    { heading: "Leg day and cycling", text: "Many Gurgaon patients lost weight with a trainer or programme and want to return to squats, lunges, cycling or running. Ask for dates for walking, light cardio, then leg work, and which moves to avoid for longer, such as deep squats and wide leg presses." },
    { heading: "Societies, lifts and domestic help", text: "A society flat with a lift is kinder than a walk-up in the first fortnight. A cook or a maid can take over cooking at floor level and lifting buckets. Decide who answers the door, since a trip across the flat in short steps takes time." },
  ],
  sections: [
    {
      heading: "A corporate calendar and a healing leg",
      paragraphs: [
        "Gurgaon offices run to targets and quarter ends. A thigh lift needs a clear week and then a lighter fortnight. Ask what you can do at a laptop from home in week two, how long you can sit, and what leave counts as medical. Plan the date between busy periods, and write your employer's leave rules down before you book.",
        "Business travel is a particular issue. A long flight with a swollen leg and a healing groin raises the clot risk and strains the wound. Ask the surgeon how long to wait before flying and what to do on the flight. {pending}",
      ],
    },
    {
      heading: "Insurance and group cover",
      paragraphs: [
        "Many Gurgaon patients are on group health policies through an employer. A thigh lift for appearance is usually outside them. Repeated skin infections or rashes in loose skin after major weight loss may be judged differently. Put the question to the insurer in writing, and ask for the reply in writing before you pay. We cannot say what your policy covers. {pending}",
      ],
    },
    {
      heading: "Staged plans after weight loss",
      paragraphs: [
        "Gurgaon has many bariatric and weight clinics, so thigh lift questions here often come with questions about the abdomen, arms and back. Ask the surgeon to set out the full plan, which stage first and how many months between stages. A lower body lift may cover the abdomen, hips and outer thigh in one operation, and an inner thigh lift may follow. See the [tummy tuck](/tummy-tuck) and [body lift](/body-lift) pages.",
        "Bring the weight records from the programme, the smallest and largest weights with dates, and any blood tests. Ask whether protein and iron levels need work before surgery.",
      ],
    },
    {
      heading: "Sitting through a long meeting",
      paragraphs: [
        "Eight hours in a chair bend the hips and press on a groin scar. After a thigh lift, a cushion, a standing desk or a stretch every thirty minutes can help. Ask the surgeon how long you may sit at once in week two and week four. {pending}",
        "A road trip to a client adds more sitting. Ask when you may take a trip of an hour or more, and how to break it up.",
      ],
    },
    {
      heading: "Why order and spacing matter",
      paragraphs: [
        "A thigh lift is often one stage among several, and the order changes the plan. A lower body lift first, then the inner thigh, is common, though a surgeon decides. Ask what happens to the groin scar if a later stage pulls on it, and what gap in months the surgeon wants.",
        "Ask also how long each stage keeps you off the gym. Most plans mean six weeks or more each time.",
      ],
    },
  ],
};

const tlLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Thigh Lift in Lucknow: Cost, Scars, Recovery",
  h1: "Thigh lift in Lucknow",
  metaDescription: "Thigh lift in Lucknow: sample cost lines, sitting on the floor at family functions after surgery, salwar and gharara clothing, and stays for patients from district towns.",
  intro: "The sample total for a thigh lift in Lucknow depends on the cut position, the nights in hospital and whether liposuction is added. No partner facility is confirmed in Lucknow yet, so no price is shown. Lucknow patients often ask about sitting on the floor at family occasions and prayer, and about the long ride back to a district town.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Lucknow has hospitals of many sizes, and a thigh lift needs a bed and a nurse who can manage drains. For visiting families the rules about attendants matter as much as the theatre. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital with theatre and overnight beds in Lucknow, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Ward rules for relatives", why: "Families from district towns tend to arrive together", ask: "How many attendants may stay, and when do visiting hours end?" },
      { check: "Drain visits on a fixed day", why: "Drain and wound checks fall in the first fortnight", ask: "Can I be seen on a set day, and who takes a call at night?" },
      { check: "The cut named in the quote", why: "Quotes use thigh lift loosely", ask: "Which scar, which legs and which extras does this quote include?" },
    ],
  },
  travel: {
    intro: "Lucknow patients come from Barabanki, Sitapur, Hardoi, Raebareli and Unnao, with some from Kanpur. For a thigh lift the puzzle is a clean, ground-floor place near the hospital for the drain fortnight, with floor sitting kept to a minimum.",
    airport: "Chaudhary Charan Singh International Airport, Amausi (to be verified). Ask for a short, step-free route from the gate, since wide steps pull on the groin wound.",
    station: "Lucknow Charbagh, and Lucknow Junction (to be verified). Ask for a wheelchair or a cart at the platform, since stairs strain a groin wound.",
    stayDays: "To be confirmed by the partner. One or more nights in hospital are common for a thigh lift {pending}",
    metro: "Lucknow's metro runs north to south and its stations mean stairs. With short steps and a garment, a cab or a family car is the usual choice early on.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "From Barabanki, a same-day drain check is workable for many" },
      { from: "Unnao", time: "60 to 100 min", tip: "From Unnao, ask about a night near the hospital if the drain visit falls on a busy day" },
      { from: "Sitapur", time: "90 to 150 min", tip: "From Sitapur, a short stay in Lucknow for the review week saves two long rides" },
      { from: "Kanpur", time: "90 to 150 min", tip: "From Kanpur, compare options on both sides before committing to review trips" },
    ],
    privacyNote: "A relative's home or a guest house in the city means you need not explain weeks of slow walking back home. Ask the hospital to keep the procedure name out of messages.",
    mapCaption: "Roads into Lucknow from Barabanki, Unnao, Sitapur and Kanpur, no building shown, drawn for a thigh lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Lucknow hospital does thigh lifts, and how many nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Lucknow monsoon damp by month, from IMD records, for groin dressing advice", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: ground-floor guest rooms near the partner hospital, with rates", source: "", asOf: "" },
  ],
  usefulness: "For patients from Lucknow and the districts around it who want to know how a thigh lift fits floor seating at family and religious occasions, loose salwar and gharara clothing, a joint household and the ride back from a district town.",
  localCopy: [
    "A Lucknow plan starts with the floor, because family occasions and prayers happen there.",
    "Loose, long clothing helps here, and the scar stays hidden under it.",
    "The drain visit falls in the second week, which is when the road from a district town feels long.",
  ],
  localNotes: [
    { heading: "Sitting on the floor at home and at prayer", text: "Many Lucknow households sit on the floor for meals, functions and prayer. Sitting cross-legged or kneeling pulls on the inner thigh scar and the groin. Ask the surgeon when you can sit on the floor, for how long and whether a low stool or chair is fine for family occasions in the meantime. {pending}" },
    { heading: "Salwar, churidar and gharara", text: "A loose salwar or a wide gharara is gentle on a healing groin, and a tight churidar rubs it. Buy loose, soft cotton before the date, and ask the surgeon when fitted clothes are fine. Drawstrings and tight waistbands near a hip scar are worth checking." },
    { heading: "District towns and the drain visit", text: "Barabanki, Sitapur and Hardoi send many patients to Lucknow. A short stay near the facility for the first review week saves a long ride on a bumpy road. Ask what a stay costs and what it includes. {tbc}" },
    { heading: "Language in the clinic", text: "Hindi and Urdu-influenced Hindi are common in Lucknow, and English is used in hospital paperwork. Ask for the written plan in the language you read most easily, and check that the quoted cut matches the one the surgeon described." },
  ],
  sections: [
    {
      heading: "Weddings, festivals and a crowded house",
      paragraphs: [
        "Weddings and festivals fill the Lucknow calendar, and houses fill with guests. A thigh lift is under clothing, but you will be asked to sit, stand and serve for long hours. Many surgeons suggest keeping several months between the operation and a big function, and the right gap is the surgeon's call. {pending}",
        "Plan with the household: who cooks, who serves, who sits with guests. Ask which religious fasts you can keep in the first fortnight, since fasting after anaesthesia matters.",
      ],
    },
    {
      heading: "A joint household and privacy",
      paragraphs: [
        "In many Lucknow homes several adults live together, and help is close. A groin and inner thigh wound needs dressing and cleaning, and not everyone is comfortable with a relative doing that. Decide in advance who helps, and ask the nurse to show them how. How much you share with the household is your choice, though the surgeon needs your full history.",
        "A hospital may limit visitors to one attendant on the ward. Ask the rules before the day, so the right person is the one who stays.",
      ],
    },
    {
      heading: "Heat, humidity and the wound",
      paragraphs: [
        "Lucknow summers are hot, and the monsoon is humid. A garment over a groin wound holds sweat, and rash and smell are real concerns. Ask which cotton layer to use, how to dry the fold and when to call. We make no claim about what the weather does to healing.",
        "In winter, fog and cold mornings make a trip for a review longer. A shawl over a loose salwar keeps the leg warm without pressing on the wound.",
      ],
    },
    {
      heading: "Bathing, privacy and who dresses the wound",
      paragraphs: [
        "A groin wound needs washing and dressing, and many people are uncomfortable asking a relative. In a joint household the helper is often a daughter, a daughter-in-law or a spouse, and the choice has weight. Decide in advance who helps, and ask the nurse to teach that person before discharge. A trained home nurse is another option, and the cost is worth asking about. {tbc}",
        "Ask what products to avoid on the wound, such as talc, oils and home pastes.",
      ],
    },
    {
      heading: "Weeks of leave and the household's rhythm",
      paragraphs: [
        "A thigh lift takes you out of the household's chores for weeks. Cooking at floor level, sitting to serve and squatting to wash clothes are all harder. Ask the surgeon for a date for each, and agree with the household who covers each task.",
        "Think about the festival calendar too, since a feast means hours of standing and serving.",
      ],
    },
  ],
};

const tlKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Thigh Lift in Kanpur: Cost, Scars, Recovery",
  h1: "Thigh lift in Kanpur",
  metaDescription: "Thigh lift in Kanpur: sample cost lines, two-wheeler and e-rickshaw rides, squat toilets, summer heat and groin care, and travel from Unnao and nearby towns.",
  intro: "The sample total for a thigh lift in Kanpur depends on the cut position, the nights in hospital and whether liposuction is added. No partner facility is confirmed in Kanpur yet, so no price is shown. People in Kanpur plan around two-wheelers and shared autos, squat toilets, stairs and a hot summer.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Kanpur has hospitals and nursing homes of different sizes. A thigh lift needs a bed and a nurse who manages drains, so ask each place how many nights it plans. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital with theatre and overnight beds in Kanpur, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "A bed for the first night or two", why: "Drains and groin wounds need a watching eye", ask: "How many nights are planned, and what does a night cost in my room type?" },
      { check: "Dressings at night", why: "A leaking groin wound cannot wait till morning", ask: "Who checks my dressings at night, and how do I call them?" },
      { check: "Same surgeon throughout", why: "The one who marks should cut", ask: "Will the surgeon I met do the whole operation and see my wound?" },
    ],
  },
  travel: {
    intro: "Kanpur's patients are mostly city dwellers or from towns an hour or two away. A shared auto, a scooter seat and a squat toilet all spread the thighs, so after a thigh lift the first fortnight is mostly about avoiding those movements.",
    airport: "Kanpur Airport at Chakeri has limited services (to be verified). Many travellers use Lucknow airport. Ask for a short, step-free route from the gate, since wide steps pull on the groin wound.",
    station: "Kanpur Central. Ask for a wheelchair or a cart at the platform, since stairs strain a groin wound.",
    stayDays: "To be confirmed by the partner. One or more nights in hospital are common for a thigh lift {pending}",
    metro: "Kanpur's metro covers only part of the city. A cab or a family car is easier than a shared auto, where a jolt lands on a tender groin.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Set drain visits for mid-morning, away from the Unnao bridge queues" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "From Kanpur Dehat, ask whether a nurse can check the groin dressing nearer home" },
      { from: "Fatehpur", time: "90 to 150 min", tip: "From Fatehpur, a night in Kanpur after discharge may beat a long ride" },
      { from: "Lucknow", time: "90 to 150 min", tip: "From Lucknow, compare surgeons on both sides before committing" },
    ],
    privacyNote: "You do not need to explain weeks of slow walking to neighbours. Ask the hospital to keep the procedure name out of calls and messages.",
    mapCaption: "Roads into Kanpur from Unnao, Kanpur Dehat, Fatehpur and Lucknow, no building shown, drawn for a thigh lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Kanpur hospital does thigh lifts, and how many nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: April to June heat in Kanpur, from IMD records, as it bears on groin fold rash and sweat", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: current Kanpur to Lucknow drive time, as it bears on a drain check that needs a second opinion", source: "", asOf: "" },
  ],
  usefulness: "For women and men in Kanpur and nearby towns who want to know how a thigh lift fits two-wheeler and shared auto rides, squat toilets, upper floor homes and a hot summer, with notes on who helps, where drains are checked and when to travel.",
  localCopy: [
    "In Kanpur the ride is the first problem, because a seat that spreads the thighs pulls on the scar.",
    "A squat toilet and an upper floor make the first fortnight hard, so set up the house first.",
    "Heat and dust shape the care of the groin wound.",
  ],
  localNotes: [
    { heading: "Two-wheelers, e-rickshaws and shared autos", text: "Many Kanpur families ride a scooter or take an e-rickshaw or a shared auto. Straddling a seat spreads the thighs and pulls on the inner thigh scar, and a jolting vehicle hurts a tender groin. Ask when you can ride or sit pillion, and plan a cab or a family car until then. {pending}" },
    { heading: "Squat toilets and floor kitchens", text: "A squat toilet strains a tight groin. Ask whether a commode seat or a raised stool can be arranged, and who will help. If cooking is done on the floor or a low platform, decide who takes over for the first weeks." },
    { heading: "Heat and sweat", text: "Kanpur reaches high temperatures from April to June. A garment traps heat and sweat in the groin fold, and rash is common. Ask what to wear under it, how many to buy and whether an air cooler or AC room is available at home. {pending}" },
    { heading: "A Lucknow second opinion", text: "Lucknow is the nearest other city we cover. People compare surgeons in both. Ask for the same written plan from each, with the cut position and the nights in hospital, before you compare totals." },
  ],
  sections: [
    {
      heading: "Stairs and the way into the house",
      paragraphs: [
        "Many Kanpur homes have a bedroom on a first or second floor. Stairs are possible after a thigh lift, but each step pulls on the groin. Ask how many flights a day are fine, whether the ground floor can serve as your room and whether someone can walk beside you.",
        "Think about the way in as well. A person leaving hospital after a night or two may be helped up a narrow stair in short steps. Ask the hospital about a wheelchair at your door.",
      ],
    },
    {
      heading: "Heat on a groin wound",
      paragraphs: [
        "From April to June Kanpur is hot and dry, and a close garment over a groin wound holds sweat. Rash in the fold is common, and a wet fold heals slowly. Ask which cotton layer to wear, how many garments to buy and how to dry the fold. A room with a cooler or AC helps, and the surgeon may suggest a date outside the hottest weeks. {pending}",
        "In the monsoon, damp air makes dressings soggy. Ask how often to change them on a wet day.",
      ],
    },
    {
      heading: "Who helps with a groin wound",
      paragraphs: [
        "Many Kanpur households have several adults at home in the day. A groin wound is private, and not every relative is the right helper. Pick one person, ask the nurse to teach them before discharge and decide who covers at night.",
        "Hospitals often allow one attendant on the ward. Ask the rule early, so the right person is the one who stays.",
      ],
    },
    {
      heading: "Getting a plan in a language you read",
      paragraphs: [
        "Hindi and Hinglish are common in Kanpur consultations. Ask for the cut position, the drain dates and the garment rules in writing in the language you read most easily. Bring your weight record to the first visit.",
        "If anyone promises how the legs will look before an examination, ask for the plan in writing and take a second opinion. Ask also whether a physiotherapist can teach walking and leg exercises.",
      ],
    },
    {
      heading: "Clothes, the toilet and the first walk home",
      paragraphs: [
        "Loose cotton salwars and long kurtas suit the first weeks, and a drawstring at the waist is gentler than a tight band near a hip scar. Buy two sets before the date. Ask the nurse to teach you how to stand from a chair and how to sit on a commode seat without spreading the legs. {pending}",
        "Plan the first walk from the car to the house with a helper on each side, and set a chair on the landing of the stairs if the house has one.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 4 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "tl-what", 1, "Can a thigh lift remove cellulite or thigh fat?", "No. It removes loose skin, and sometimes fat is removed with liposuction. Cellulite and weight are not treated by the skin cut. See [liposuction](/liposuction) for fat."),
  faqRow(T, null, "tl-scar", 2, "Where are the scars of a thigh lift?", "In the groin crease for a small lift, down the inner thigh toward the knee for a larger one, and along the hip for an outer thigh lift. They fade with time, and how much varies."),
  faqRow(T, null, "tl-open", 3, "Why do groin wounds sometimes open?", "The fold is warm, moist and moves with every step, so the wound edge is under strain. Surgeons anchor the repair and advise garments and short steps. Small openings often heal with dressings."),
  faqRow(T, null, "tl-inner-outer", 4, "What is the difference between an inner and an outer thigh lift?", "The inner thigh lift removes skin from the inside of the thigh through a groin or inner thigh cut. The outer thigh lift works along the hip and is often part of a lower body lift."),
  faqRow(T, null, "tl-weight", 5, "How long should my weight be steady first?", "A surgeon decides. Many ask for a period of steady weight, because further loss leaves new loose skin. {pending}"),
  faqRow(T, null, "tl-squat", 6, "When can I squat or sit on the floor?", "Not for several weeks. The surgeon sets the date, often around six weeks, and a commode seat helps until then. {pending}"),
  faqRow(T, null, "tl-stay", 7, "How many nights in hospital?", "One or more nights is common so that drains, pain and walking can be managed. The surgeon sets yours. {pending}"),
  faqRow(T, null, "tl-hi-kharcha", 8, "Thigh lift ka kharcha kis par depend karta hai?", "Cut kahan lagta hai aur kitna lamba hai, ek taang ya dono, liposuction judi hai ya nahi, aur hospital mein kitni raat rukna hai, in sab par. Quote mein har line likhwa lein. Dekhein [cost page](/cost/thigh-lift)."),
  faqRow(T, null, "tl-hi-rest", 9, "Thigh lift ke baad kitne din rest karna padta hai?", "Aam taur par office ka kaam 2 hafte ke aas paas shuru hota hai, lekin yeh surgeon tay karta hai. Zameen par baithna aur gym kai hafte baad hi hota hai. {pending}"),
  faqRow(T, null, "tl-hi-nishan", 10, "Thigh lift ke nishan kahan rehte hain?", "Nishan jaangh ki fold mein ya andar ki taraf neeche ghutne tak ho sakta hai. Surgeon operation se pehle khade karke nishan ki line banate hain. Nishan dheere dheere halka hota hai."),

  // ---- Delhi
  faqRow(T, "delhi", "tl-del-metro", 20, "Can I use the metro after a thigh lift?", "Not at first. Stations mean stairs and long walks, and wide steps pull on the groin. A cab is easier for the first visits. Ask the surgeon for a date."),
  faqRow(T, "delhi", "tl-del-heat", 21, "How do I manage a groin wound in a Delhi summer?", "Ask which cotton layer and dressing to use, how to dry the fold and when to call. We make no claim about what the heat does to healing."),
  faqRow(T, "delhi", "tl-del-flat", 22, "I live on the second floor without a lift. Is that a problem?", "It makes the first fortnight harder. Ask how many flights a day are fine, and whether a stay on a lower floor with relatives is easier."),
  faqRow(T, "delhi", "tl-del-ncr", 23, "I live in Noida. How do I manage drain visits?", "Ask for visits outside peak hours, a lying position on the back seat and a written wound plan that a doctor near home can follow."),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "tl-ggn-desk", 20, "How long can I sit at my desk after a thigh lift?", "In short spells at first. The surgeon sets how long and how often to stand. {pending}"),
  faqRow(T, "gurgaon", "tl-ggn-drive", 21, "When can I drive in Gurgaon?", "Pedal work and turning to check a blind spot pull on the groin. The surgeon sets the date, and someone else should drive you to the first reviews."),
  faqRow(T, "gurgaon", "tl-ggn-gym", 22, "When can I return to squats and cycling?", "Not for several weeks, and the surgeon sets dates for each. Walking comes first, then light cardio, then leg work. {pending}"),
  faqRow(T, "gurgaon", "tl-ggn-staged", 23, "Should the thigh lift come before or after a tummy tuck?", "A surgeon decides the order. Ask for the full plan in writing, with the gap in months between stages."),

  // ---- Lucknow
  faqRow(T, "lucknow", "tl-lko-floor", 20, "When can I sit on the floor for meals and prayer?", "Not for several weeks. A low stool or chair works in the meantime, and the surgeon sets the date. {pending}"),
  faqRow(T, "lucknow", "tl-lko-clothes", 21, "Which clothes are fine over the garment?", "Loose cotton salwars, wide gharara and long kurtas are gentle on the wound. Tight churidars and waistbands near a scar rub it."),
  faqRow(T, "lucknow", "tl-lko-district", 22, "I live in Sitapur or Hardoi. Do I need to stay near the hospital?", "Many people stay near the hospital until the first review. If you go home, ask for a written plan and a local doctor who can check the wound and call the surgeon."),
  faqRow(T, "lucknow", "tl-lko-festival", 23, "Can I fast during a festival after the operation?", "Ask the surgeon. Fasting after anaesthesia and with healing wounds needs a plan, and dates matter."),

  // ---- Kanpur
  faqRow(T, "kanpur", "tl-knp-ride", 20, "When can I ride a scooter or sit pillion?", "Not for several weeks, because straddling a seat pulls on the inner thigh scar. The surgeon sets the date. {pending}"),
  faqRow(T, "kanpur", "tl-knp-squat", 21, "I have a squat toilet at home. What do I do?", "Ask whether a commode seat or a raised stool can be arranged for the first fortnight, and who will help."),
  faqRow(T, "kanpur", "tl-knp-unnao", 22, "I live in Unnao. How do I manage drain visits?", "Ask the hospital to set the visits on days you can travel, and for a written wound plan a local doctor can follow."),
  faqRow(T, "kanpur", "tl-knp-lko", 23, "Should I compare Kanpur with Lucknow?", "Many people do. Compare the same cut, the same nights and the same follow-up, with line items in writing."),
];

export const thighLift: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Thigh Lift: Scars, Wound Care, Recovery",
      description: "How a thigh lift works, inner vs outer, scar areas, groin wound healing, a week-by-week recovery calendar, risks and what sets the price. Results vary.",
      cityTitle: "Thigh Lift in {city}: Cost, Scars, Recovery",
    },
    content: thighLiftContent,
    display: thighLiftDisplay,
    deskWork: "About 2 weeks, to be confirmed by the reviewer",
    costPage: thighCostPage,
    costFactors: thighCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: thighCosts,
  faqs,
  cityPages: [tlDelhi, tlGurgaon, tlLucknow, tlKanpur],
};
