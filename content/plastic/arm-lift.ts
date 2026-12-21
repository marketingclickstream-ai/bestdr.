import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// arm-lift: hub, national cost page, cost lines, FAQs and four city pages (Delhi, Gurgaon, Lucknow, Kanpur).
// Rules applied: no outcome promise, no counts, no named facility or doctor, no figure for price.
// Promoted from the cost-only file in release 5. Sample data / To be confirmed on every price line.

const ARM = "arm-lift";

const armCosts: CostLine[] = [
  line(ARM, 1, "Consultation and examination", "The surgeon and the facility"),
  line(ARM, 2, "Short-scar arm lift, both arms, usual total", "Amount of loose skin and anaesthesia"),
  line(ARM, 3, "Standard arm lift, both arms, usual total", "Scar length from armpit to elbow and the stay"),
  line(ARM, 4, "Extended arm lift, both arms, usual total", "Scar carried onto the side of the chest"),
  line(ARM, 5, "Add-on: liposuction of the arms", "Whether fat is removed first"),
  line(ARM, 6, "Compression sleeves and dressings", "How many sleeves and what is included"),
  line(ARM, 7, "Follow-up visits and medicines", "Ask in writing before you book"),
];

const armCostPage: NationalCostPage = {
  seoTitle: "Arm Lift Cost in India: Scar Length and Total Bill",
  metaDescription: "How arm lift (brachioplasty) cost is built: how far the scar runs, one or both arms, liposuction and sleeves. No range is shown until dated quotes exist.",
  h1: "Arm lift (brachioplasty) cost in India",
  answer: "An arm lift removes loose upper arm skin through a scar along the inner arm, so the total mostly follows how long that scar must be, whether fat is also removed and whether the quote covers one arm or both. Nothing is priced yet, and a range will come with its date and source.",
  unit: "total",
  rangeHeading: "Sample totals by scar length",
  rangeCaption: "Lines are separate cases, so they cannot be summed.",
  planner: {
    heading: "Ask for the scar before you ask for the price",
    formula: "Total = surgeon + anaesthesia + theatre + (short, standard or extended plan) + liposuction if any + sleeves + follow-up",
    steps: [
      "Ask the surgeon to mark how far the scar runs, from the elbow toward the armpit and onto the chest.",
      "Ask whether the quote covers both arms in one sitting or one arm at a time.",
      "Ask whether liposuction of the arms is part of the plan or a separate line.",
      "Ask how many compression sleeves are in the price.",
      "Ask whether the quote lists day care or a night in hospital.",
    ],
  },
  extraSections: [
    {
      id: "scar-length",
      heading: "How far the scar runs, and what that does to the bill",
      tocLabel: "Scar length",
      lead: "The name of the operation says little. What counts is how much skin is removed and how long the cut must be. The table lists plain differences. A surgeon decides for you. {pending}",
      table: {
        caption: "General differences between plans. A surgeon examines you first.",
        head: ["Plan", "Where the scar runs", "Usual situation", "What to ask"],
        rows: [
          ["Short scar", "A short cut hidden in the armpit", "Mild loose skin near the armpit", "Will a short scar leave skin loose near the elbow?"],
          ["Standard", "Along the inner arm from the armpit toward the elbow", "Moderate to large loose skin on the upper arm", "How visible is the scar when I raise my arm or wear a sleeveless blouse?"],
          ["Extended", "Along the arm and onto the side of the chest", "Loose skin that continues down the side of the chest", "Is the chest scar within my usual blouse or bra line?"],
          ["With liposuction first", "Small cuts for fat removal, then the skin cut", "Skin laxity with a fatty layer on top", "Is liposuction a separate line, and does it change my recovery?"],
        ],
      },
    },
    {
      id: "sleeves-and-blouses",
      heading: "Sleeves, blouses and the first weeks",
      tocLabel: "Sleeves and blouses",
      paragraphs: [
        "A scar on the inner arm shows when you raise your arm or wear a sleeveless blouse or a short-sleeved kurta. Ask the surgeon how the scar will look in the clothes you wear most. Plan to wear loose, long sleeves while healing, and plan tailoring after the swelling settles.",
        "Ask how many compression sleeves are in the price, and whether the first pair fits again once swelling falls. Washing a sleeve daily in the hot months needs a second pair. {pending}",
        "Lifting a child, a bucket or a gas cylinder strains the wound. Decide who does these tasks for several weeks, and ask the surgeon how long.",
      ],
    },
    {
      id: "weight-first",
      heading: "When the arms come after weight loss",
      tocLabel: "After weight loss",
      paragraphs: [
        "Arm skin often hangs after large weight loss. Many surgeons want weight to be steady for a period before the operation, because a further change alters the result. If you also have loose skin on the abdomen or thighs, ask for a staged plan. See [tummy tuck](/tummy-tuck), the [body lift cost page](/cost/body-lift) and the [thigh lift cost page](/cost/thigh-lift).",
        "Ask whether the surgeon wants blood tests for haemoglobin and protein levels first, because healing depends on them. {pending}",
      ],
    },
  ],
  factors: [
    { factor: "Scar length and skin removed", why: "A short scar in the armpit and a scar that runs onto the chest are different operations with different times." },
    { factor: "One arm or both", why: "Most quotes cover both arms, so check which one the total is for." },
    { factor: "Liposuction first", why: "Removing arm fat before the skin cut is priced on top of the skin work." },
    { factor: "Anaesthesia", why: "General anaesthesia costs more than local with sedation, and the surgeon decides which is fit." },
    { factor: "Facility and stay", why: "A day-care unit and a hospital price the theatre and room differently." },
    { factor: "Sleeves and follow-up", why: "Sleeves, dressings and review visits may be separate lines." },
    { factor: "Staging with other lifts", why: "A combined plan with a tummy tuck or thigh lift changes how bills are split." },
    { factor: "City and unit", why: "Local rents and wages move the fee, and a day-care unit is priced apart from a hospital." },
  ],
  notIncluded: [
    "Liposuction of the arms, if listed separately",
    "A second pair of sleeves",
    "Blood work before surgery",
    "Medicines to take home",
    "A touch-up for a wide or raised scar",
    "Reviews beyond the first few",
    "GST, if it is a separate line",
    "Travel, and the days you need help with lifting at home",
  ],
  compareQuotes: [
    "Ask each surgeon to mark the planned scar on your arm, then compare totals for the same scar.",
    "Check that both arms are in the quote.",
    "Find out who will operate and look up their registration.",
    "Ask what a scar touch-up costs and when it is advised.",
    "Wait for an in-person look at your arms before paying anything.",
  ],
  insurance: "An arm lift for appearance is usually not covered by health policies. Skin problems after large weight loss, such as rashes under loose skin, may be treated differently, so check your policy wording and ask your insurer in writing.",
  payment: "Lenders and facilities decide instalment terms, which this page does not list. GST wording is still to be confirmed. {tbc}",
  method: "No arm lift price appears yet. Each future line will carry its source type, the number of dated quotes behind it and the month it was collected. At least three dated quotes from separate sources are needed before the pending label comes off. We use no figures copied from other websites.",
  faqs: [
    { q: "What decides the cost of an arm lift?", a: "How far the scar runs and how much skin is removed, whether liposuction is added, the anaesthesia, the facility and the sleeves." },
    { q: "Does the quote cover both arms?", a: "Often yes, but not always. Ask for it in writing, because one arm costs less and the total can look low." },
    { q: "Is liposuction included?", a: "Only if the quote says so. It is often a separate line." },
    { q: "Does insurance cover an arm lift?", a: "Usually not for appearance. Skin problems under loose skin may be treated differently. Read your policy and write to your insurer." },
    { q: "Will there be a visible scar?", a: "Yes. The scar sits along the inner arm and fades over months, and how far it fades varies. A surgeon marks it before surgery." },
    { q: "How long is recovery?", a: "Many people return to desk work after about a week or two, with lifting limits for weeks. A surgeon sets yours. {pending}" },
  ],
  sources: [NMC_SOURCE],
};

