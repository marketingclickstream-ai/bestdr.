import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// body-lift: hub, national cost page, cost lines, FAQs and four city pages (Delhi, Gurgaon, Lucknow, Kanpur).
// Rules applied: no outcome promise, no counts, no named facility or doctor, no figure for price.
// Promoted from the cost-only file in release 5. Sample data / To be confirmed on every price line.

const BODY = "body-lift";

const bodyCosts: CostLine[] = [
  line(BODY, 1, "Consultation and examination", "The surgeon and the facility"),
  line(BODY, 2, "Lower body lift (stage one), usual total", "Skin removed, operating time and nights in hospital"),
  line(BODY, 3, "Upper body or breast stage, usual total", "Which areas the plan includes"),
  line(BODY, 4, "Thigh and arm stages", "See the thigh lift and arm lift cost pages"),
  line(BODY, 5, "Pre-operative tests and nutrition checks", "Tests the surgeon asks for"),
  line(BODY, 6, "Compression garments and dressings", "How many garments and what is included"),
  line(BODY, 7, "Follow-up visits and medicines", "Ask in writing before you book"),
];

const bodyCostPage: NationalCostPage = {
  seoTitle: "Body Lift Cost in India: Stages and Total Bill",
  metaDescription: "How body lift cost is built after weight loss: lower body lift, staging, tests, nights in hospital and garments. Ranges follow once dated quotes exist, stage by stage.",
  h1: "Body lift cost in India",
  answer: "A body lift removes loose skin and fat that hang after large weight loss, usually in more than one stage, so you pay for each stage, each hospital stay and each recovery. No price appears yet. Each stage will get its own dated range when quotes exist.",
  unit: "total",
  rangeHeading: "Sample totals by stage",
  rangeCaption: "Each line is one stage or one plan. Stage totals add up only as your surgeon plans them.",
  planner: {
    heading: "Ask for the whole plan, then price each stage",
    formula: "Total = stage one + stage two + stage three + tests + garments + follow-up, with a recovery between stages",
    steps: [
      "Ask which areas the surgeon plans, in what order and how many weeks apart.",
      "Ask for a bill for each stage with its own surgeon fee, anaesthesia and nights in hospital.",
      "Ask which tests the surgeon wants before stage one, such as haemoglobin and protein levels.",
      "Ask which stage is most worth doing first for your skin and your daily life.",
      "Ask what happens to the plan if your weight changes between stages.",
    ],
  },
  extraSections: [
    {
      id: "stages",
      heading: "A staged plan, and what each stage costs you",
      tocLabel: "Stages",
      lead: "Few people have everything done in one operation. A surgeon decides the order. The table shows common stage plans and the time and money each one needs. {pending}",
      table: {
        caption: "General stage plans. A surgeon decides for you.",
        head: ["Stage", "Areas", "Why it may come first or later", "What to ask"],
        rows: [
          ["Lower body lift", "Abdomen, flanks, lower back and buttocks, in a cut right round the body", "The largest area of loose skin, and often the one that bothers most", "How many nights in hospital, and how is the cut placed on my body?"],
          ["Tummy tuck alone", "Abdomen only, with muscle tightening", "When loose skin is mostly in front", "Is a body lift needed, or does a tummy tuck cover it? See [tummy tuck](/tummy-tuck)"],
          ["Thigh stage", "Inner and outer thigh", "After the lower body lift has healed", "See the [thigh lift cost page](/cost/thigh-lift)"],
          ["Arm stage", "Upper arms", "Often last, as a shorter operation", "See the [arm lift cost page](/cost/arm-lift)"],
          ["Breast and chest stage", "Breast lift, or chest skin", "After the lower stages when the body is healed", "Is this part of the plan or a separate operation?"],
        ],
      },
    },
    {
      id: "before-surgery",
      heading: "What the surgeon wants to see before stage one",
      tocLabel: "Before stage one",
      paragraphs: [
        "Many surgeons want weight to be steady for a period before surgery, and want nutrition in order, because wounds heal slowly in someone who is deficient. Blood tests such as haemoglobin, protein levels and vitamin B12 are common, and anaemia and low B12 are common in India, especially in vegetarians. Ask the surgeon which tests to expect and who pays. {pending}",
        "Weight loss by any route, including weight-loss surgery or prescription medicines, matters. Tell the surgeon how you lost weight and what you take.",
      ],
    },
    {
      id: "time-and-leave",
      heading: "Weeks of leave over several stages",
      tocLabel: "Leave and time",
      paragraphs: [
        "A body lift is a long operation with a longer stay than a tummy tuck, and recovery is slow. Many people need several weeks off for each large stage. Over a two or three stage plan that adds up to months of leave and a good deal of help at home. Ask the surgeon how many weeks to plan for each stage, and what the bill is for each. {pending}",
      ],
    },
  ],
  factors: [
    { factor: "Number of stages", why: "Each stage is a separate operation with its own surgeon fee, anaesthesia and facility bill." },
    { factor: "Areas in each stage", why: "A lower body lift is far larger than an arm lift, and the time in theatre differs." },
    { factor: "Nights in hospital", why: "A body lift usually needs more nights than smaller operations, and room type sets the daily rate." },
    { factor: "Pre-operative tests", why: "Blood tests and nutrition checks add to the first stage." },
    { factor: "Blood and drains", why: "Large operations may need blood products or drains, which are separate lines." },
    { factor: "Anaesthesia", why: "A long general anaesthetic is priced by time." },
    { factor: "Garments and follow-up", why: "Garments and review visits may be separate lines for every stage." },
    { factor: "Facility and city", why: "Large operations tie up theatre time and beds, so local rates matter more here." },
  ],
  notIncluded: [
    "Later stages, such as thigh, arm or breast work",
    "Tests before each stage",
    "Blood products, if needed",
    "Extra nights in hospital",
    "Compression garments for each stage",
    "Medicines after discharge",
    "GST, if shown separately",
    "Weeks of leave, help at home and travel for every stage",
  ],
  compareQuotes: [
    "Ask each surgeon for the full plan and the number of stages, then compare totals for the same stages.",
    "Ask for a separate bill for each stage.",
    "Ask which surgeon will do each stage, and check each registration.",
    "Ask what you pay if your weight changes between stages.",
    "Keep payment back for the first stage until you have been examined.",
  ],
  insurance: "A body lift for appearance is usually not covered by health policies. Skin infections or rashes under heavy folds may be treated differently, so check your policy wording and ask your insurer in writing what records it needs.",
  payment: "Staged operations may be paid stage by stage or as a plan, depending on the facility. No terms are listed, and GST wording is to be confirmed. {tbc}",
  method: "No body lift price appears yet. Each future line will give its source type, the number of dated quotes and the month collected, per stage. Three dated quotes from separate sources are needed before the pending label comes off. We copy nothing from other websites.",
  faqs: [
    { q: "What decides the cost of a body lift?", a: "The number of stages, the areas in each stage, the nights in hospital, tests and the anaesthesia." },
    { q: "Is a body lift one operation?", a: "Sometimes a lower body lift is one operation. A full plan that covers abdomen, thighs, arms and breasts is usually several stages." },
    { q: "Is a body lift the same as a tummy tuck?", a: "No. A tummy tuck treats the abdomen. A lower body lift extends the cut around the body to treat flanks and buttocks. See [tummy tuck](/tummy-tuck)." },
    { q: "How soon after weight loss?", a: "Many surgeons want steady weight for a period first. Ask the surgeon what they want to see. {pending}" },
    { q: "Does insurance cover it?", a: "Usually not for appearance. Skin problems under folds may be treated differently. The policy wording decides this, and a written reply from the insurer is worth having." },
    { q: "How long is recovery?", a: "Longer than a tummy tuck, and it repeats with each stage. A surgeon sets yours. {pending}" },
  ],
  sources: [NMC_SOURCE],
};