const T = ARM;

// ------------------------------------------------------------------ hub
// TODO-VERIFY: every day and week range, the sleeve period, the stay and the scar descriptions are general statements for the
// plastic surgeon reviewer to confirm or replace. Marked {pending} where shown.

export const armLiftDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What an arm lift changes, and where the scar goes",
  recoveryHeading: "Recovery calendar for an arm lift, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/arm-lift#risks",
  priceLabel: "Arm lift, both arms, usual total bill",
  priceLinkText: "Scar length and add-ons",
  costMode: "options",
  costHeading: "What an arm lift costs, by plan",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Short, standard and extended arm lift",
    techniquesCaption: "Plain differences between the plans. A surgeon decides which fits your skin and where you can accept a scar.",
    tocTechniques: "Types of arm lift",
  },
  tocLabels: { surgery: "What it changes", choices: "Plans and situations" },
};

export const armLiftContent: TreatmentContent = {
  dek: "An arm lift (brachioplasty) removes loose skin from the upper arm, and sometimes some fat, through a scar along the inner arm. It does not build muscle or treat weight. The [cost](/cost/arm-lift) follows the scar length, one arm or two, and the facility. A plastic surgeon decides who it suits, and desk work often resumes after one to two weeks {pending}.",

  shortAnswers: [
    { q: "What does it change?", a: "Hanging skin under the upper arm, the so-called bat wing. It leaves muscle bulk and body weight alone.", href: "#surgery", linkText: "What it changes" },
    { q: "Where is the scar?", a: "Along the inner arm, from the armpit toward the elbow, and in a larger plan onto the side of the chest.", href: "#scar-placement", linkText: "Scar placement" },
    { q: "Who should wait?", a: "Anyone still losing weight, smokers who have not stopped, and people whose arm swelling has another cause.", href: "#risks", linkText: "Who should wait" },
    { q: "How long is recovery?", a: "A sleeve for weeks, no lifting for about six weeks, and a scar that matures over a year {pending}.", href: "#recovery", linkText: "The weekly calendar" },
  ],

  operation: {
    lead: "An arm lift is an operation under anaesthesia. The surgeon marks the skin to be removed while you stand with the arm raised, cuts along the inner arm, removes the extra skin, and closes the wound in layers. Liposuction may come first when a fatty layer sits above the loose skin. A surgeon decides whether it suits you.",
    body: "The scar runs along the inner side of the upper arm, and it stays for life. It fades over many months, and how far it fades varies from person to person. An arm lift reshapes the arm after a large weight change or with age. It does not make the arm thinner by itself, and it does not fix weakness in the muscle. Read how it relates to [liposuction](/liposuction), a [tummy tuck](/tummy-tuck) and a [body lift](/body-lift).",
    caption: "Loose skin along the inner upper arm, with the scar line a surgeon marks from armpit toward elbow.",
    ask: "How long will my scar be, and where exactly will it sit when my arm hangs and when I raise it?",
    how: [
      "Consultation: the surgeon pinches and examines the skin, checks how much fat lies above it, and asks about your weight history and any bariatric surgery.",
      "Fitness check: blood tests, including haemoglobin and protein levels, and an anaesthesia assessment. Smoking, diabetes and blood thinners are reviewed.",
      "Marking: standing, with the arm raised and then lowered, the surgeon draws the planned scar and the skin to be taken.",
      "Anaesthesia: general anaesthesia is common, and some plans use local anaesthesia with sedation. The anaesthetist explains the plan.",
      "Fat removal: if planned, small cuts allow liposuction of the arm before the skin is cut.",
      "Skin removal and closure: the extra skin is removed and the wound is closed in layers. A drain may be placed if the surgeon uses one.",
      "Sleeves: compression sleeves and dressings go on before you wake. A day-care discharge or one night in hospital are both common, and the surgeon decides {pending}.",
    ],
    whoItSuits: [
      { term: "Loose skin that hangs", text: "Adults with upper arm skin that droops when the arm is raised, after weight loss or with age, whom exercise did not change." },
      { term: "Steady weight", text: "People whose weight has held for a period the surgeon finds sensible. A large change afterwards alters the result." },
      { term: "Comfort with a long scar", text: "People who have seen the planned scar line drawn on their arm and accept where it lies." },
      { term: "Health in order", text: "People who do not smoke, whose diabetes and blood pressure are controlled, and who can avoid lifting for weeks." },
    ],
  },

  techniques: {
    lead: "Clinics use these names loosely, and some use them as price tiers. Ask what is cut, where the scar ends and whether fat is removed in the quote you are given.",
    rows: [
      { name: "Short-scar arm lift", how: "A short cut hidden in the armpit. Skin near the armpit is lifted and removed", often: "Mild loose skin that sits high on the arm, close to the armpit", ask: "Will skin still hang near my elbow afterwards?" },
      { name: "Standard arm lift", how: "A cut along the inner arm from the armpit toward the elbow. Skin is removed along the whole length", often: "Moderate to large loose skin along the upper arm after weight loss", ask: "How visible is the scar in a short-sleeved blouse or kurta?" },
      { name: "Extended arm lift", how: "The standard cut carried onto the side of the chest to take loose skin that continues there", often: "Loose skin that runs from the arm down the side of the chest and bra line", ask: "Where does the chest scar end, and will it show in my usual blouse or bra?" },
      { name: "Arm lift with liposuction", how: "Fat is removed through small cuts before the skin is cut", often: "People with a fatty layer above the loose skin", ask: "Is liposuction a separate line, and does it change my sleeve period?" },
    ],
    note: "Loose skin on several areas after major weight loss is often planned in stages. See the [thigh lift](/thigh-lift) and [body lift](/body-lift) pages.",
  },

  extraSections: [
    {
      id: "scar-placement",
      heading: "Scar placement: inner arm, back of the arm and the armpit",
      tocLabel: "Scar placement",
      lead: "The scar is the price of an arm lift, and its position decides how often you will see it. Surgeons choose among a few lines. The table lists what they weigh. {pending}",
      table: {
        caption: "Scar lines and what to ask. A surgeon decides for you.",
        head: ["Scar line", "Where it sits", "What it shows in", "Ask"],
        rows: [
          ["Inner arm", "Along the underside, toward the body", "Hidden with the arm down, seen when the arm is raised", "How does it look when I reach up or wave?"],
          ["Back of the arm", "Along the back, less often chosen", "Seen from behind and in sleeveless clothes", "Why this line for me, and not the inner arm?"],
          ["Armpit only", "A short curved cut in the crease", "Rarely visible", "Is the skin loss mild enough for this?"],
          ["Onto the chest", "Along the arm, then down the side of the chest", "Edge of a blouse, a bra band or a swimsuit", "Where exactly does it end?"],
        ],
      },
    },
    {
      id: "after-weight-loss",
      heading: "When the arms come after weight loss",
      tocLabel: "After weight loss",
      paragraphs: [
        "Most people who ask for an arm lift have lost a lot of weight, by diet, by bariatric surgery or after a pregnancy. The skin lost its stretch and stayed. Surgeons usually want weight to be steady first, because a further loss leaves new loose skin and a gain stretches the repair. Ask what steady weight means for you, and for how many months. {pending}",
        "Healing needs protein, iron and vitamins. After bariatric surgery these can run low, and a surgeon may check blood levels and ask for a dietitian's note. Ask for the tests to be listed, and ask whether the arm lift is planned before or after skin removal elsewhere. Staged plans are common, and each stage is a separate operation with its own bill.",
      ],
    },
    {
      id: "compression-and-sleeves",
      heading: "Compression sleeves and the first weeks",
      tocLabel: "Compression sleeves",
      paragraphs: [
        "A close sleeve presses on the arm from the first day. It controls swelling and supports the wound. You usually wear it day and night at first and then by day for some weeks. A sleeve that is too tight on the hand or the fingers is a reason to call the surgeon, so check that your fingers stay warm and pink. {pending}",
        "Plan two pairs so that one can be washed. In hot months a sleeve traps sweat, and rash under it is common. Ask which cotton layer to wear beneath it and how to dry it.",
        "Raising the arms above the shoulder is limited at first, because it pulls on the wound. Hair washing, hanging clothes, lifting a child and cooking at a high shelf all need help for a while. Ask the surgeon for a date for each.",
      ],
    },
    {
      id: "anaesthesia",
      heading: "Anaesthesia in general terms",
      tocLabel: "Anaesthesia",
      paragraphs: [
        "Most arm lifts are done under general anaesthesia, which means you are asleep and a machine helps you breathe. Some smaller plans use local anaesthesia with sedation. The anaesthetist, not the surgeon alone, decides what is fit for your health, and sees you before the day.",
        "Tell the anaesthetist about every medicine, any past reaction to anaesthesia, snoring or sleep apnoea, asthma and your last meal. Ask who will stay with you until you wake and what the plan for nausea is.",
      ],
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Which plan do you advise for me, and what would a smaller or larger plan change?",
        "Will you draw the scar on my arm before I agree, and can I see it in a mirror with the arm raised?",
        "Is liposuction part of the plan, and is it a separate line?",
        "Both arms in one sitting, or one at a time, and why?",
        "How long is the sleeve worn, and how many sleeves are in the price?",
        "What nerve and feeling changes do you see on the inner arm, and for how long?",
        "What follow-up visits are in the price, and what does an extra visit cost?",
        "If a scar needs a touch-up, when do you advise it and what do I pay?",
      ],
    },
    {
      id: "price-drivers",
      heading: "What moves the price",
      tocLabel: "Price drivers",
      lead: "No price is shown yet. These are the lines that change a quote, in the order most people notice them.",
      bullets: [
        "Scar length and the amount of skin removed.",
        "One arm or both in the quote.",
        "Liposuction first, if planned.",
        "General anaesthesia or local with sedation.",
        "Day care or a night in hospital.",
        "Sleeves, dressings and the number of reviews.",
      ],
      note: { label: "Next", text: "Read the [arm lift cost page](/cost/arm-lift) for the line-by-line quote checker." },
    },
  ],

  recovery: {
    lead: "Recovery looks like this for most people, though your surgeon sets your own plan. The days and weeks below are general figures that the plastic surgeon reviewer will confirm or replace. {pending}",
    body: "Expect swelling and bruising along the arm, tightness when you stretch it out, a sleeve on day and night and help with tasks that need the arms raised. Keep the arms close and rest them on a pillow when you lie down.",
    highlights: [
      { pre: "about", big: "1 to 2 weeks", text: "Before many people return to desk work" },
      { pre: "about", big: "6 weeks", text: "Before lifting and strenuous arm exercise are usually allowed" },
      { pre: "months", big: "6 to 12", text: "Swelling settles and the scar matures" },
    ],
    timeline: [
      { when: "Day 0 to 2", notice: "Drowsiness, arms wrapped and sore, tight sleeves, fingers a little puffy", doThis: "Rest with the arms raised on pillows. Wiggle the fingers often. Take medicines as prescribed." },
      { when: "Day 3 to 7", notice: "Bruising spreads down the arm to the elbow or hand, tightness on stretching", doThis: "Short walks. Keep the sleeve on. Do not raise the arms above the shoulder. Attend the first review." },
      { when: "Week 2", notice: "Stitches or dressings reviewed. Swelling and a pulling feeling remain", doThis: "Light tasks at home. No lifting. Desk work if the surgeon agrees and the mouse hand is comfortable." },
      { when: "Week 3 to 4", notice: "More energy. Numb or tingling patches on the inner arm", doThis: "Keep the sleeve by day. Gentle reach and stretch as advised. No carrying a child." },
      { when: "Week 6", notice: "Most people feel close to usual, with a firm pink scar", doThis: "Ask about lifting, driving and gym. Review visit." },
      { when: "Month 3 to 4", notice: "Swelling mostly down. The scar is pink and firm", doThis: "Gradual return to arm exercise. Scar care as advised, and sun cover for the inner arm." },
      { when: "Month 6 to 12", notice: "Swelling settles and the scar fades slowly", doThis: "Final review. Discuss any scar revision only once the scar has matured." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 6"],
      rows: [
        { label: "Desk work", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Washing own hair", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Lifting a child", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
        { label: "Driving or riding", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Gym or weights", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. Swelling, scar tension and tiredness vary with the plan, whether liposuction was added and your health. Keep weddings, travel and exam dates well clear.",
  },

  risks: {
    lead: "Every operation carries risk. The ten below come up most often, with a plain description and a question for each. Your surgeon will go through the full list for you.",
    rows: [
      { risk: "Visible scar", means: "A line from armpit to elbow or beyond, that can be wide, raised or dark in some people.", ask: "What scar care do you advise, and when do you judge the scar mature?" },
      { risk: "Bleeding and bruising", means: "Blood collecting under the skin, sometimes needing a return to theatre.", ask: "What do you do if I bleed, and where would I be treated?" },
      { risk: "Fluid collection (seroma)", means: "Fluid under the skin of the arm, sometimes needing draining.", ask: "How do you lower the chance, and how is it treated?" },
      { risk: "Infection", means: "Redness, heat, pus or fever at the wound.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "Wound healing problems", means: "Parts of the wound edge may open, more often in smokers and after large weight loss.", ask: "What do you advise about nicotine and nutrition before surgery?" },
      { risk: "Numbness, tingling or nerve injury", means: "A nerve that runs along the inner arm can be bruised or cut, leaving numb patches that may last months.", ask: "How do you protect the nerve, and how long can numbness last?" },
      { risk: "Swelling of the hand or arm", means: "A sleeve that is too tight, or lymph that drains slowly, can swell the hand.", ask: "How do I tell normal swelling from a problem, and what do I do?" },
      { risk: "Asymmetry or contour irregularity", means: "The two arms may differ, or the contour may be uneven or dimpled.", ask: "Which differences are normal, and what is the plan if one persists?" },
      { risk: "Loose skin returning", means: "Further weight change or ageing can leave new loose skin.", ask: "What weight change would affect my result?" },
      { risk: "Anaesthesia risks", means: "Nausea, breathing and heart events, higher with some illnesses.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your surgeon at once for fever, spreading redness or heat, pus, severe pain, a fast-growing swelling on one arm, a cold, pale or blue hand, chest pain or breathlessness. If your surgeon is unreachable, go to an emergency department at once.",
    wait: [
      "Your weight is still changing",
      "You smoke or use nicotine and have not stopped as advised",
      "Your diabetes or blood pressure is uncontrolled",
      "Blood tests show low haemoglobin or protein that is not yet corrected",
      "You have swelling of the arm from another cause, such as past lymph node surgery",
      "You have an active skin infection or rash on the arm",
      "You expect the operation to make the arm thinner or stronger",
      "You cannot arrange help with lifting for several weeks",
    ],
    tell: [
      "Weight changes and any bariatric surgery",
      "All medicines, supplements and blood thinners",
      "Past breast or underarm surgery, including lymph node removal",
      "Diabetes, thyroid, heart, lung or bleeding conditions",
      "Smoking, nicotine and alcohol",
      "Keloids or wide scars in you or your family",
    ],
  },

  patientQuestions: [
    { q: "Where will the scar sit?", href: "#scar-placement", linkText: "Read: scar placement" },
    { q: "Is it right after weight loss?", href: "#after-weight-loss", linkText: "Read: after weight loss" },
    { q: "How long do I wear a sleeve?", href: "#compression-and-sleeves", linkText: "Read: compression sleeves" },
    { q: "What is the anaesthesia plan?", href: "#anaesthesia", linkText: "Read: anaesthesia" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
    { q: "What do I ask the surgeon?", href: "#questions", linkText: "Read: questions to ask" },
  ],

  quoteProcess: [
    { title: "A coordinator takes your first call", text: "Phone or WhatsApp. Tell them your town and your questions. Nobody should push you to book on this call." },
    { title: "A surgeon examines your arms", text: "In person, with the arms raised and lowered. Photos give a first view, but the plan is decided at the examination." },
    { title: "The plan arrives in writing", text: "It names the scar length, says whether liposuction is included and lists the surgeon, the facility and the price." },
    { title: "You take your time", text: "Put two plans side by side for the same scar and the same stay. No package is paid before the examination." },
    { title: "Care after the operation", text: "A call after discharge, reviews for the wound and the sleeve, and visits that continue over months." },
  ],

  quoteChecks: [
    "show where the scar will run, drawn or described in writing?",
    "say whether both arms are covered?",
    "list liposuction as its own line if planned?",
    "state day care or the nights in hospital?",
    "say how many sleeves are in the price?",
    "explain what follow-up and scar care is covered?",
  ],

  extras: [
    "Liposuction of the arms, if listed separately",
    "A second pair of sleeves",
    "Blood tests and the anaesthesia fitness check",
    "Medicines after discharge",
    "A touch-up for a wide or raised scar",
    "GST, if shown separately",
    "Extra nights in hospital",
    "Help at home for lifting, and your time off work",
  ],
  insurance:
    "Insurance. An arm lift for appearance is usually not covered by health policies. A rash or infection under hanging skin after large weight loss may be treated differently, so read your policy wording and put the question to your insurer in writing before you book. Cashless approval is never promised here.",
  payment:
    "Payment. Facilities and lenders set their own payment methods and instalments, and none are listed here. Keep your money back until you have been examined. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "Medical review is pending. A reviewer name, qualification and date will appear once a registered plastic surgeon signs off.",
    "The day and week ranges, sleeve period, stay and scar descriptions are general and await the reviewer.",
    "No satisfaction or complication figure appears, because none has been verified.",
    "Insurance and payment wording is general and still to be confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all cities): road times, station and airport names, metro and expressway status, stays and follow-up arrangements are
// general and must be checked against the partner facility and a dated public source before any page leaves noindex.

const alDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Arm Lift in Delhi: Cost, Scar, Recovery",
  h1: "Arm lift in Delhi",
  metaDescription: "Arm lift in Delhi: sample cost lines, scar and sleeve questions, metro and crowd travel after surgery, summer heat, winter smog and stays for patients from the NCR.",
  intro: "The sample total for an arm lift in Delhi depends on the scar length, one arm or two and the facility. No partner facility is confirmed in Delhi yet, so no price is shown. Delhi patients plan around crowded public transport, extreme summer heat, winter smog and a wardrobe of sleeveless clothes.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Delhi has hospitals of every size and many day-care surgical units. For an arm lift the room matters less than the team, so ask who operates, who assists and who sees you if the sleeve or the hand causes trouble. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Delhi, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Hand and sleeve check before you leave", why: "A sleeve that is too tight can cut the blood flow to the hand", ask: "Who checks my fingers before I go home, and what do I do if they turn cold overnight?" },
      { check: "Marked scar photographed", why: "The line drawn standing up is the line that gets cut", ask: "Will my marked arm be photographed so the scar matches the plan?" },
      { check: "Day care or a bed, in writing", why: "Quotes in a big city differ on this point", ask: "Is a night included, and what does an extra night cost?" },
    ],
  },
  travel: {
    intro: "Delhi patients come from Noida, Ghaziabad, Faridabad and Gurgaon, and many from other states. After an arm lift the problem is the ride home with two wrapped arms, and keeping a crowd's elbows away from them.",
    airport: "Indira Gandhi International Airport (to be verified). Some travellers also use other airports and come in by road or rail. Ask about help with luggage, since lifting a bag strains the scar line.",
    station: "New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar (to be verified). Ask for a porter, since two sore arms cannot carry a bag.",
    stayDays: "To be confirmed by the partner. A same-day discharge or one night is common for an arm lift {pending}",
    metro: "Delhi's metro is quick, but its coaches are packed and its stations have long walks. A packed coach is the worst place for a sore arm, so a cab is the realistic choice for the first reviews.",
    roadTimes: [
      { from: "Noida", time: "45 to 120 min", tip: "Book the review for late morning, when the Ring Road and the Noida link ease off" },
      { from: "Ghaziabad", time: "45 to 120 min", tip: "From Ghaziabad, ask for a back seat with room for both arms so the sleeves are not squeezed" },
      { from: "Faridabad", time: "45 to 100 min", tip: "Faridabad trips run through slow stretches, so ask whether the review can fall on a lighter day" },
      { from: "Gurgaon", time: "45 to 120 min", tip: "Gurgaon patients can compare local surgeons first, which saves two long road trips" },
    ],
    privacyNote: "In Delhi a guest house or a relative's flat hides sleeves and slings from neighbours. Ask the unit to leave the procedure name out of texts.",
    mapCaption: "Roads into Delhi from Noida, Ghaziabad, Faridabad and Gurgaon, no building shown, drawn for an arm lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Delhi hospital or day-care unit that will do arm lifts, and its discharge hours", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi winter pollution readings for the months patients most often book (CPCB, with station and date)", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses near the partner unit that take recovering patients, with rates", source: "", asOf: "" },
  ],
  usefulness: "For people in Delhi and the NCR who want to know how an arm lift fits a metro commute, a hot summer in a sleeve, a sleeveless wedding wardrobe and a smoggy winter, with notes on getting home, where to stay and when to schedule.",
  localCopy: [
    "In Delhi the first plan is the trip home, because a sore arm and a crowded coach do not go together.",
    "The calendar here is crowded with wedding functions, so the date of the scar matters as much as the date of the operation.",
    "Reviews fall in the second week, when roads from the NCR feel long.",
  ],
  localNotes: [
    { heading: "The ride home and the crowd", text: "Delhi's metro and buses fill quickly, and strangers bump arms and pull at straps. For the first two weeks a cab or a private car is the usual choice, and an escort who stands between you and the crowd. Ask the facility whether a wheelchair is available at the door. {pending}" },
    { heading: "Sleeves in May and June", text: "Delhi summers are very hot. A compression sleeve traps sweat, and rash under it is common. Ask what cotton layer to wear, how many pairs to buy and whether a cooler room at home is possible. The surgeon decides the date on medical grounds, and the season is a fair question to raise." },
    { heading: "From the NCR towns", text: "If you live in Noida, Ghaziabad or Faridabad, ask for reviews on days and times when the road is lighter. A written wound and sleeve plan lets a doctor near home check you if you cannot return in time." },
    { heading: "Hindi, English and Punjabi in the clinic", text: "Consultations in Delhi move between English, Hindi and Punjabi. Ask for the plan, the scar line and the sleeve instructions in writing, in the language you read most easily, and check that the quoted scar matches the one the surgeon drew." },
  ],
  sections: [
    {
      heading: "Planning around Delhi's seasons and its wedding calendar",
      paragraphs: [
        "Delhi has three loud seasons: a hot summer, a humid monsoon and a cold winter with days of heavy smog. An arm lift asks you to wear a close sleeve day and night at first. In June the sleeve is hard to bear. In the monsoon, damp skin under it can break out. In November and December the smog can make an outdoor trip tiring. No month is perfect, and the surgeon sets the date on medical grounds.",
        "The wedding calendar adds its own weight. Sleeveless blouses, lehengas and short-sleeved kurtas are the point of the operation for many people, and a pink, firm scar in the first months is at its most visible. Many surgeons suggest keeping several months between the operation and a function where the arms will be bare. {pending}",
      ],
    },
    {
      heading: "Working in a Delhi office with a healing arm",
      paragraphs: [
        "Desk work in Delhi usually means a long commute and a laptop. After an arm lift, typing is possible earlier than lifting. Ask the surgeon whether you can work from home in the second week, how long you can keep the arm at a keyboard and how to rest it between calls.",
        "The commute is the harder part. A sleeve, a bag strap and a metro handrail do not go together. Ask whether a lighter bag, a cab and a few days of home work make sense, and have your employer's leave rules in writing before you book.",
      ],
    },
    {
      heading: "Winter smog and a wound under a sleeve",
      paragraphs: [
        "We make no claim about what smog does to healing. Ask the surgeon whether to stay indoors on bad days and how to keep the sleeve and dressings clean when you must go out. A cough from smog also pulls on the chest and the arms, so ask what to do if you have a cough in the first fortnight.",
      ],
    },
    {
      heading: "Bangles, rings and swollen hands",
      paragraphs: [
        "Many Delhi women wear bangles, and many Punjabi brides wear a chooda for months. Swelling after an arm lift can make a bangle or a ring impossible to remove, and a tight one can cut the circulation. Ask the surgeon which jewellery to take off before the day and when you can wear it again. Men with a watch or a kada should ask the same question.",
        "Remove rings from both hands the day before. A cutter in a hospital is slow and frightening, and a ring that stays on a swollen finger is a risk to the hand. {pending}",
      ],
    },
    {
      heading: "Choosing among many surgeons",
      paragraphs: [
        "A second opinion costs little in a city this size, and the surgeons you meet may propose different scars for the same arm. That is normal. Compare the line each one draws, the amount of skin each removes and what each says about the nerve along the inner arm.",
        "Carry your weight record and any bariatric notes to every visit, so each surgeon begins with the same facts. Compare the written plans before the totals.",
      ],
    },
  ],
};

const alGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Arm Lift in Gurgaon: Cost, Scar, Recovery",
  h1: "Arm lift in Gurgaon",
  metaDescription: "Arm lift in Gurgaon: sample cost lines, scar placement, working from a high-rise with a healing arm, corporate insurance questions and the road to Delhi.",
  intro: "The sample total for an arm lift in Gurgaon depends on the scar length, one arm or two and the facility. No partner facility is confirmed in Gurgaon yet, so no price is shown. Gurgaon patients tend to work long desk hours, live in societies with lifts and domestic help, and ask first about returning to the gym.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Gurgaon has large hospitals and a crowd of smaller units, and many are built around quick appointments. An arm lift needs a surgeon who has time to mark the arm standing up. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Gurgaon, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Late or Saturday reviews", why: "Sleeve and wound checks come in the first fortnight", ask: "Can the first two reviews be after office hours or on a Saturday?" },
      { check: "Both arms priced in the quote", why: "Quotes in corporate towns often split the arms", ask: "Does this price cover both arms and the liposuction, if planned?" },
      { check: "A leave note that does not name the surgery", why: "Employers ask for notes", ask: "What will the leave certificate say, and can it leave out the procedure?" },
    ],
  },
  travel: {
    intro: "Most people who have an arm lift in Gurgaon live in the city or nearby sectors, and many expect to drive. Some come from Delhi, Faridabad or Rewari. The question is who drives home with two sore arms.",
    airport: "Indira Gandhi International Airport is close to Gurgaon (to be verified). Ask about help with luggage, since lifting a bag strains the scar line.",
    station: "Gurgaon railway station, and Delhi stations for long-distance trains (to be verified). Ask for a porter, since two sore arms cannot carry a bag.",
    stayDays: "To be confirmed by the partner. A same-day discharge or one night is common for an arm lift {pending}",
    metro: "Gurgaon has a metro link and a rapid metro loop, and both fill at peak hours. A cab or a driver is simpler for the first two weeks, since a sore arm cannot hold a strap.",
    roadTimes: [
      { from: "Delhi", time: "45 to 120 min", tip: "The expressway can double the trip at peak hours, so ask for a mid-day review slot" },
      { from: "Faridabad", time: "60 to 120 min", tip: "From Faridabad, plan the first review for a day you have already taken off work" },
      { from: "Rewari", time: "60 to 100 min", tip: "From Rewari, take a written wound and sleeve plan so a local doctor can help" },
      { from: "Noida", time: "75 to 150 min", tip: "From Noida, a night in Gurgaon before the review may beat a long drive" },
    ],
    privacyNote: "Societies in Gurgaon have guards and visitor logs. Decide who is told what, and keep the procedure name off messages and invoices that go to an employer.",
    mapCaption: "Roads into Gurgaon from Delhi, Faridabad, Rewari and Noida, no building shown, drawn for an arm lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Gurgaon hospital or day-care unit that will do arm lifts, and its review hours", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: expressway toll and peak-hour travel time between Delhi and Gurgaon, with source and date", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether a Gurgaon corporate group policy pays for any part of arm lift work", source: "", asOf: "" },
  ],
  usefulness: "For office workers and families in Gurgaon who want to know how an arm lift fits long desk hours, a car commute, domestic help at home, a gym routine and a corporate leave policy, with notes on keyboards, driving and when to start lifting.",
  localCopy: [
    "In Gurgaon the first question is when you can sit at a keyboard, and the second is when you can drive.",
    "The gym matters here, so the plan for weights and pull-ups needs a date from the surgeon.",
    "Group insurance and leave rules are asked about early, and the answers need to be in writing.",
  ],
  localNotes: [
    { heading: "Keyboard, mouse and a sling-free arm", text: "Many Gurgaon jobs mean eight hours at a laptop. After an arm lift, hands can type early while the upper arm rests on a pillow or a desk. Ask the surgeon how long you can sit, how to position the arm and whether the sleeve can sit under a shirt in a cold office. {pending}" },
    { heading: "Driving yourself", text: "Gurgaon is a driving city, and many people expect to be back at the wheel in days. Steering pulls on the inner arm and the scar. Ask when driving is allowed, and who will take you for the first reviews. An automatic car is easier than a manual one, but the date is the surgeon's call." },
    { heading: "Societies, lifts and domestic help", text: "A high-rise with a lift is kinder than a walk-up in the first fortnight. If you have a cook or a maid, ask them to take over lifting pots, buckets and children. Decide who handles the door and the delivery boxes, because carrying a parcel is a lift." },
    { heading: "Back to the gym", text: "Many Gurgaon patients lost weight at the gym or with a trainer and want to return to weights. Ask for dates for light cardio, leg work, and then upper body, and ask which moves to avoid for longer, such as pull-ups and heavy overhead presses." },
  ],
  sections: [
    {
      heading: "A corporate calendar and a healing arm",
      paragraphs: [
        "Gurgaon offices run to targets and quarter ends. An arm lift needs a clear week, then a lighter fortnight. Ask the surgeon what you can do at a laptop in the second week, and ask your employer what leave counts as medical and what a surgeon's note must say. Plan the operation between busy periods, not in them.",
        "Meetings that need you to present or stand at a whiteboard strain the arm, and a sleeve under a sleeveless dress is hard to hide. Many people keep a loose jacket at the desk for the first weeks.",
      ],
    },
    {
      heading: "Insurance and leave in a town of group policies",
      paragraphs: [
        "A good share of Gurgaon works under group health cover through an employer. Cosmetic arm lifts are usually outside it, and a skin problem under hanging arm skin after major weight loss may be judged differently. Put the question to the insurer in writing, and ask for the answer in writing before you pay. We cannot say what your policy covers. {pending}",
        "Ask the facility for the records an insurer might want, such as the examination notes, photographs of the rash or infection, if any, and the surgeon's plan.",
      ],
    },
    {
      heading: "After weight loss with a trainer or a clinic",
      paragraphs: [
        "Gurgaon has many gyms, weight clinics and bariatric programmes, so a large share of arm lift questions here come from people who lost weight on a programme. Bring the programme's records, your smallest and largest weights and the dates. Ask the surgeon whether your protein and iron levels need work before surgery, and whether skin removal on the abdomen or thighs should come first. See the [tummy tuck](/tummy-tuck) and [thigh lift](/thigh-lift) pages for staging.",
      ],
    },
    {
      heading: "Laptop bags, seat belts and straps",
      paragraphs: [
        "A sore inner arm and the strap of a laptop bag do not mix. A bag on the shoulder presses on the scar line and swells the arm, and a seat belt crosses the upper arm too. Ask the surgeon how long to avoid a shoulder bag, whether a rolling bag helps and how to wear a seat belt over the sleeve. {pending}",
        "Gym bags and handbags count too. Ask a colleague to carry yours through the first weeks.",
      ],
    },
    {
      heading: "Choosing between Gurgaon and Delhi surgeons",
      paragraphs: [
        "Delhi is close, and many Gurgaon patients see surgeons on both sides. Compare the scar each one draws, whether both arms are in the price and whether liposuction is separate. A lower total can reflect one arm only or sleeves sold apart.",
        "Count the road time to each surgeon too. Sleeve checks come early, and a surgeon an hour and a half away is hard to reach on the day.",
      ],
    },
  ],
};

const alLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Arm Lift in Lucknow: Cost, Scar, Recovery",
  h1: "Arm lift in Lucknow",
  metaDescription: "Arm lift in Lucknow: sample cost lines, scar and sleeve questions, chikankari and wedding sleeves, winter fog, and stays for patients from Barabanki, Sitapur and Hardoi.",
  intro: "The sample total for an arm lift in Lucknow depends on the scar length, one arm or two and the facility. No partner facility is confirmed in Lucknow yet, so no price is shown. Lucknow draws patients from district towns, and many ask how to dress the arms for weddings and festivals once the scar is healing.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Lucknow has hospitals of many sizes, and some units serve patients from several districts at once. For an arm lift, ask about the surgeon, the bed if a night is needed and the rules for family at the bedside. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Lucknow, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "How many relatives may stay", why: "Families from district towns tend to come together", ask: "How many attendants may stay with me, and what are the ward hours?" },
      { check: "A fixed review day for district patients", why: "The first sleeve check falls within a week", ask: "Can I be seen on a set day, and who takes a call at night?" },
      { check: "Which arms and which extras are in the quote", why: "Quotes may name one arm or both", ask: "Which arms, which scar and which extras does this quote cover?" },
    ],
  },
  travel: {
    intro: "Lucknow patients come from Barabanki, Sitapur, Hardoi, Raebareli and Unnao, with some from Kanpur. For an arm lift the practical puzzle is a bed near the facility for the sleeve check week, and a ride that does not squeeze the arms.",
    airport: "Chaudhary Charan Singh International Airport, Amausi (to be verified). Ask about help with luggage, since lifting a bag strains the scar line.",
    station: "Lucknow Charbagh, and Lucknow Junction (to be verified). Ask for a porter, since two sore arms cannot carry a bag.",
    stayDays: "To be confirmed by the partner. A same-day discharge or one night is common for an arm lift {pending}",
    metro: "Lucknow's metro runs north to south and its stations mean stairs. A crowded coach and a sore arm are a poor match, so a cab or a family car is the usual choice early on.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "From Barabanki, a same-day trip to the first check is workable for many" },
      { from: "Sitapur", time: "90 to 150 min", tip: "From Sitapur, a short stay in Lucknow for the first week saves two long rides" },
      { from: "Hardoi", time: "90 to 150 min", tip: "From Hardoi, carry a written plan that a doctor at home can follow" },
      { from: "Kanpur", time: "90 to 150 min", tip: "From Kanpur, compare options on both sides before you commit to review trips" },
    ],
    privacyNote: "A relative's home or a guest house in the city lets you recover without explaining long sleeves back home. Ask the facility to keep the procedure name out of messages.",
    mapCaption: "Roads into Lucknow from Barabanki, Sitapur, Hardoi and Kanpur, no building shown, drawn for an arm lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Lucknow unit does arm lifts and discharges the same day", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Lucknow winter cold by month, from IMD records, for sleeve and hand-warmth advice", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses near the partner unit that suit district families, with rates", source: "", asOf: "" },
  ],
  usefulness: "For patients from Lucknow and the districts around it who want to know how an arm lift fits long sleeves, wedding and festival dates, a joint household and a trip back from a district town, with notes on where to stay and who helps at home.",
  localCopy: [
    "A Lucknow plan starts with the district road, because the first review falls in a week when the arm is wrapped and sore.",
    "Wedding and festival dates decide the month more often than the weather does.",
    "A district doctor needs a written summary of the plan to check the sleeve and wound.",
  ],
  localNotes: [
    { heading: "District towns and the first review", text: "Barabanki, Sitapur and Hardoi send many patients to Lucknow. A short stay near the facility for the first review week saves a long ride with a wrapped arm. Ask what a stay costs and what it includes. {tbc}" },
    { heading: "Long sleeves and what you wear", text: "Many Lucknow wardrobes are built on full-sleeved kurtas, dupattas and chikankari work. That helps in the first weeks, when a sleeve and dressings need cover. Loose, wide sleeves slide over a compression sleeve more easily than tight cuffs, so buy loose ones before the date. {pending}" },
    { heading: "Winter fog and a cold arm", text: "Lucknow has winter fog and cold mornings. A cold, pale hand is a reason to call the surgeon, so ask how to tell cold from a sleeve that is too tight. We make no claim about what air changes in healing." },
    { heading: "Language in the clinic", text: "Hindi and Urdu-influenced Hindi are common in Lucknow, and English is used in hospital paperwork. Ask for the written plan in the language you read most easily, and check that the quoted scar matches the one the surgeon drew." },
  ],
  sections: [
    {
      heading: "Weddings, festivals and the date of the scar",
      paragraphs: [
        "Weddings and festivals fill the Lucknow calendar, and many people want the arms ready for them. The scar is raised and pink for months, and swelling in the arm lasts longer than most people expect. A date a few weeks before a function is risky. Many surgeons suggest keeping several months in hand, and the right gap is the surgeon's call. {pending}",
        "Plan with the household: who cooks during the festival, who lifts the pots and who handles guests. Ask which religious fasts you can keep in the first fortnight, since fasting after anaesthesia matters.",
      ],
    },
    {
      heading: "Chikankari, gota and a sleeve that must be altered",
      paragraphs: [
        "Lucknow wardrobes are full of fine chikankari, zardozi and gota work. Many kurtas have a fitted sleeve, and an arm that is swollen for weeks may not fit one. Ask a tailor to leave seams that can be let out, and wait to alter sleeves until the surgeon says the swelling has settled. {pending}",
        "After healing, a sleeveless blouse or a short sleeve shows the scar line. Ask the surgeon to show how the line will sit with the sleeve cuts you wear most, so the tailor can adjust.",
      ],
    },
    {
      heading: "Fasting, food and healing",
      paragraphs: [
        "Many Lucknow families keep fasts through the year, and a few days of fasting after anaesthesia strain a healing wound. Ask the surgeon which fasts you can keep in the first fortnight and which wait. Protein and iron help wounds close, so ask what to eat when meals are limited.",
        "If you are vegetarian, ask which dal, paneer, curd and pulse dishes give protein, and whether a supplement is advised.",
      ],
    },
    {
      heading: "Who lifts and who cooks",
      paragraphs: [
        "Several adults often share a Lucknow kitchen, which helps. List the arm tasks you do daily: kneading, stirring, lifting a child, hanging washing. Give each a name of who covers it for six weeks. A written list stops arguments later.",
        "Ask the surgeon which tasks are fine with a wrapped arm in week two.",
      ],
    },
    {
      heading: "Cold hands and a tight sleeve",
      paragraphs: [
        "On a foggy morning a cool hand is normal. A pale or blue hand is not. Check your fingers morning and night, and know the number to call if they change colour.",
      ],
    },
  ],
};

const alKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Arm Lift in Kanpur: Cost, Scar, Recovery",
  h1: "Arm lift in Kanpur",
  metaDescription: "Arm lift in Kanpur: sample cost lines, scar and sleeve questions, heat and dust, stairs and household chores after surgery, and travel from Unnao and nearby towns.",
  intro: "The sample total for an arm lift in Kanpur depends on the scar length, one arm or two and the facility. No partner facility is confirmed in Kanpur yet, so no price is shown. People in Kanpur plan around hot summers, a dusty city and the daily lifting of water, pots and children at home.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Kanpur has hospitals and nursing homes of different sizes, and not all keep a day-care theatre. For an arm lift, ask who operates, whether a bed is free if a night is needed and who answers a call about the sleeve. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Kanpur, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "The same surgeon from marking to review", why: "The person who draws the scar should cut it", ask: "Will the surgeon I met operate, and will they check my sleeve at the review?" },
      { check: "A bed if the ride is long", why: "People from outside the city face a bumpy road home", ask: "Can I stay one night if the ride is long, and what does it cost?" },
      { check: "A number to call between visits", why: "A swollen hand needs an answer the same day", ask: "Whom do I call, and who covers at night?" },
    ],
  },
  travel: {
    intro: "Most Kanpur patients live within an hour or two of the city. Upstairs bedrooms, narrow staircases and chores done by hand make the first fortnight after an arm lift a practical puzzle, and the sleeve check has to fit it.",
    airport: "Kanpur Airport at Chakeri has limited services (to be verified). Many travellers use Lucknow airport. Ask about help with luggage, since lifting a bag strains the scar line.",
    station: "Kanpur Central. Ask for a porter, since two sore arms cannot carry a bag.",
    stayDays: "To be confirmed by the partner. A same-day discharge or one night is common for an arm lift {pending}",
    metro: "Only part of Kanpur is on the metro, and a shared auto jolts a sore arm, so plan a cab or a family car.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Set the sleeve check for mid-morning, away from the bridge queues at Unnao" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "From Kanpur Dehat, ask whether a sleeve check can be done by a doctor nearer home" },
      { from: "Fatehpur", time: "90 to 150 min", tip: "From Fatehpur, a night in Kanpur after discharge may be easier than a long ride" },
      { from: "Lucknow", time: "90 to 150 min", tip: "From Lucknow, compare surgeons on both sides before you commit" },
    ],
    privacyNote: "You do not need to explain a few weeks of long sleeves to neighbours. Ask the facility to keep the procedure name out of calls and messages.",
    mapCaption: "Roads into Kanpur from Unnao, Kanpur Dehat, Fatehpur and Lucknow, no building shown, drawn for an arm lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Kanpur facility does arm lifts and discharges the same day", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: April to June heat in Kanpur, from IMD records, as it bears on sleeve rash and sweat", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: current Kanpur to Lucknow drive time, as it bears on a sleeve check that needs a second opinion", source: "", asOf: "" },
  ],
  usefulness: "For women and men in Kanpur and nearby towns who want to know how an arm lift fits a joint family, daily lifting of water and pots, a hot summer in a sleeve and a long drive for reviews, with notes on who helps and when to travel.",
  localCopy: [
    "In Kanpur the daily chores decide the plan, because water, pots and children are all lifts.",
    "A compression sleeve in a Kanpur May is a real problem, so ask about skin care and timing.",
    "Reviews need a Kanpur doctor you can reach on the day.",
  ],
  localNotes: [
    { heading: "Water, pots and children", text: "Much of daily life in Kanpur homes involves lifting: buckets of water, heavy steel pots, a gas cylinder, a toddler. All of these strain a healing arm. Decide who does each for the first six weeks or as long as the surgeon says, and ask for a date for each task. {pending}" },
    { heading: "The sleeve in the hot months", text: "Kanpur reaches high temperatures from April to June. A compression sleeve traps heat and sweat, and rash is common. Ask what to wear under it, how many pairs to buy and whether a cooler room is available at home. {pending}" },
    { heading: "Unnao and Kanpur Dehat", text: "If you live outside the city, ask for reviews to be set on days you can travel. A written plan for the sleeve and the wound helps a local doctor check you if you cannot return." },
    { heading: "A Lucknow second opinion", text: "Lucknow is the nearest other city we cover. People compare surgeons in both. Ask for the same written plan from each, with the scar and the arms covered, before you compare totals." },
  ],
  sections: [
    {
      heading: "Washing, cooking and carrying in a Kanpur home",
      paragraphs: [
        "Many chores in a Kanpur household use the arms: kneading dough, scrubbing, pumping or carrying water, hanging washing on a high line. Each pulls on the scar line. Ask the surgeon for a date for each task, and arrange who does it until then. A housemaid for six weeks may cost less than a wound that opens. {pending}",
        "Ask which tasks you may do with one hand in the first fortnight. Kneading and stirring a heavy pot are not among them.",
      ],
    },
    {
      heading: "Who to talk to before the operation",
      paragraphs: [
        "Many Kanpur patients reach a plastic surgeon through a family doctor or a clinic that ran a weight programme. Bring your weight record and any blood tests to the first visit. Hindi and Hinglish are common in consultations, and a written plan in the language you read most easily avoids misunderstanding.",
        "If anyone promises how the arm will look before an examination, ask for the plan in writing and take a second opinion.",
      ],
    },
    {
      heading: "A sleeve through a Kanpur summer",
      paragraphs: [
        "Summer here is long, dry and dusty. A close sleeve soaks up sweat within hours, and the skin under it can itch or rash. Ask which thin cotton layer to wear beneath it, whether a second pair lets you rotate and how to dry the first. A surgeon sets the date on medical grounds, and asking what the season changes is reasonable.",
      ],
    },
    {
      heading: "Stairs and who walks beside you",
      paragraphs: [
        "Many homes put the bedroom upstairs. A handrail is awkward with a wrapped arm, so ask a relative to walk on your free side. Ask whether the ground floor can be your room for two weeks.",
      ],
    },
    {
      heading: "Sleeveless clothes, tailors and the date of the scar",
      paragraphs: [
        "Kanpur tailors can alter a blouse or kurta sleeve in a day, but swelling changes the fit for weeks. Wait for the surgeon to say the arm has settled before ordering new sleeves, and leave seams that can be let out. A scar along the inner arm shows when you raise the arm, so ask the surgeon to show where it sits against the sleeve lengths you wear. {pending}",
        "If a wedding is near, add months to the plan. Many surgeons suggest a long gap, since the scar stays pink and firm for a good while.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 4 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "al-what", 1, "Will an arm lift make my arm thinner?", "It removes loose skin and sometimes fat, so the arm looks tighter and may look slimmer. It does not build muscle, and it does not change body weight. See [liposuction](/liposuction) for fat alone."),
  faqRow(T, null, "al-scar", 2, "Where is the scar, and will people see it?", "The scar runs along the inner arm and can reach the chest in a larger plan. It shows when the arm is raised and in sleeveless clothes. It fades with time, and how much varies."),
  faqRow(T, null, "al-weight", 3, "How long should my weight be steady first?", "A surgeon decides. Many ask for a period of steady weight, because further loss leaves new loose skin and gain stretches the repair. {pending}"),
  faqRow(T, null, "al-lipo", 4, "Can liposuction alone fix my arms?", "If the arm is mostly fat with good skin, it may be enough. If skin hangs, fat removal alone can leave it looser. A surgeon checks the skin by pinching it before advising."),
  faqRow(T, null, "al-sleeve", 5, "How long do I wear the compression sleeve?", "Often day and night at first and then by day for some weeks. The surgeon sets the plan, and heat and rash are common questions. {pending}"),
  faqRow(T, null, "al-nerve", 6, "Can an arm lift cause numbness?", "Numb or tingling patches on the inner arm are common for a while. A nerve can be injured in rare cases. Ask the surgeon how the nerve is protected and how long numbness can last."),
  faqRow(T, null, "al-both", 7, "Are both arms done together?", "Often yes, but some plans do one arm at a time. Ask what is in the quote and why."),
  faqRow(T, null, "al-hi-kharcha", 8, "Arm lift ka kharcha kis par depend karta hai?", "Scar kitna lamba hai, ek haath ya dono, liposuction judi hai ya nahi, anaesthesia aur hospital mein kitni raat rukna hai, in sab par. Quote mein har line likhwa lein. Dekhein [cost page](/cost/arm-lift)."),
  faqRow(T, null, "al-hi-rest", 9, "Arm lift ke baad kitne din rest karna padta hai?", "Aam taur par office ka kaam 1 se 2 hafte baad shuru hota hai, lekin yeh surgeon tay karta hai. Bhaari saaman uthana aur gym kai hafte baad hi hota hai. {pending}"),
  faqRow(T, null, "al-hi-nishan", 10, "Arm lift ka nishan kaisa dikhega?", "Nishan haath ke andar ki taraf rehta hai aur dheere dheere halka hota hai, par kitna halka hoga yeh har vyakti mein alag hai. Surgeon operation se pehle nishan ki line haath par bana kar dikhate hain."),

  // ---- Delhi
  faqRow(T, "delhi", "al-del-metro", 20, "Can I take the metro after an arm lift?", "Ask your surgeon. A cab or a family car is easier for the first visits, because crowds can bump a sore arm."),
  faqRow(T, "delhi", "al-del-summer", 21, "Is a compression sleeve manageable in a Delhi summer?", "It is hot, and rash is common. Ask what to wear under it, how to wash it and whether the date can avoid the hottest weeks."),
  faqRow(T, "delhi", "al-del-wedding", 22, "How far ahead of a wedding should I plan?", "Several months is often advised, because the scar is pink and swelling lingers. The surgeon advises for you. {pending}"),
  faqRow(T, "delhi", "al-del-ncr", 23, "I live in Noida. How do I manage reviews?", "Ask for reviews outside peak hours and for a written sleeve and wound plan that a doctor near home can follow."),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "al-ggn-keyboard", 20, "When can I type at work?", "Hands can often type early with the upper arm supported. Ask how long you can sit and how to position the arm. {pending}"),
  faqRow(T, "gurgaon", "al-ggn-drive", 21, "When can I drive in Gurgaon?", "Steering pulls on the inner arm and the scar. The surgeon sets the date, and someone else should drive you to the first reviews."),
  faqRow(T, "gurgaon", "al-ggn-gym", 22, "When can I return to weights?", "Usually after about six weeks for light work, with heavier upper body work later. The surgeon sets dates for each. {pending}"),
  faqRow(T, "gurgaon", "al-ggn-insurance", 23, "Will my corporate policy cover it?", "Usually not for appearance. A skin problem after large weight loss may be treated differently. Ask the insurer in writing before you book."),

  // ---- Lucknow
  faqRow(T, "lucknow", "al-lko-district", 20, "I live in Sitapur or Hardoi. Do I need to stay near the facility?", "Many people stay near it until the first review. If you go home, ask for a written plan and a local doctor who can check the wound and call the surgeon."),
  faqRow(T, "lucknow", "al-lko-sleeves", 21, "Can I wear my usual kurtas over the sleeve?", "Loose, wide sleeves slide over a compression sleeve better than tight cuffs. Buy them before the date and ask the surgeon what is fine."),
  faqRow(T, "lucknow", "al-lko-fog", 22, "My hand feels cold in a Lucknow winter. Is that normal?", "A cool hand in the cold can be normal, but a pale or blue hand can mean the sleeve is too tight. Call the surgeon if you are unsure."),
  faqRow(T, "lucknow", "al-lko-festival", 23, "Can I fast during a festival after the operation?", "Ask the surgeon. Fasting after anaesthesia and with healing wounds needs a plan, and dates matter."),

  // ---- Kanpur
  faqRow(T, "kanpur", "al-knp-chores", 20, "When can I lift water buckets and pots again?", "Lifting is limited for about six weeks, and the surgeon sets the date. Plan who does it in the meantime. {pending}"),
  faqRow(T, "kanpur", "al-knp-hot", 21, "Is a sleeve manageable in a Kanpur May?", "It is hot, and rash is common. Ask the surgeon what to wear under it and whether a cooler room helps."),
  faqRow(T, "kanpur", "al-knp-unnao", 22, "I live in Unnao. How do I manage reviews?", "Ask the facility to set visits on days you can travel, and for a written plan a local doctor can follow."),
  faqRow(T, "kanpur", "al-knp-lko", 23, "Should I compare Kanpur with Lucknow?", "Many people do. Compare the same scar, the same arms and the same follow-up, with line items in writing."),
];

export const armLift: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Arm Lift: Scar, Recovery by Week, Risks",
      description: "How an arm lift works, scar placement, who should wait, a week-by-week recovery calendar, risks and what sets the price. Results vary.",
      cityTitle: "Arm Lift in {city}: Cost, Scar, Recovery",
    },
    content: armLiftContent,
    display: armLiftDisplay,
    deskWork: "About 1 to 2 weeks, to be confirmed by the reviewer",
    costPage: armCostPage,
    costFactors: armCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: armCosts,
  faqs,
  cityPages: [alDelhi, alGurgaon, alLucknow, alKanpur],
};