const T = BODY;

// ------------------------------------------------------------------ hub
// TODO-VERIFY: every day and week range, the garment period, the stay in nights, the staging gaps and the blood loss descriptions are
// general statements for the plastic surgeon reviewer to confirm or replace. Marked {pending} where shown.

export const bodyLiftDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What a body lift changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar for a body lift, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/body-lift#risks",
  priceLabel: "Lower body lift, usual total bill",
  priceLinkText: "Stages and add-ons",
  costMode: "options",
  costHeading: "What a body lift costs, by stage",
  costCaption: "Each row is a separate case or stage. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Lower body lift, tummy tuck and the other stages",
    techniquesCaption: "Plain differences between the plans. A surgeon decides what to do first and what can wait.",
    tocTechniques: "Types of body lift",
  },
  tocLabels: { surgery: "What it changes", choices: "Plans and situations" },
};

export const bodyLiftContent: TreatmentContent = {
  dek: "A body lift (lower body lift, belt lipectomy) removes loose skin and fat from the abdomen, flanks, lower back and buttocks through one cut that runs all the way round the body, usually after a very large weight loss. It is a major operation and often one of several stages. The [cost](/cost/body-lift) follows the stage plan, the stay and the blood tests. A plastic surgeon decides who it suits, and weeks off work follow {pending}.",

  shortAnswers: [
    { q: "What does it change?", a: "Loose skin and fat around the waist, flanks, lower back and buttocks. It leaves body weight and deep belly fat alone.", href: "#surgery", linkText: "What it changes" },
    { q: "Who is it for?", a: "People after a very large weight loss, often by bariatric surgery, with skin that hangs all round the lower body.", href: "#post-bariatric", linkText: "After bariatric surgery" },
    { q: "Why stages?", a: "The operation is long and the recovery is heavy, so surgeons often split the work across several operations months apart.", href: "#staging", linkText: "Staging" },
    { q: "How long is recovery?", a: "Several nights in hospital, weeks of limited movement and months for the scar to mature {pending}.", href: "#recovery", linkText: "The weekly calendar" },
  ],

  operation: {
    lead: "A lower body lift is a long operation under general anaesthesia. The surgeon marks a line that runs round the lower body at the waist, turns you during the operation to work on the back and the front, removes a band of skin and fat, lifts the tissue of the buttocks and flanks, and closes the wound in layers. A surgeon decides whether it suits you.",
    body: "The scar runs all the way round, usually at the level of the underwear line, and it stays for life. It fades over many months, and how far it fades varies. A body lift reshapes the lower body after a large weight change. It does not treat weight, and it does not remove deep belly fat. Read how it differs from a [tummy tuck](/tummy-tuck) and how its stages relate to the [thigh lift](/thigh-lift) and [arm lift](/arm-lift).",
    caption: "Loose skin round the waist, flanks, lower back and buttocks, with the belt-line scar a surgeon marks.",
    ask: "Which stages do you advise, in what order, and what is the scar line round my body?",
    how: [
      "Consultation: the surgeon examines the body standing, front, side and back, and reviews your weight history, any bariatric operation and past scars.",
      "Fitness check: blood tests including haemoglobin and protein levels, tests of the heart and lungs as needed, and a full anaesthesia assessment. Diabetes, thyroid and blood thinners are reviewed.",
      "Marking: standing, the surgeon draws the belt-line scar and the skin to be removed. A dietitian's note on nutrition is often asked for.",
      "Anaesthesia: general anaesthesia for a long operation. The anaesthetist explains the plan and the risks.",
      "Operation: you are positioned on one side or on your front, the back and flanks are worked on, then the front. Muscle may be tightened at the front.",
      "Closure and garment: the wound is closed in layers, drains are placed and a compression garment is fitted.",
      "Stay: several nights in hospital are common, so that pain, drains, blood counts and mobility can be managed {pending}.",
    ],
    whoItSuits: [
      { term: "Loose skin all round", text: "Adults with skin that hangs round the waist, back and buttocks after a very large weight loss, whom exercise did not change." },
      { term: "Stable weight", text: "People whose weight has held steady for a period the surgeon finds sensible, often many months. A large change afterwards alters the result." },
      { term: "Good nutrition and blood counts", text: "People whose blood and protein levels are in order, because a long operation and a large wound need the body's reserves." },
      { term: "Health in order and help at home", text: "People who do not smoke, whose diabetes and blood pressure are controlled, and who can arrange weeks of help." },
    ],
  },

  techniques: {
    lead: "A body lift is rarely one operation. Surgeons and clinics split the work in different ways, so ask what is in the stage you are quoted and what is left for later.",
    rows: [
      { name: "Lower body lift", how: "A cut round the whole lower body. Skin and fat of the abdomen, flanks, back and buttocks are removed and the tissue is lifted", often: "Loose skin that goes right round the waist and hips after a very large weight loss", ask: "How many nights, and which parts of the thigh and upper body stay untreated?" },
      { name: "Tummy tuck", how: "A cut hip to hip at the front. Skin is removed, and stretched muscle is tightened", often: "Loose skin that is mainly at the front", ask: "Is a tummy tuck enough for me, or will my back and flanks still hang? See [tummy tuck](/tummy-tuck)" },
      { name: "Thigh lift stage", how: "A cut in the groin or along the inner or outer thigh", often: "After the lower body lift has healed", ask: "How many months before the thigh stage? See [thigh lift](/thigh-lift)" },
      { name: "Arm and upper body stage", how: "A cut along the inner arm, or a lift of the upper back or breasts", often: "Often last, as a shorter operation", ask: "In what order do you plan the stages? See [arm lift](/arm-lift)" },
    ],
    note: "A surgeon may also advise liposuction in a stage. See the [liposuction page](/liposuction).",
  },

  extraSections: [
    {
      id: "post-bariatric",
      heading: "After bariatric surgery or very large weight loss",
      tocLabel: "After bariatric surgery",
      paragraphs: [
        "Most people who ask for a body lift have lost a very large amount of weight, often after a bariatric operation. The skin lost its stretch and stayed. A surgeon usually wants weight to be steady first, often for many months after the loss levels off, and wants blood and nutrition checks in order. Ask what steady means for you, and how long. {pending}",
        "After bariatric surgery the body can run low on protein, iron, vitamin B12 and other nutrients, and low levels slow healing and raise infection risk. A surgeon may ask for blood tests and a dietitian's note, and may delay the operation to correct a deficiency. Bring the bariatric team's records, the date of the operation, the highest and smallest weights and any supplements you take.",
        "Ask whether a skin condition in the folds, such as a rash or a fungal infection, is treated before surgery. A chronic rash can infect the wound.",
      ],
    },
    {
      id: "staging",
      heading: "Staging: what comes first and how many months between",
      tocLabel: "Staging",
      lead: "No single plan fits every body. The table shows common stage plans with the weeks between them. A surgeon decides for you. {pending}",
      table: {
        caption: "General stage plans. A surgeon examines you first.",
        head: ["Stage", "What it treats", "Why it may come first or later", "Ask"],
        rows: [
          ["Lower body lift", "Abdomen, flanks, back and buttocks", "The largest area and the one that most affects daily life", "How many nights, and when can I start the next stage?"],
          ["Thigh lift", "Inner and outer thigh", "After the waist has healed, because the lower body lift lifts the outer thigh a little", "What gap do you advise between stages?"],
          ["Arm lift", "Upper arms", "Often last, as a shorter operation", "Can it be done earlier if my arms bother me most?"],
          ["Breast or upper back lift", "Chest and upper back", "Varies with the surgeon's plan", "Where does it fit in the order?"],
          ["Liposuction touch-up", "Small areas that stay fatty", "After the main lift has settled", "Is it part of the plan or an extra?"],
        ],
      },
    },
    {
      id: "weight-and-health",
      heading: "What the surgeon wants to see before the first stage",
      tocLabel: "Before stage one",
      bullets: [
        "A steady weight for a period the surgeon sets.",
        "A body mass index within the range the surgeon accepts for a long operation.",
        "Blood counts, protein, iron and vitamin levels that are in order.",
        "Well-controlled diabetes, blood pressure and thyroid disease.",
        "No smoking or nicotine for the period the surgeon sets.",
        "A plan for blood: some surgeons arrange a blood match in advance, and some ask about donating their own.",
        "A plan for who looks after you at home, and for whom you look after.",
      ],
      note: { label: "Ask this", text: "What do you need to see in my tests and my weight before you will operate, and how long will that take me?" },
    },
    {
      id: "blood-and-clots",
      heading: "Blood loss, clots and the long operation",
      tocLabel: "Blood and clots",
      paragraphs: [
        "A body lift removes a large area of skin and fat, and it can lose a lot of blood. Some people need a transfusion, and the surgeon should tell you what the plan is and what you agree to beforehand. Ask whether your hospital has blood available, and how a match is arranged. {pending}",
        "A long operation and a period of bed rest raise the risk of clots in the legs and lungs. Surgeons lower the risk with leg pumps, blood thinning injections where suitable, early walking and good hydration. Ask which of these are planned. A painful, swollen calf, chest pain or breathlessness needs urgent care.",
      ],
    },
    {
      id: "anaesthesia",
      heading: "Anaesthesia in general terms",
      tocLabel: "Anaesthesia",
      paragraphs: [
        "A body lift is done under general anaesthesia, which means you are asleep and a machine helps you breathe, usually for several hours. The anaesthetist decides what is fit for your health and sees you before the day. After bariatric surgery, tell the anaesthetist about the operation, because it affects medicines and fasting.",
        "Tell the anaesthetist about every medicine, past reactions, snoring or sleep apnoea, heart or lung problems and your last meal. Ask who monitors you afterwards and whether a high-dependency bed is planned.",
      ],
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Which stages do you advise for me, in what order, and with how many months between them?",
        "Where does the scar run all the way round, and where will it sit under my underwear?",
        "How many nights do I stay, and what happens if I need to stay longer?",
        "What is your plan for blood loss and for lowering the clot risk?",
        "Which tests and nutrition checks do you want first, and who reads them?",
        "How long is the garment worn, and are two garments in the price?",
        "What follow-up visits are in the price, and what does an extra visit cost?",
        "If a wound opens or a second operation is needed, what do I pay?",
      ],
    },
    {
      id: "price-drivers",
      heading: "What moves the price",
      tocLabel: "Price drivers",
      lead: "No price is shown yet. These are the lines that change a quote.",
      bullets: [
        "Which areas and how many stages the plan covers.",
        "The length of the operation and the anaesthesia time.",
        "Nights in hospital and room type.",
        "Blood tests, blood matching and any transfusion.",
        "Garments, drains and review visits.",
        "A higher-care bed after the operation.",
      ],
      note: { label: "Next", text: "Read the [body lift cost page](/cost/body-lift) for the line-by-line quote checker." },
    },
  ],

  recovery: {
    lead: "Recovery looks like this for most people, though your surgeon sets your own plan. The days and weeks below are general figures that the plastic surgeon reviewer will confirm or replace. {pending}",
    body: "Expect several nights in hospital, drains, a garment day and night and a bent-forward walk for the first days. Fatigue and swelling last for weeks. Plan help at home for the first fortnight, and keep to the sitting, lifting and walking rules.",
    highlights: [
      { pre: "about", big: "3 to 4 weeks", text: "Before many people return to desk work" },
      { pre: "about", big: "8 weeks", text: "Before lifting and strenuous exercise are usually allowed" },
      { pre: "months", big: "6 to 12", text: "Swelling settles and the scar matures" },
    ],
    timeline: [
      { when: "Day 0 to 3", notice: "Drowsiness, a tight garment, drains, a catheter and a bent walk", doThis: "Walk short distances with help. Do leg exercises as taught. Take medicines as prescribed." },
      { when: "Day 4 to 7", notice: "Swelling and bruising round the waist and thighs. Tiredness and slow bowels", doThis: "Short walks every few hours. Drink water and eat protein. Keep the garment on. Do not sit for long." },
      { when: "Week 2", notice: "Drains usually out. Tightness and swelling remain. You may stand straighter", doThis: "Light tasks at home. No lifting. Keep the back and buttocks off a hard seat for long periods." },
      { when: "Week 3 to 4", notice: "More energy. Numb patches round the waist. Tight, pulling scar line", doThis: "Return to desk work if the surgeon agrees. Keep the garment. No two-wheeler or driving yet." },
      { when: "Week 6 to 8", notice: "Most people feel close to usual, with a firm scar and some swelling", doThis: "Ask about lifting, driving and exercise. Review visit. Ask when the next stage can be planned." },
      { when: "Month 3 to 4", notice: "Swelling mostly down. The scar is pink and firm", doThis: "Gradual return to exercise. Scar care as advised." },
      { when: "Month 6 to 12", notice: "Swelling settles and the scar fades slowly", doThis: "Final review. Plan the next stage only once the surgeon agrees you have healed." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 8"],
      rows: [
        { label: "Desk work", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }] },
        { label: "Stairs", cells: [{ state: "m", text: "Slowly" }, { state: "m", text: "Slowly" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Sitting on hard seats", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }] },
        { label: "Driving or riding", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
        { label: "Gym or strenuous work", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. A body lift is heavy, and recovery varies with the stage, the blood loss, wound healing and your health. Plan weddings, exams and travel many months ahead, and plan each stage as its own recovery.",
  },

  risks: {
    lead: "Every operation carries risk, and a long one carries more. The ten below come up most often, with a plain description and a question for each. Your surgeon will go through the full list for you.",
    rows: [
      { risk: "Wound opening", means: "Parts of the long wound, most often at the back or the centre, may open and heal slowly, more often in smokers and after bariatric surgery.", ask: "How do you lower this, and how is an open wound treated?" },
      { risk: "Fluid collection (seroma)", means: "Fluid under the skin after drains are out, sometimes needing draining. It is common after large wounds.", ask: "How is it treated, and how long can it last?" },
      { risk: "Bleeding and transfusion", means: "Blood loss can be large, and some people need a transfusion or a return to theatre.", ask: "What is your plan for blood, and what do I agree to?" },
      { risk: "Blood clots", means: "A clot in the leg or lung is rare and serious, and a long operation raises the risk.", ask: "What do you do to lower the clot risk, and when do I move around?" },
      { risk: "Infection", means: "Redness, heat, pus or fever at the wound. A large wound and lower nutrition raise the risk.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "Anaemia and low protein", means: "Low blood or protein levels slow healing and cause tiredness.", ask: "Which levels do you check, and how do I correct them?" },
      { risk: "Scarring", means: "A long scar all round that can be wide, raised or dark in some people.", ask: "What scar care do you advise, and where does the scar sit under my clothes?" },
      { risk: "Numbness and altered feeling", means: "The waist, back and buttocks can feel numb or odd for months.", ask: "How long does it usually last?" },
      { risk: "Asymmetry or uneven contour", means: "The two sides may differ, or the tissue may look uneven. Touch-ups can be needed.", ask: "Which differences are normal, and what is the plan if one persists?" },
      { risk: "Anaesthesia risks", means: "Nausea, breathing and heart events, higher with a long operation and some illnesses.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your surgeon at once for fever, spreading redness or heat, pus, severe pain, a fast-growing swelling on one side, chest pain, breathlessness or a painful swollen leg. If your surgeon is unreachable, go to an emergency department at once.",
    wait: [
      "Your weight is still changing",
      "You smoke or use nicotine and have not stopped as advised",
      "Your diabetes or blood pressure is uncontrolled",
      "Your haemoglobin or protein level is low and not yet corrected",
      "You have a rash or infection in a skin fold that has not healed",
      "You have a history of blood clots and have not discussed it",
      "You expect the operation to treat weight or deep belly fat",
      "You cannot arrange weeks of help at home",
    ],
    tell: [
      "Weight changes, the date of any bariatric surgery and your supplements",
      "All medicines, supplements and blood thinners",
      "Past clots, heart, lung, thyroid or bleeding conditions",
      "Diabetes and blood pressure readings",
      "Smoking, nicotine and alcohol",
      "Past abdominal or back surgery and any hernia",
    ],
  },

  patientQuestions: [
    { q: "Is it for me after bariatric surgery?", href: "#post-bariatric", linkText: "Read: after bariatric surgery" },
    { q: "What comes first?", href: "#staging", linkText: "Read: staging" },
    { q: "What must be in order beforehand?", href: "#weight-and-health", linkText: "Read: before stage one" },
    { q: "What about blood loss?", href: "#blood-and-clots", linkText: "Read: blood and clots" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
    { q: "What do I ask the surgeon?", href: "#questions", linkText: "Read: questions to ask" },
  ],

  quoteProcess: [
    { title: "A coordinator takes your first call", text: "Phone or WhatsApp. Tell them your town and your questions. Nobody should push you to book on this call." },
    { title: "A surgeon examines your body", text: "In person, standing, from the front, the side and the back. Photos give a first view, but the stage plan is decided at the examination." },
    { title: "The plan arrives in writing", text: "It names every stage, the order, the gap between stages and the price of each, and lists the surgeon, the hospital and the nights." },
    { title: "You take your time", text: "Put two plans side by side for the same stage and the same stay. No package is paid before the examination and the tests." },
    { title: "Care after the operation", text: "A call after discharge, visits for drains and dressings, and reviews that continue over months." },
  ],

  quoteChecks: [
    "name every stage, the order and the gap between them?",
    "state the nights in hospital, the room type and any higher-care bed?",
    "list anaesthesia, theatre and surgeon fees separately?",
    "say what is planned for blood loss and who pays for a transfusion?",
    "say whether garments, drains and dressings are included?",
    "explain what follow-up is covered and what happens if a wound opens?",
  ],

  extras: [
    "Later stages, such as thigh lift and arm lift",
    "Blood tests, a blood match and any transfusion",
    "A second garment",
    "Extra nights in hospital or a higher-care bed",
    "Dressings for a wound that heals slowly",
    "Medicines after discharge",
    "GST, if shown separately",
    "An attendant's stay, home nursing and your time off work",
  ],
  insurance:
    "Insurance. A body lift for appearance is usually not covered by health policies. Repeated infections or rashes in hanging skin after large weight loss may be treated differently, so read your policy wording and put the question to your insurer in writing before you book. Cashless approval is never promised here.",
  payment:
    "Payment. Hospitals and lenders set their own payment methods and instalments, and none are listed here. Because a body lift comes in stages, ask for the price of each stage in writing. Keep your money back until you have been examined. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "Medical review is pending. A reviewer name, qualification and date will appear once a registered plastic surgeon signs off.",
    "The day and week ranges, garment period, hospital stay, staging gaps and blood loss descriptions are general and await the reviewer.",
    "No satisfaction or complication figure appears, because none has been verified.",
    "Insurance and payment wording is general and still to be confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all cities): road times, station and airport names, metro and expressway status, stays and follow-up arrangements are
// general and must be checked against the partner facility and a dated public source before any page leaves noindex.

const bdDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Body Lift in Delhi: Cost, Stages, Recovery",
  h1: "Body lift in Delhi",
  metaDescription: "Body lift in Delhi: sample cost lines, staging and weeks near the hospital, bariatric records, travel in from other states and blood and nutrition checks.",
  intro: "The sample total for a body lift in Delhi depends on the stage plan, the nights in hospital, the blood tests and any transfusion. No partner facility is confirmed in Delhi yet, so no price is shown. Delhi draws many patients from other states, so planning where you stay for weeks, and how you return for later stages, shapes the cost.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Delhi has many large hospitals, but a body lift is a long operation with blood loss, so the useful question is what stands behind the theatre: blood, a watchful bed and a team used to bariatric patients. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital with theatre, blood bank and overnight beds in Delhi, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Blood on site and a close-watch bed", why: "A long operation can lose a lot of blood", ask: "Is blood on site, and is a close-watch bed available if I need one?" },
      { check: "Each stage priced", why: "Quotes in a large city split the work differently", ask: "Which stages does this quote cover, and what is left for later and at what price?" },
      { check: "Bariatric notes accepted", why: "A surgeon needs your weight-loss team's records", ask: "Which records do you want, and will you speak to my bariatric team?" },
    ],
  },
  travel: {
    intro: "Delhi receives patients from the NCR and many states. For a body lift the questions are how long to stay in the city, who stays with you, and how you will travel back for the next stage months later.",
    airport: "Indira Gandhi International Airport (to be verified). Many patients arrive by road or rail from other states. Ask for a wheelchair at arrival, since a long walk is hard with drains.",
    station: "New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar (to be verified). Ask for a lower berth, and a wheelchair at the platform, since drains and a bent walk make stairs hard.",
    stayDays: "To be confirmed by the partner. Several nights in hospital are common for a body lift, then a stay nearby {pending}",
    metro: "Delhi's metro has long stairs and packed coaches. With drains, a garment and a bent walk, a cab, ideally with a reclined back seat, is the realistic choice for weeks.",
    roadTimes: [
      { from: "Noida", time: "45 to 120 min", tip: "Ask for review slots at mid-day, so a long sit in a car is avoided" },
      { from: "Ghaziabad", time: "45 to 120 min", tip: "From Ghaziabad, ask for a recliner seat or a back-seat lie-down for the drain visits" },
      { from: "Faridabad", time: "45 to 100 min", tip: "From Faridabad, ask whether drain checks can be bundled into fewer trips" },
      { from: "Gurgaon", time: "45 to 120 min", tip: "From Gurgaon, compare nearby hospitals first and then plan review trips" },
    ],
    privacyNote: "A guest house or a relative's flat in Delhi spares you from explaining weeks of absence at home. Ask the hospital to keep the procedure name out of messages.",
    mapCaption: "Roads into Delhi from the NCR and other states, no building shown, drawn for a body lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Delhi hospital that will do body lifts, and its blood bank and close-watch bed arrangements", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: recovery stays or serviced apartments near the partner hospital, with rates and distance", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi summer and winter conditions by month (IMD and CPCB records, with dates)", source: "", asOf: "" },
  ],
  usefulness: "For people in Delhi and from other states who want to know how a body lift fits weeks away from home, a staged plan across a year, blood and nutrition checks after bariatric surgery and a return trip for each stage.",
  localCopy: [
    "In Delhi the first plan is where you will live for weeks, because a body lift is not a day trip.",
    "A staged plan means more than one stay, so the return trips need a calendar.",
    "The bariatric records and blood tests decide the date, not the other way round.",
  ],
  localNotes: [
    { heading: "Weeks near the hospital", text: "A body lift means several nights in hospital and then one to two weeks nearby for drain checks and wound reviews. Delhi has guest houses, serviced apartments and relatives' homes to use. Ask the hospital how far you may live from it for the first fortnight, and whether a nurse can visit you. {tbc}" },
    { heading: "Patients from other states", text: "Delhi draws patients from Punjab, Uttar Pradesh, Bihar and elsewhere. The first consultation, the tests and the operation may all need separate trips. Ask whether tests can be done near home and sent in, whether a video consultation can replace the first meeting and how many visits the plan needs. {pending}" },
    { heading: "Blood and nutrition checks", text: "A surgeon in Delhi will want recent blood and protein levels, and may ask for a dietitian's note. Many patients from other states do the tests at home. Ask the hospital which labs it accepts and how recent the results must be." },
    { heading: "Summer, monsoon and winter dates", text: "A large wound and a tight garment suffer in the Delhi summer. In winter, smog can make a long stay indoors tiresome. We make no claim about what the weather does to healing. The surgeon decides the date on medical grounds, and the season is a fair question." },
  ],
  sections: [
    {
      heading: "A stay of weeks in a large, busy city",
      paragraphs: [
        "A body lift pulls a person out of daily life for many weeks. In Delhi that means finding a place to sleep near the hospital that has a lift or a ground-floor room, a toilet you can use with drains, a kitchen that serves protein-rich food and someone who stays with you. Hospitals often allow only one attendant on the ward, so decide who that is.",
        "Ask the hospital for names of recovery stays it knows, though it cannot endorse one. Check the stay yourself, and find out how far the nearest emergency department is from where you sleep.",
      ],
    },
    {
      heading: "Planning stages across a year",
      paragraphs: [
        "A body lift often leads to a thigh lift, an arm lift or a tummy tuck later. For a patient from Delhi that is simple. For one from another state, each stage means another trip. Ask the surgeon whether the stages can be grouped, whether the interval can be shorter and what the plan is if you cannot travel back for a review.",
        "Ask for the whole plan in writing, with each stage priced, even if you do only the first. See the [tummy tuck](/tummy-tuck), [thigh lift](/thigh-lift) and [arm lift](/arm-lift) pages for the other stages.",
      ],
    },
    {
      heading: "Records from a bariatric team",
      paragraphs: [
        "Many Delhi patients come from a bariatric programme, in Delhi or in another city. Bring the operation notes, the weight record with dates, blood tests, supplements and any complications. Ask the surgeon to speak with your bariatric doctor, and ask which deficiencies need correcting first.",
        "If you have had no bariatric surgery, bring the weight history and any records of the loss, with the dates.",
      ],
    },
    {
      heading: "Money, stages and a second visit to a big city",
      paragraphs: [
        "A body lift is rarely one bill. For a patient from another state, each stage means another trip, another stay and another leave from work. Ask the hospital to price the later stages in writing, even if you do only the first, and ask whether the price holds for a year.",
        "Ask whether tests can be done near home and sent in, and whether the first meeting can be a video call. {pending}",
      ],
    },
    {
      heading: "Second opinions in a city with many bariatric teams",
      paragraphs: [
        "Delhi has many bariatric surgeons and many plastic surgeons, and they refer to each other. Ask your bariatric doctor for a name, and ask a second plastic surgeon to read the same records. Compare which stage each puts first, and why.",
        "If anyone promises a result before an examination, ask for the plan in writing and take a second opinion.",
      ],
    },
  ],
};

const bdGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Body Lift in Gurgaon: Cost, Stages, Recovery",
  h1: "Body lift in Gurgaon",
  metaDescription: "Body lift in Gurgaon: sample cost lines, weeks of medical leave, home nursing and domestic help in a society flat, the gym afterwards and the road to Delhi.",
  intro: "The sample total for a body lift in Gurgaon depends on the stage plan, the nights in hospital, the blood tests and any transfusion. No partner facility is confirmed in Gurgaon yet, so no price is shown. Gurgaon patients tend to ask about weeks of medical leave, home nursing, and how a body lift fits a corporate calendar and a return to the gym.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Gurgaon has several large hospitals with theatres built for long operations, and a body lift needs that plus blood and a watchful bed. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital with theatre, blood bank and overnight beds in Gurgaon, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "A certificate for weeks of leave", why: "A body lift needs weeks away from work", ask: "What can the certificate say, and can it avoid naming the operation?" },
      { check: "Home nursing arrangements", why: "Drains and dressings continue at home", ask: "Which home nursing do you advise, and who trains the nurse?" },
      { check: "A close-watch bed", why: "A long operation may need a close watch overnight", ask: "Is such a bed planned for me, and is it in the quote?" },
    ],
  },
  travel: {
    intro: "Most people who have a body lift in Gurgaon live in the city or nearby sectors. Some come from Delhi, Faridabad or Rewari, and some from other states. The question is who stays with you, and how to ride home lying back after days in hospital.",
    airport: "Indira Gandhi International Airport is close to Gurgaon (to be verified). Ask for a wheelchair at arrival, since a long walk is hard with drains.",
    station: "Gurgaon railway station, and Delhi stations for long-distance trains (to be verified). Ask for a lower berth, and a wheelchair at the platform, since drains and a bent walk make stairs hard.",
    stayDays: "To be confirmed by the partner. Several nights in hospital are common for a body lift {pending}",
    metro: "Gurgaon's metro link and rapid metro loop fill at peak hours. With drains and a garment, a cab with a reclined back seat is the realistic choice for weeks.",
    roadTimes: [
      { from: "Delhi", time: "45 to 120 min", tip: "Ask for mid-day drain checks, outside the expressway queues" },
      { from: "Faridabad", time: "60 to 120 min", tip: "From Faridabad, take leave for the review days in advance" },
      { from: "Rewari", time: "60 to 100 min", tip: "From Rewari, a written wound plan lets a local doctor help between visits" },
      { from: "Noida", time: "75 to 150 min", tip: "From Noida, plan a night in Gurgaon around the first drain check" },
    ],
    privacyNote: "Societies in Gurgaon have guards and visitor logs, and offices have a grapevine. Decide who is told what, and keep the procedure name off messages and invoices that reach an employer.",
    mapCaption: "Roads into Gurgaon from Delhi, Faridabad, Rewari and Noida, no building shown, drawn for a body lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Gurgaon hospital that will do body lifts, and its blood bank and close-watch bed arrangements", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: home nursing services in Gurgaon, with scope and rates", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether a Gurgaon corporate group policy pays for any part of body lift work", source: "", asOf: "" },
  ],
  usefulness: "For office workers and families in Gurgaon who want to know how a body lift fits several weeks of medical leave, a society flat with a lift and domestic help, home nursing, a return to the gym and a staged plan across a work year.",
  localCopy: [
    "In Gurgaon the leave policy is the first question, because weeks away from work is the real cost.",
    "Home nursing and domestic help are common here, and a plan for each helps.",
    "The gym comes later than most people think, and staged lifts need a calendar.",
  ],
  localNotes: [
    { heading: "Weeks of medical leave", text: "A body lift needs about three to four weeks before desk work, and more for a staged plan. Gurgaon employers have different leave rules, and some count weeks of cosmetic surgery as unpaid. Ask your employer what a medical certificate must say, and plan the stages around the work year. {pending}" },
    { heading: "Home nursing and domestic help", text: "Many Gurgaon households hire a home nurse or a domestic helper. Drains and dressings need training. Ask the surgeon which tasks a nurse may do, which a relative must learn and when the drains come out. Agree the cost with the nurse beforehand, in writing." },
    { heading: "A flat with a lift", text: "A society flat with a lift helps a bent walk in the first fortnight. Ask whether a bed that is easy to get into and out of is available, and whether the toilet is raised. The lift matters on discharge day, and on review days." },
    { heading: "Back to the gym", text: "Many Gurgaon patients lost weight through a trainer or a programme and want to return. A body lift is a large wound across the core, so ask for dates for walking, light cardio and weights, and which moves to avoid for months." },
  ],
  sections: [
    {
      heading: "A corporate calendar across several stages",
      paragraphs: [
        "A body lift can mean a year of stages, each with its own weeks of leave. Gurgaon offices run to targets, so it helps to plan stages around quiet periods and appraisal cycles, and to ask the surgeon how many months between stages are the minimum. Do not schedule a stage just before a major deadline or a transfer.",
        "Ask your employer, in writing, how many weeks of leave are allowed, whether it is paid and how a surgeon's note is handled. A short note that names the operation is not always needed.",
      ],
    },
    {
      heading: "Insurance and group cover",
      paragraphs: [
        "Many Gurgaon patients are on group health policies. A body lift for appearance is usually outside them. Repeated skin infections or rashes in loose skin after major weight loss may be judged differently, and the insurer may ask for records. Put the question to the insurer in writing, and ask for the reply in writing before you pay. We cannot say what your policy covers. {pending}",
      ],
    },
    {
      heading: "After bariatric surgery or a weight programme",
      paragraphs: [
        "Gurgaon has many bariatric and weight clinics, so many body lift questions here come from people who have lost a lot of weight in the last year or two. Bring the records, the dates and the smallest and largest weights. A surgeon usually wants weight to be steady first, and nutrition in order. Ask which blood levels matter and how soon they can be checked.",
        "Many patients also ask about the order of stages. A tummy tuck, thigh lift and arm lift may follow. See those pages for each stage.",
      ],
    },
    {
      heading: "Sitting, car seats and a wound across the back",
      paragraphs: [
        "A belt-line wound crosses the lower back, and a car seat, an office chair and a firm sofa all press on it. In Gurgaon, where many people sit for hours, ask which cushion to use, how long to sit at a time and how to arrange a recliner at home. A cab with a reclined seat helps on reviews. {pending}",
        "Dust and sweat get into a garment, so ask how to keep the wound clean and how often the dressing changes.",
      ],
    },
    {
      heading: "Hospitals in Gurgaon and in Delhi",
      paragraphs: [
        "Both cities have hospitals that do body lifts. Compare the stage plan, the nights, the blood arrangements and the garment lines, and compare the road time to each, since drain checks come early.",
        "A lower total may reflect fewer nights or blood sold apart. Ask each hospital for line items in writing.",
      ],
    },
  ],
};

const bdLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Body Lift in Lucknow: Cost, Stages, Recovery",
  h1: "Body lift in Lucknow",
  metaDescription: "Body lift in Lucknow: sample cost lines, protein in a vegetarian diet, weeks with family, staging across the year and stays for patients from district towns.",
  intro: "The sample total for a body lift in Lucknow depends on the stage plan, the nights in hospital, the blood tests and any transfusion. No partner facility is confirmed in Lucknow yet, so no price is shown. Lucknow patients often ask how to get enough protein on a vegetarian diet before and after surgery, and how family stays and festivals fit a plan of stages.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Lucknow has hospitals of many sizes, and a body lift needs one with a blood bank, a watchful bed and a team for long operations. For families the ward rules and the food matter too. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital with theatre, blood bank and overnight beds in Lucknow, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Ward rules for relatives", why: "Families from district towns often arrive together", ask: "How many attendants may stay with me, and what are the visiting hours?" },
      { check: "A dietitian and home food", why: "Healing needs protein, and ward meals vary", ask: "Is a dietitian available, and may my family bring food that suits my diet?" },
      { check: "Review days for out-of-town patients", why: "Drain and wound checks come in the first fortnight", ask: "Can I be seen on a fixed day, and who handles a call at night?" },
    ],
  },
  travel: {
    intro: "Lucknow draws people from Barabanki, Sitapur, Hardoi, Raebareli and Unnao, and some from Kanpur. After a body lift the question is where a whole family sleeps for a fortnight near the hospital.",
    airport: "Chaudhary Charan Singh International Airport, Amausi (to be verified). Ask for a wheelchair at arrival, since a long walk is hard with drains.",
    station: "Lucknow Charbagh, and Lucknow Junction (to be verified). Ask for a lower berth, and a wheelchair at the platform, since drains and a bent walk make stairs hard.",
    stayDays: "To be confirmed by the partner. Several nights in hospital are common for a body lift {pending}",
    metro: "Lucknow's metro runs north to south with stairs at its stations. With drains and a garment, a cab or a family car, ideally with the back seat reclined, is the usual choice.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "From Barabanki, a same-day review is possible, though a long sit tires the back" },
      { from: "Sitapur", time: "90 to 150 min", tip: "From Sitapur, plan a stay in Lucknow for the whole review fortnight" },
      { from: "Hardoi", time: "90 to 150 min", tip: "From Hardoi, a written plan lets a doctor near home check the wound" },
      { from: "Kanpur", time: "90 to 150 min", tip: "From Kanpur, compare hospitals on both sides before booking stages" },
    ],
    privacyNote: "A relative's home or a guest house in the city means you need not explain weeks away at home. Ask the hospital to keep the procedure name out of messages.",
    mapCaption: "Roads into Lucknow from Barabanki, Sitapur, Hardoi and Kanpur, no building shown, drawn for a body lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Lucknow hospital that will do body lifts, and its blood bank and close-watch bed arrangements", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: dietitian services for post-bariatric patients in Lucknow, with scope", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses near the partner hospital with ground-floor rooms, with rates", source: "", asOf: "" },
  ],
  usefulness: "For patients from Lucknow and the districts around it who want to know how a body lift fits a vegetarian diet, a joint household, festival fasts, stages across the year and weeks of stay near the hospital, with notes on food, who stays and when to plan each stage.",
  localCopy: [
    "A Lucknow plan starts with protein, because healing a big wound on a vegetarian diet needs thought.",
    "A body lift is weeks near the hospital, so a place for the family to stay matters.",
    "Festivals and weddings fill the calendar, and each stage needs its own gap.",
  ],
  localNotes: [
    { heading: "Protein on a vegetarian or egg-free diet", text: "Many Lucknow families eat vegetarian food. Healing a large wound needs protein from dal, paneer, curd, milk, soya and pulses, and some people need a supplement. Ask the surgeon or dietitian for a plan that fits your diet and your religion, and ask which blood levels they will check. {pending}" },
    { heading: "Weeks near the hospital", text: "People from Sitapur, Hardoi or Raebareli often need a place near Lucknow for a fortnight after discharge. A guest house or a relative's home works if someone cooks, helps with the toilet and watches the drains. Ask the hospital what it advises and what a stay costs. {tbc}" },
    { heading: "Festival fasts", text: "Fasting is part of life in many Lucknow households. A body lift needs good intake in the days before and after surgery, and fasting after anaesthesia can be hard on a large wound. Ask the surgeon which fasts you can keep and which you should postpone." },
    { heading: "Language and consent", text: "Hindi and Urdu-influenced Hindi are common in Lucknow, and English is used in hospital paperwork. A body lift has a long consent form. Ask for it in advance, take it home and have the surgeon explain each line you do not understand." },
  ],
  sections: [
    {
      heading: "Food, blood counts and a vegetarian household",
      paragraphs: [
        "Healing after a body lift needs protein, iron and vitamins. After bariatric surgery these levels often run low, and a vegetarian diet can make it harder to catch up. The surgeon may ask for blood tests and a dietitian's note before agreeing to a date. Bring the bariatric team's notes and a record of your usual diet.",
        "Ask what supplements, if any, are advised and which foods the hospital allows from home. In hospital, meals may not suit your diet, and a relative may need to bring food. Ask the ward about the rules.",
      ],
    },
    {
      heading: "Stages across a festival and wedding year",
      paragraphs: [
        "Lucknow has a crowded calendar of weddings, Eid, Diwali and other festivals. A body lift and its follow-on stages cannot be fitted around every date. Ask the surgeon how many months between stages are the minimum, and then lay the stages on a calendar with the family. A stage just before a wedding is risky, because swelling and the scar are at their worst. {pending}",
      ],
    },
    {
      heading: "Who looks after you at home",
      paragraphs: [
        "Care after a body lift is heavy: emptying and recording drains, helping you stand, bathing around the wound and changing dressings. In many Lucknow households this falls to women of the family, and a husband or a son may be uneasy about it. Agree in advance who does what, and ask the nurse to teach them both.",
        "A home nurse for the first fortnight takes some of the load. Ask the hospital about the cost and the scope. {tbc}",
      ],
    },
    {
      heading: "Summer, monsoon and a wound on the back",
      paragraphs: [
        "Lucknow summers are hot, and the monsoon is humid. A garment over a belt-line wound holds sweat, and a wound across the back rubs on a bed. Ask which cotton layers to wear and how to dry the garment. In winter, a cold, foggy morning lengthens the trip to a review. We make no claim about what the weather does to healing.",
        "Ask also how to lie in bed so the wound is not pressed all night.",
      ],
    },
    {
      heading: "Comparing hospitals across two cities",
      paragraphs: [
        "Lucknow and Kanpur lie about an hour and a half to two hours apart, and people compare hospitals in both. Compare the stage plan, the nights, the blood arrangements and the dietitian, since a lower total can mean fewer nights or blood sold apart.",
      ],
    },
  ],
};

const bdKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Body Lift in Kanpur: Cost, Stages, Recovery",
  h1: "Body lift in Kanpur",
  metaDescription: "Body lift in Kanpur: sample cost lines, sleeping on the back in summer heat, stairs, lying down on bumpy roads, staging and travel from Unnao and nearby towns.",
  intro: "The sample total for a body lift in Kanpur depends on the stage plan, the nights in hospital, the blood tests and any transfusion. No partner facility is confirmed in Kanpur yet, so no price is shown. People in Kanpur plan around hot summers, upper-floor homes and the long drive to Lucknow if a larger hospital is needed.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Kanpur has hospitals of different sizes, and a body lift needs one with a blood bank and a watchful bed. If the right unit is in another city, a good doctor says so. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital with theatre, blood bank and overnight beds in Kanpur, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Blood on site", why: "A long operation can lose a lot of blood", ask: "Is blood available on site, and what happens if I need more than planned?" },
      { check: "The surgeon at every review", why: "The person who plans the stages should see the wound", ask: "Will the surgeon I met do the whole operation and see my wound at each review?" },
      { check: "Several nights priced", why: "A body lift needs a longer stay", ask: "How many nights are planned, and what does an extra night cost in my room type?" },
    ],
  },
  travel: {
    intro: "A Kanpur body lift draws from the city and its surrounding districts. A body lift keeps you near a hospital with blood and a watchful bed for weeks, so the question is whether Kanpur has that unit or the plan runs through Lucknow.",
    airport: "Kanpur Airport at Chakeri has limited services (to be verified). Many travellers use Lucknow airport. Ask for a wheelchair at arrival, since a long walk is hard with drains.",
    station: "Kanpur Central. Ask for a lower berth, and a wheelchair at the platform, since drains and a bent walk make stairs hard.",
    stayDays: "To be confirmed by the partner. Several nights in hospital are common for a body lift {pending}",
    metro: "Kanpur's metro covers only part of the city. With drains and a garment, a cab or a family car with a reclined back seat is easier than any public transport.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Set drain checks for mid-morning, away from the Unnao bridge queues" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "From Kanpur Dehat, ask whether a nurse can check dressings nearer home" },
      { from: "Fatehpur", time: "90 to 150 min", tip: "From Fatehpur, a night in Kanpur after discharge may beat a long ride" },
      { from: "Lucknow", time: "90 to 150 min", tip: "From Lucknow, compare hospitals, since a body lift needs a well-equipped one" },
    ],
    privacyNote: "You do not need to explain weeks of absence to neighbours. Ask the hospital to keep the procedure name out of calls and messages.",
    mapCaption: "Roads into Kanpur from Unnao, Kanpur Dehat, Fatehpur and Lucknow, no building shown, drawn for a body lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Kanpur hospital does body lifts, with blood bank and close-watch beds", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: April to June heat in Kanpur, from IMD records, as it bears on garment sweat on a large wound", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: current Kanpur to Lucknow drive time, as it bears on a stage plan that needs a second opinion", source: "", asOf: "" },
  ],
  usefulness: "For women and men in Kanpur and nearby towns who want to know how a body lift fits upper-floor homes, a hot summer with a large wound, long road trips lying back, and the choice between a Kanpur hospital and one in Lucknow, with notes on stages, who helps and where to stay.",
  localCopy: [
    "In Kanpur the first question is whether the right hospital is local, or whether a body lift means a trip to Lucknow.",
    "A bent walk and an upper floor do not go together, so set up the ground floor first.",
    "Heat and a back wound decide how the first fortnight feels.",
  ],
  localNotes: [
    { heading: "Local hospital or a trip to Lucknow", text: "A body lift needs a blood bank, a higher-care bed and a team used to long operations. Kanpur may or may not have the right unit, and a Lucknow hospital is an hour and a half to two hours away. Ask each hospital what it can do and what happens if you have a complication in the night. {pending}" },
    { heading: "Stairs and a ground-floor room", text: "Many Kanpur homes have a bedroom on a first or second floor. With drains and a bent walk, stairs are slow and tiring. Ask whether the ground floor can serve as your room for the first weeks, whether a bed that is easy to get into is available and who will walk beside you." },
    { heading: "Sleeping on your back in the heat", text: "You sleep on your back with the hips slightly bent for the first weeks, in a Kanpur summer when the room is hot. A wound across the lower back rubs on a mattress and sweat gathers in the garment. Ask which cotton layers to use, whether a cooler is fine and how to dry the garment. {pending}" },
    { heading: "Unnao and Kanpur Dehat", text: "If you live outside the city, ask for drain reviews to be set on days you can travel. A written wound plan with warning signs and a phone number lets a local doctor check you if you cannot return." },
  ],
  sections: [
    {
      heading: "Staging and the next trip",
      paragraphs: [
        "Because a body lift is usually one of several stages, ask the surgeon for the full plan in writing, with the order, the gap in months and the price of each stage. If you live in Kanpur, ask whether the later stages can be done at the same hospital, and whether review visits can be done near home. See the [tummy tuck](/tummy-tuck), [thigh lift](/thigh-lift) and [arm lift](/arm-lift) pages for each stage.",
      ],
    },
    {
      heading: "The month of the operation",
      paragraphs: [
        "From April to June Kanpur is hot and dry, and a large wound under a tight garment is a poor mix. In the monsoon, damp skin under the garment breaks out, and in a December fog the trip for a drain check is slow and cold. Winter and the weeks around it often feel kinder, though the surgeon decides the date on medical grounds. {pending}",
        "Dusty roads add grit to a dressing. Ask how often it is changed and who does it.",
      ],
    },
    {
      heading: "Who stays and who is told",
      paragraphs: [
        "Many Kanpur households have several adults at home in the day. A body lift makes a person dependent for weeks, so decide who stays at night, who records the drains, who helps you bathe and who handles visitors.",
        "Ask the nurse to show one or two family members the drain care before you leave. How much you share with neighbours and relatives is your choice.",
      ],
    },
    {
      heading: "Written plans, language and the road home",
      paragraphs: [
        "Hindi and Hinglish are common in Kanpur consultations, and some families speak Kanpuria Hindi at home. Ask for the stages, the nights and the garment instructions in writing in the language you read most easily. Bring the bariatric and blood records.",
        "If your home is more than an hour away, ask whether a stay nearby can be arranged for the first fortnight. {tbc} If anyone promises a result before an examination, take a second opinion.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 4 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "bd-what", 1, "What is the difference between a body lift and a tummy tuck?", "A tummy tuck works on the front of the abdomen with a hip to hip cut. A body lift takes a cut all the way round the body and treats the flanks, back and buttocks too. See the [tummy tuck page](/tummy-tuck)."),
  faqRow(T, null, "bd-bariatric", 2, "How long after bariatric surgery should I wait?", "A surgeon decides. Many ask for weight to be steady for a period and for nutrition and blood levels to be in order. {pending}"),
  faqRow(T, null, "bd-stage", 3, "Can everything be done in one operation?", "Rarely. The operation is long and heavy, so surgeons often split the work across several operations months apart."),
  faqRow(T, null, "bd-stay", 4, "How many nights in hospital?", "Several nights are common, so that drains, pain, blood counts and walking can be managed. The surgeon sets yours. {pending}"),
  faqRow(T, null, "bd-blood", 5, "Will I need a blood transfusion?", "Some people do. Ask the surgeon what the plan for blood is and what you agree to beforehand."),
  faqRow(T, null, "bd-scar", 6, "Where is the scar of a body lift?", "It runs all the way round the lower body, usually at the underwear line. It fades with time, and how much varies."),
  faqRow(T, null, "bd-leg", 7, "Does a body lift fix the thighs?", "It lifts the outer thigh a little, but the inner thigh usually needs a separate stage. See the [thigh lift page](/thigh-lift)."),
  faqRow(T, null, "bd-hi-kharcha", 8, "Body lift ka kharcha kis par depend karta hai?", "Kitne stage hain, hospital mein kitni raat rukna hai, khoon ke test aur zarurat padne par transfusion, aur garment aur follow-up par. Har stage ka alag quote likhwa lein. Dekhein [cost page](/cost/body-lift)."),
  faqRow(T, null, "bd-hi-rest", 9, "Body lift ke baad kitne hafte rest karna padta hai?", "Aam taur par office ka kaam 3 se 4 hafte baad shuru hota hai, lekin yeh surgeon tay karta hai. Bhaari saaman uthana aur gym kai hafte baad hi hota hai. {pending}"),
  faqRow(T, null, "bd-hi-weight", 10, "Body lift se pehle weight kitna stable hona chahiye?", "Yeh surgeon dekhkar batate hain. Aksar weight kuch samay tak stable rehna chahiye, aur khoon aur protein ke test theek hone chahiye. Bariatric surgery ke papers saath le jaayein."),

  // ---- Delhi
  faqRow(T, "delhi", "bd-del-stay", 20, "Where do I stay after discharge in Delhi?", "Many people stay near the hospital for a fortnight, in a guest house or with relatives, with someone to help. Ask the hospital what it advises. {tbc}"),
  faqRow(T, "delhi", "bd-del-state", 21, "I come from another state. How many trips does a body lift need?", "At least a consultation, the operation and a review, and each later stage is another trip. Ask whether tests and the first meeting can be done remotely. {pending}"),
  faqRow(T, "delhi", "bd-del-records", 22, "Which records should I bring from my bariatric team?", "The operation notes, the weight record with dates, blood tests, supplements and any complications. Ask the surgeon to speak with your bariatric doctor."),
  faqRow(T, "delhi", "bd-del-season", 23, "Does the season matter for a body lift in Delhi?", "A large wound and a tight garment suffer in the Delhi summer, and winter smog keeps people indoors. We make no claim about what air does to healing. The surgeon sets the date on medical grounds."),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "bd-ggn-leave", 20, "How much leave should I plan?", "Often three to four weeks before desk work, and more for a staged plan. The surgeon sets yours, and your employer sets the rules. {pending}"),
  faqRow(T, "gurgaon", "bd-ggn-nurse", 21, "Do I need a home nurse?", "Often it helps in the first fortnight, for drains and dressings. Ask the surgeon what a nurse may do and what a relative must learn."),
  faqRow(T, "gurgaon", "bd-ggn-gym", 22, "When can I return to the gym?", "Usually after about two months for light work, with core work later. The surgeon sets dates. {pending}"),
  faqRow(T, "gurgaon", "bd-ggn-insurance", 23, "Will my corporate policy cover it?", "Usually not for appearance. A skin problem after large weight loss may be treated differently. Ask the insurer in writing before you book."),

  // ---- Lucknow
  faqRow(T, "lucknow", "bd-lko-diet", 20, "How do I get enough protein on a vegetarian diet?", "Dal, paneer, curd, milk, soya and pulses help, and some people need a supplement. Ask the surgeon or a dietitian for a plan that fits your diet."),
  faqRow(T, "lucknow", "bd-lko-district", 21, "I live in Sitapur or Hardoi. Do I need to stay near the hospital?", "Many people stay near it for a fortnight after discharge for drain checks. If you go home, ask for a written plan and a local doctor who can check the wound."),
  faqRow(T, "lucknow", "bd-lko-fast", 22, "Can I fast during a festival after the operation?", "Ask the surgeon. Fasting after anaesthesia and with a large wound needs a plan, and dates matter."),
  faqRow(T, "lucknow", "bd-lko-visitors", 23, "How many family members can stay with me?", "It depends on the hospital and the ward. Ask for the attendant and visiting rules in advance."),

  // ---- Kanpur
  faqRow(T, "kanpur", "bd-knp-local", 20, "Should I have a body lift in Kanpur or Lucknow?", "Choose the hospital that can handle a long operation, blood and complications. Ask each what it can do, and compare the same written stage plan."),
  faqRow(T, "kanpur", "bd-knp-stairs", 21, "I live on an upper floor. Is that a problem?", "It makes the first weeks harder. Ask whether a ground-floor room is possible and plan help for stairs on discharge day and review days."),
  faqRow(T, "kanpur", "bd-knp-hot", 22, "Is a garment manageable in a Kanpur summer?", "It is hot, and rash is common. Ask the surgeon what to wear under it, how to wash it and whether a cooler room helps."),
  faqRow(T, "kanpur", "bd-knp-unnao", 23, "I live in Unnao. How do I manage drain visits?", "Ask the hospital to set the visits on days you can travel, and for a written wound plan a local doctor can follow."),
];

export const bodyLift: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Body Lift: Stages, Recovery by Week, Risks",
      description: "How a body lift works, staging after bariatric surgery, the belt-line scar, a week-by-week recovery calendar, risks and what sets the price. Results vary.",
      cityTitle: "Body Lift in {city}: Cost, Stages, Recovery",
    },
    content: bodyLiftContent,
    display: bodyLiftDisplay,
    deskWork: "About 3 to 4 weeks per stage, to be confirmed by the reviewer",
    costPage: bodyCostPage,
    costFactors: bodyCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: bodyCosts,
  faqs,
  cityPages: [bdDelhi, bdGurgaon, bdLucknow, bdKanpur],
};
