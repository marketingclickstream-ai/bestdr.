import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// neck-lift: hub, national cost page, cost lines, FAQs and four city pages (Delhi, Gurgaon, Lucknow, Kanpur).
// Rules applied: no outcome promise, no counts, no named facility or doctor, no figure for price.
// Promoted from the cost-only file in release 5. Sample data / To be confirmed on every price line.

const NECK = "neck-lift";

const neckCosts: CostLine[] = [
  line(NECK, 1, "Consultation and examination", "The surgeon and the facility"),
  line(NECK, 2, "Liposuction of the chin and neck only", "Amount of fat and anaesthesia"),
  line(NECK, 3, "Neck lift with muscle tightening, usual total", "Cuts under the chin and behind the ears"),
  line(NECK, 4, "Neck lift as part of a facelift", "How the surgeon bills a combined plan"),
  line(NECK, 5, "Chin support garment and dressings", "What is included in the quote"),
  line(NECK, 6, "Follow-up visits and medicines", "Ask in writing before you book"),
];

const neckCostPage: NationalCostPage = {
  seoTitle: "Neck Lift Cost in India: Muscle, Fat and Total Bill",
  metaDescription: "How neck lift cost is built: fat removal, neck muscle tightening, skin removal, facelift combinations and anaesthesia. Ranges are labelled and dated once quotes arrive.",
  h1: "Neck lift cost in India",
  answer: "A neck lift can remove fat, tighten neck muscle bands, remove loose skin or do all three, so the total depends on which of these your neck needs and whether it is combined with a facelift. We hold no figure at present. Ranges will be added with a date and a basis.",
  unit: "total",
  rangeHeading: "Sample totals by plan",
  rangeCaption: "Each line is one plan. Do not total them.",
  planner: {
    heading: "Work out what your neck needs before you compare quotes",
    formula: "Total = surgeon + anaesthesia + facility + (fat only, or muscle and skin, or with facelift) + garment + follow-up",
    steps: [
      "Ask whether the problem is fat under the chin, neck muscle bands, loose skin or a mix.",
      "Ask whether liposuction alone could be enough, and what the surgeon thinks about it.",
      "Ask whether the plan includes cuts behind the ears and under the chin.",
      "Ask whether a facelift is advised in the same operation and how it is billed.",
      "Ask which anaesthesia is planned.",
    ],
  },
  extraSections: [
    {
      id: "what-the-neck-needs",
      heading: "What your neck needs: a decision table",
      tocLabel: "What the neck needs",
      lead: "People say neck lift and mean three different things. The table sets out what a surgeon looks for. A surgeon decides for you. {pending}",
      table: {
        caption: "What you notice, what a surgeon checks, and what the plan may be.",
        head: ["What you notice", "What a surgeon checks", "What the plan may be"],
        rows: [
          ["A soft fullness under the chin", "Fat above the neck muscle, and skin quality", "Liposuction of the chin and neck, with or without more"],
          ["Two vertical bands when you tense the neck", "The platysma muscle (neck muscle) bands", "Muscle tightening through a cut under the chin"],
          ["Loose skin hanging at the neck", "Skin laxity and how it moves", "Skin removal with cuts behind the ears"],
          ["Jowls along the jaw with a loose neck", "Whether the lower face and neck are involved together", "A facelift with a neck lift in one operation"],
          ["A neck that sagged after large weight loss", "Skin elasticity and whether weight is steady", "A neck lift planned with the weight-loss history in mind"],
        ],
      },
    },
    {
      id: "scarves-and-scars",
      heading: "Dupattas, collars and the scars behind the ears",
      tocLabel: "Scars and clothing",
      paragraphs: [
        "The cuts for a neck lift sit under the chin and behind the ears, where hair and collars cover them. Swelling and bruising around the neck last for weeks. A dupatta, a scarf or a collar can cover the neck while it heals, and surgeons often advise a chin garment worn day and night at first. Ask how long.",
        "Sleeping with the head raised and turning the whole body, with the neck held still, are common instructions. Ask what to do about a long commute or a two-wheeler ride. {pending}",
      ],
    },
    {
      id: "numbness-and-nerves",
      heading: "Numbness and nerve questions",
      tocLabel: "Numbness and nerves",
      paragraphs: [
        "The skin of the neck and around the ear can feel numb for weeks or months after surgery. The nerve that lifts the corner of the mouth runs near the area, and injury to it is rare and usually temporary. Ask the surgeon how often they do neck lifts, how they protect the nerve and what they do if a weakness appears.",
      ],
    },
  ],
  factors: [
    { factor: "Fat, muscle, skin or all three", why: "Each part of the neck needs a different step, and each step adds time." },
    { factor: "Cuts under the chin and behind the ears", why: "A plan with both cuts takes longer than a small cut under the chin." },
    { factor: "Combined facelift", why: "A neck lift with a facelift is often one operation and one bill, so compare it with a facelift quote." },
    { factor: "Liposuction", why: "Fat removal may be a separate line or the only step." },
    { factor: "Anaesthesia", why: "Local with sedation and general anaesthesia are priced differently." },
    { factor: "Facility and stay", why: "A day-care unit and a hospital price the theatre and room differently." },
    { factor: "Garment and follow-up", why: "The chin garment and review visits may be separate lines." },
    { factor: "Place", why: "Clinic rents, wages and the kind of facility shift the fee from city to city." },
  ],
  notIncluded: [
    "A facelift, if added",
    "Liposuction, if listed separately",
    "A second chin garment",
    "Pre-operative tests",
    "Discharge medicines",
    "A touch-up, if advised",
    "GST, if billed separately",
    "Time off, and help with dressing and sleeping upright",
  ],
  compareQuotes: [
    "Ask each surgeon whether the quote is for fat, muscle, skin or a combination.",
    "Compare totals for the same plan, not for the same name.",
    "Confirm who will operate, and check the council register.",
    "Ask how a combined facelift is billed.",
    "Do not pay until a surgeon has examined your neck face to face.",
  ],
  insurance: "A neck lift for appearance is usually not covered by health policies. Check your policy wording and ask your insurer in writing.",
  payment: "This page lists no instalment terms, since they vary by lender and facility. GST handling is to be confirmed. {tbc}",
  method: "No neck lift price appears yet. Each future line will name its source type, the number of dated quotes behind it and the month they were collected. A range needs at least three dated quotes from separate sources. No figure from another website is used.",
  faqs: [
    { q: "What decides the cost of a neck lift?", a: "Whether the plan is fat only, muscle and skin, or combined with a facelift, the cuts, the anaesthesia and the facility." },
    { q: "Can liposuction alone be enough?", a: "For a soft fullness under the chin with good skin, a surgeon may think so. Loose skin or muscle bands need more. A surgeon examines you." },
    { q: "Is a neck lift part of a facelift?", a: "Often they are done together, and some quotes give one price. Ask for the neck part as a separate line to compare." },
    { q: "Does insurance cover it?", a: "Usually not for appearance. Your policy wording applies, so ask the insurer in writing." },
    { q: "Where are the scars?", a: "Under the chin and behind the ears, mostly hidden by hair and collars. They fade over months, and how much varies." },
    { q: "How long is recovery?", a: "Many people return to desk work after about two weeks, with swelling for longer. A surgeon sets yours. {pending}" },
  ],
  sources: [NMC_SOURCE],
};

const T = NECK;

// ------------------------------------------------------------------ hub
// TODO-VERIFY: every day and week range, the wrap period, the stay and the scar descriptions are general statements for the
// plastic surgeon reviewer to confirm or replace. Marked {pending} where shown.

export const neckLiftDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What a neck lift changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar for a neck lift, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/neck-lift#risks",
  priceLabel: "Neck lift with muscle tightening, usual total bill",
  priceLinkText: "Fat, muscle and skin plans",
  costMode: "options",
  costHeading: "What a neck lift costs, by plan",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Fat only, muscle and skin, or with a facelift",
    techniquesCaption: "Plain differences between the plans. A surgeon decides which one answers the problem in your neck.",
    tocTechniques: "Types of neck lift",
  },
  tocLabels: { surgery: "What it changes", choices: "Plans and situations" },
};

export const neckLiftContent: TreatmentContent = {
  dek: "A neck lift (platysmaplasty) tightens vertical bands in the neck muscle, removes fat under the chin where needed and takes up loose skin through cuts under the chin and behind the ears. It does not change the jawbone or the face above it. The [cost](/cost/neck-lift) follows what your neck needs and whether a facelift is added. A plastic surgeon decides, and desk work often resumes after about two weeks {pending}.",

  shortAnswers: [
    { q: "What does it change?", a: "Neck bands, fat under the chin and loose neck skin. It leaves the jaw, the cheeks and the voice alone.", href: "#surgery", linkText: "What it changes" },
    { q: "Why do bands appear?", a: "The thin neck muscle, the platysma, loosens with age or weight change, and its edges show as cords under the skin.", href: "#platysma", linkText: "Platysma bands" },
    { q: "Neck lift or facelift?", a: "A neck lift treats the neck. A facelift treats the cheeks and jawline. Many plans combine them.", href: "#with-facelift", linkText: "Neck and face together" },
    { q: "How long is recovery?", a: "A wrap and a raised head for the first days, bruising for about two weeks and a scar that matures over a year {pending}.", href: "#recovery", linkText: "The weekly calendar" },
  ],

  operation: {
    lead: "A neck lift is an operation under local anaesthesia with sedation or under general anaesthesia. The surgeon makes a cut under the chin, often a second cut behind each ear, removes fat if needed, tightens the neck muscle bands with stitches and removes the extra skin. A surgeon decides whether it suits you.",
    body: "The scars sit in the crease under the chin and in or behind the ear, where hair and the ear itself hide much of them. They stay for life and fade over many months, and how far they fade varies. A neck lift changes the neck. It does not change the jawbone or the face above the jawline. Read how it relates to [liposuction](/liposuction), [blepharoplasty](/blepharoplasty) and the skin team's [anti-ageing page](/anti-aging-treatment).",
    caption: "The platysma muscle bands, the fat under the chin and the cut lines under the chin and behind the ears.",
    ask: "Is my problem fat, muscle bands, loose skin or a mix, and which of those does your plan treat?",
    how: [
      "Consultation: the surgeon examines the neck at rest and while you clench the jaw and tighten the neck, and checks the jawline, the fat and the skin.",
      "Fitness check: blood tests and an anaesthesia assessment. Smoking, blood pressure, thyroid and blood thinners are reviewed.",
      "Marking: with you sitting up, the surgeon marks the cut under the chin, the line behind the ears and the area of the bands.",
      "Anaesthesia: local anaesthesia with sedation, or general anaesthesia. The anaesthetist explains the plan.",
      "Fat removal: if planned, a small cut under the chin lets the surgeon remove fat with liposuction or directly.",
      "Muscle tightening: the platysma bands are stitched together or tightened so that the cords flatten.",
      "Skin and closure: the extra skin is lifted and trimmed, the wound is closed in layers and a wrap or chin strap is fitted. A drain may be placed. Day care or one night in hospital are both common {pending}.",
    ],
    whoItSuits: [
      { term: "Neck bands or loose skin", text: "Adults with vertical cords under the chin, a sagging neck or a soft fold, after ageing or weight loss." },
      { term: "A reasonably defined jawline", text: "People whose jawline is clear enough that tightening the neck will show a result, as judged by the surgeon." },
      { term: "Stable weight", text: "People whose weight has held steady, because a large change alters the neck again." },
      { term: "Health in order", text: "People who do not smoke, whose blood pressure is controlled, and who can rest with the head raised for a week." },
    ],
  },

  techniques: {
    lead: "Names vary between clinics. Ask what exactly is done to the fat, the muscle and the skin in the quote you are given.",
    rows: [
      { name: "Liposuction of the chin and neck only", how: "A small cut under the chin removes fat. The skin is not cut", often: "A fatty neck with skin that still has good tone, usually in younger people", ask: "Will the skin tighten enough, or could it hang?" },
      { name: "Neck lift with muscle tightening", how: "Cuts under the chin and often behind the ears. The platysma is tightened and loose skin is removed", often: "Visible bands, a loose neck or a soft fold under the jaw", ask: "Which cuts are in my plan, and where do the scars end?" },
      { name: "Limited or short-scar neck lift", how: "A shorter cut under the chin, sometimes with a short cut behind the ear", often: "Milder laxity where a long cut is not needed", ask: "Will it be enough for my neck, or could I need a second operation?" },
      { name: "Neck lift as part of a facelift", how: "The neck work is done with a lift of the cheeks and jawline, with cuts around the ear", often: "A droopy jawline and neck together", ask: "How is the neck part billed, and what does it add to my recovery?" },
    ],
    note: "The facelift is a larger operation. A neck lift and a facelift are often priced as one plan, so see the [neck lift cost page](/cost/neck-lift).",
  },

  extraSections: [
    {
      id: "platysma",
      heading: "Platysma bands: what they are and why they come back",
      tocLabel: "Platysma bands",
      paragraphs: [
        "The platysma is a thin sheet of muscle that runs from the collarbone up to the jaw. With age, the two halves loosen in the middle, and their edges show as two vertical cords when you speak, strain or clench the jaw. Fat or skin on top of the muscle can make the cords more or less obvious.",
        "Surgeons treat bands by stitching the muscle edges together in the middle, or by cutting and releasing it at the jaw, or both. The choice depends on how the muscle behaves. Ask which approach is planned and why. A muscle repair can loosen with time, so ask what the surgeon says about how long it tends to last. {pending}",
        "Some doctors use botulinum toxin to soften neck bands without surgery. That is a different approach with its own limits and repeat visits, and you can read about the injection in the skin team's [botulinum toxin page](/botulinum-toxin-injections).",
      ],
    },
    {
      id: "what-the-neck-needs",
      heading: "What your neck needs: fat, muscle or skin",
      tocLabel: "What your neck needs",
      lead: "Different necks have different problems, and the plan should match. The table lists what a surgeon looks for. {pending}",
      table: {
        caption: "General guide. A surgeon examines your neck first.",
        head: ["What you notice", "Likely cause", "What a surgeon may consider", "Ask"],
        rows: [
          ["A soft pad under the chin", "Fat above the muscle", "Liposuction of the chin and neck", "Is my skin firm enough for fat removal alone?"],
          ["Two cords that show when you speak", "Platysma bands", "Muscle tightening", "Which muscle method do you use?"],
          ["Loose skin and a fold", "Skin laxity", "Skin removal with cuts behind the ears", "How long are the scars?"],
          ["A blunt angle between chin and neck", "A mix, or a small chin", "A combined plan, or a look at the chin", "Would a chin change help?"],
          ["Droopy jawline as well", "Laxity of the face", "A facelift with the neck", "What does the larger plan add to cost and recovery?"],
        ],
      },
    },
    {
      id: "with-facelift",
      heading: "Neck lift, facelift and what each leaves alone",
      tocLabel: "Neck and face together",
      paragraphs: [
        "A neck lift works below the jaw. A facelift works on the cheeks and the jawline and includes cuts around the ear. The two operations share some scar lines, so surgeons often combine them. If the neck is the only problem, a neck lift may be enough. If the jawline sags too, a neck lift alone can leave the face looking out of balance.",
        "Ask the surgeon to show you, with a mirror and a finger, what lifting the neck alone would change at the jaw. Ask what a combined plan adds in time, scars and recovery, and how the bill is split.",
      ],
    },
    {
      id: "numbness",
      heading: "Numbness, nerves and the smile",
      tocLabel: "Numbness and nerves",
      paragraphs: [
        "Skin under the chin, over the jaw and around the ears is often numb after a neck lift, and feeling returns over months. A small branch of the facial nerve that moves the corner of the lower lip runs close to the jaw. It can be bruised and cause a lopsided smile that usually settles. Ask the surgeon how often they see it and what the plan is if it happens. {pending}",
        "The nerve that gives feeling to the ear lobe can also be affected. A numb ear lobe is common for a while.",
      ],
    },
    {
      id: "anaesthesia",
      heading: "Anaesthesia in general terms",
      tocLabel: "Anaesthesia",
      paragraphs: [
        "A neck lift is done under local anaesthesia with sedation, where the area is numbed and you are drowsy, or under general anaesthesia, where you are asleep. The surgeon and the anaesthetist decide which one fits the plan and your health, and a longer or combined operation usually means general anaesthesia.",
        "Tell the anaesthetist about every medicine, past reactions, snoring or sleep apnoea, reflux and your last meal. Ask who monitors you afterwards, because swelling in the neck needs a quick response.",
      ],
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Is my problem fat, muscle bands, loose skin or a mix, and which does your plan treat?",
        "Which cuts will you use, and where will every scar end?",
        "Will you tighten the platysma, and which method do you use?",
        "Would a facelift or a chin change suit me better, or as well?",
        "Local with sedation or general anaesthesia, and who gives it?",
        "How do you lower the chance of a blood collection, and what do you do if it forms?",
        "How long is the wrap worn, and what can I not do for how long?",
        "What does a touch-up cost, and when do you advise one?",
      ],
    },
    {
      id: "price-drivers",
      heading: "What moves the price",
      tocLabel: "Price drivers",
      lead: "No price is shown yet. These are the lines that change a quote.",
      bullets: [
        "Fat removal only, muscle and skin, or a facelift in the same plan.",
        "The length of the cuts and the operating time.",
        "Local with sedation or general anaesthesia.",
        "Day care or a night in hospital.",
        "The wrap, dressings and the number of reviews.",
      ],
      note: { label: "Next", text: "Read the [neck lift cost page](/cost/neck-lift) for the line-by-line quote checker." },
    },
  ],

  recovery: {
    lead: "Recovery looks like this for most people, though your surgeon sets your own plan. The days and weeks below are general figures that the plastic surgeon reviewer will confirm or replace. {pending}",
    body: "Expect swelling and bruising under the chin and down the neck, a tight feeling and a wrap. Sleep with your head raised and avoid turning the neck sharply. Numbness in the neck skin is normal for a while.",
    highlights: [
      { pre: "about", big: "1 week", text: "Before the wrap is usually off and stitches come out" },
      { pre: "about", big: "2 weeks", text: "Before many people return to desk work" },
      { pre: "months", big: "6 to 12", text: "Swelling settles and the scars mature" },
    ],
    timeline: [
      { when: "Day 0 to 2", notice: "Drowsiness, a tight wrap, a swollen neck and perhaps a drain", doThis: "Rest with the head raised on pillows. Do not turn the neck sharply. Report fast swelling on one side at once." },
      { when: "Day 3 to 7", notice: "Bruising spreads down the neck and chest, tightness and numbness", doThis: "Short walks. Keep the head raised in bed. Attend the first review, where the wrap or drain may come off." },
      { when: "Week 2", notice: "Stitches out. Bruising fades to yellow. Swelling and a pulling feeling remain", doThis: "Light tasks at home. Desk work if the surgeon agrees. Avoid long phone calls with the neck bent." },
      { when: "Week 3 to 4", notice: "More energy. Swelling still shows in the morning", doThis: "Keep the chin strap if advised. No heavy lifting or bending. Ask about hair colour and washing." },
      { when: "Week 6", notice: "Most people feel close to usual, with a firm neck and pink scars", doThis: "Ask about exercise, driving and sun care. Review visit." },
      { when: "Month 3 to 4", notice: "Swelling mostly down. The neck feels softer", doThis: "Gradual return to exercise. Scar care as advised." },
      { when: "Month 6 to 12", notice: "Swelling settles and the scars fade slowly", doThis: "Final review. Discuss any touch-up only after the neck has settled." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 6"],
      rows: [
        { label: "Desk work", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Video calls", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Driving", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }] },
        { label: "Hair colour and salon", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Gym or strenuous work", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. Swelling and bruising on the neck vary with the plan, whether a facelift was added and your health. Keep weddings, travel and photographs well clear.",
  },

  risks: {
    lead: "Every operation carries risk. The ten below come up most often, with a plain description and a question for each. Your surgeon will go through the full list for you.",
    rows: [
      { risk: "Blood collection (haematoma)", means: "Blood collecting under the skin of the neck. It needs urgent attention because it can press on the airway and sometimes needs a return to theatre.", ask: "How do you lower the chance, and what is the plan if my neck swells fast on one side?" },
      { risk: "Nerve injury", means: "A branch of the facial nerve that moves the lower lip can be bruised, causing a lopsided smile that usually settles. Other nerves can leave an ear numb.", ask: "How do you protect the nerve, and what happens if it is weak after surgery?" },
      { risk: "Numbness and altered feeling", means: "The neck, jaw and ears can feel numb or odd for months.", ask: "How long does it usually last?" },
      { risk: "Infection", means: "Redness, heat, pus or fever at the wound.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "Visible or wide scars", means: "Scars under the chin or behind the ear can be wide, raised or dark in some people.", ask: "What scar care do you advise, and where are my scars hidden?" },
      { risk: "Contour irregularity", means: "Lumps, dents or visible bands after fat removal or muscle tightening.", ask: "What is the plan if the neck looks uneven?" },
      { risk: "Hair loss near the cut", means: "Hair around the ear can thin near the scar, often temporarily.", ask: "How do you place the cut to protect the hairline?" },
      { risk: "Earlobe change", means: "The earlobe can be pulled or its shape altered.", ask: "How do you avoid a pulled earlobe?" },
      { risk: "Bands or laxity returning", means: "Muscle bands and skin can loosen again with time.", ask: "How long does the result usually last in someone like me?" },
      { risk: "Anaesthesia risks", means: "Nausea, breathing and heart events, higher with some illnesses.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your surgeon at once, or go to an emergency department, for fast swelling or tightness on one side of the neck, difficulty breathing or swallowing, fever, spreading redness or heat, pus, severe pain or chest pain. A neck that swells quickly needs urgent care.",
    wait: [
      "You smoke or use nicotine and have not stopped as advised",
      "Your blood pressure is uncontrolled",
      "You take blood thinners that have not been reviewed",
      "Your weight is still changing",
      "You have an active skin infection near the neck or ears",
      "You expect the operation to change the jawbone or the face above it",
      "You cannot rest with the head raised and arrange help for a week",
      "You expect a facelift result from a neck lift alone",
    ],
    tell: [
      "All medicines, supplements and blood thinners",
      "Blood pressure, diabetes, thyroid, heart or bleeding conditions",
      "Smoking, nicotine and alcohol",
      "Past neck, thyroid or facial surgery and injections",
      "Keloids or wide scars in you or your family",
      "Weight changes in the past two years",
    ],
  },

  patientQuestions: [
    { q: "What are neck bands?", href: "#platysma", linkText: "Read: platysma bands" },
    { q: "What does my neck need?", href: "#what-the-neck-needs", linkText: "Read: fat, muscle or skin" },
    { q: "Neck lift or facelift?", href: "#with-facelift", linkText: "Read: neck and face together" },
    { q: "Will I have numbness?", href: "#numbness", linkText: "Read: numbness and nerves" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
    { q: "What do I ask the surgeon?", href: "#questions", linkText: "Read: questions to ask" },
  ],

  quoteProcess: [
    { title: "A coordinator takes your first call", text: "Phone or WhatsApp. Tell them your town and your questions. Nobody should push you to book on this call." },
    { title: "A surgeon examines your neck", text: "In person, at rest and while you tighten the neck. Photos give a first view, but the plan is decided at the examination." },
    { title: "The plan arrives in writing", text: "It names what is done to the fat, the muscle and the skin, and lists the surgeon, the facility and the price." },
    { title: "You take your time", text: "Put two plans side by side for the same scope and the same stay. No package is paid before the examination." },
    { title: "Care after the operation", text: "A call after discharge, reviews for the wrap and stitches, and visits that continue over months." },
  ],

  quoteChecks: [
    "say whether fat, muscle bands and skin are each treated?",
    "state where the cuts sit and how far the scars run?",
    "show a facelift as its own line if planned?",
    "name the anaesthesia and who gives it?",
    "say whether day care or a night in hospital is included?",
    "explain what follow-up is covered and what happens if a blood collection forms?",
  ],

  extras: [
    "A facelift or chin change, if added",
    "A second chin support garment",
    "Blood tests and the anaesthesia fitness check",
    "Medicines after discharge",
    "A touch-up for scars or contour",
    "GST, if shown separately",
    "Extra nights in hospital",
    "Help at home, and your time off work",
  ],
  insurance:
    "Insurance. A neck lift for appearance is usually not covered by health policies. Read your policy wording and put the question to your insurer in writing before you book. Cashless approval is never promised here.",
  payment:
    "Payment. Facilities and lenders set their own payment methods and instalments, and none are listed here. Keep your money back until you have been examined. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "Medical review is pending. A reviewer name, qualification and date will appear once a registered plastic surgeon signs off.",
    "The day and week ranges, wrap period, stay and nerve and scar descriptions are general and await the reviewer.",
    "No satisfaction or complication figure appears, because none has been verified.",
    "Insurance and payment wording is general and still to be confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all cities): road times, station and airport names, metro and expressway status, stays and follow-up arrangements are
// general and must be checked against the partner facility and a dated public source before any page leaves noindex.

const nlDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Neck Lift in Delhi: Cost, Scars, Recovery",
  h1: "Neck lift in Delhi",
  metaDescription: "Neck lift in Delhi: sample cost lines, platysma and scar questions, scarves and helmets after surgery, smog and winter, and stays for patients from the NCR.",
  intro: "The sample total for a neck lift in Delhi depends on whether the plan treats fat, muscle bands, skin or a facelift as well, and on the facility. No partner facility is confirmed in Delhi yet, so no price is shown. Delhi patients plan around helmet straps, scarves, smog days and the camera on a work call.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Delhi has hospitals and day-care units of every size. For a neck lift the question that matters most is what happens at night if the neck swells after you leave. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Delhi, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "An answer for a swelling neck", why: "A one-sided swelling needs treatment within hours", ask: "Where do I go if my neck swells at night, and who meets me there?" },
      { check: "Same-day discharge or a bed", why: "A helper and a short ride are assumed for same-day discharge", ask: "Which is in my quote, and what does a night cost?" },
      { check: "Bands examined in person", why: "The plan depends on how the muscle moves", ask: "Will the operating surgeon examine my neck while I tighten it?" },
    ],
  },
  travel: {
    intro: "Delhi patients come from Noida, Ghaziabad, Faridabad and Gurgaon, and many from other states. After a neck lift the problems are a head-raised ride home and keeping a stranger's elbow off a swollen neck.",
    airport: "Indira Gandhi International Airport (to be verified). Some travellers come in by road or rail from other states. Ask for a seat that supports the head on the ride into the city.",
    station: "New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar (to be verified). Ask for a lower berth or a seat with head support on the train.",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a neck lift alone {pending}",
    metro: "Delhi's metro is wide, and a bandaged neck draws stares and bumps in a packed coach. A cab or a family car is the usual choice for the first visits.",
    roadTimes: [
      { from: "Noida", time: "45 to 120 min", tip: "Ask for a review slot outside peak hours so the ride is not stop and go" },
      { from: "Ghaziabad", time: "45 to 120 min", tip: "From Ghaziabad, a mid-morning review avoids the heaviest roads" },
      { from: "Faridabad", time: "45 to 100 min", tip: "From Faridabad, ask whether the first review can fall on a lighter day" },
      { from: "Gurgaon", time: "45 to 120 min", tip: "From Gurgaon, compare local surgeons before you plan review trips" },
    ],
    privacyNote: "A guest house or a relative's flat in Delhi hides a wrapped neck and bruising from neighbours. Ask the unit to keep the procedure name out of calls and messages.",
    mapCaption: "Roads into Delhi from the NCR and other states, no building shown, drawn for a neck lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Delhi unit that will do neck lifts, and its emergency cover overnight", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi smog days by month for the booking seasons (CPCB, with station and date)", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses within a short drive of the partner unit, with rates", source: "", asOf: "" },
  ],
  usefulness: "For people in Delhi and the NCR who want to know how a neck lift fits helmet straps and scarf habits, smog days, a visible neck wrap on a work call and a long ride home with the head raised, with notes on where to stay and which dates to avoid.",
  localCopy: [
    "In Delhi the first questions are about the helmet strap and the scarf, because both press on the neck.",
    "A swollen neck is a time-critical problem, so the night plan matters here as much as the surgery.",
    "Winter smog and a bruised neck do not mix with outdoor trips.",
  ],
  localNotes: [
    { heading: "Helmet straps and scarves", text: "Two-wheeler riders in Delhi wear a helmet with a chin strap, and many people wear a dupatta, scarf or muffler in winter. Each presses on the neck and under the chin, where the scars and bruising sit. Ask when a strap and a scarf are fine, and how to ride or travel in the meantime. {pending}" },
    { heading: "The night plan for a swollen neck", text: "A blood collection in the neck needs treatment quickly. Before the date, ask where to go if the neck swells fast on one side at night, how far that is from where you will sleep and who will drive. Stay near the facility for the first nights if the ride home is long." },
    { heading: "Video calls and the first fortnight", text: "Delhi workplaces run on calls. The bruised, wrapped neck shows on camera, and a bent neck over a laptop pulls on the stitches. Ask when you can be on camera, and whether work from home with the camera off is fine in week one. {pending}" },
    { heading: "Winter smog and a bruised neck", text: "Delhi winters bring days of heavy smog. We make no claim about what air does to healing. A cough pulls on the neck, so ask the surgeon what to do for a cough in the first fortnight, and whether to stay indoors on bad days." },
  ],
  sections: [
    {
      heading: "Planning around the Delhi year",
      paragraphs: [
        "Delhi has a very hot summer, a humid monsoon and a cold winter with smog. A neck lift leaves you with bruising down the neck and onto the chest for about two weeks, and a wrap that holds heat in the hot months. In winter you can cover the neck with a loose collar, though a scarf that presses on a healing wound is a poor idea. No month is perfect, and the surgeon sets the date on medical grounds.",
        "Photographs matter in Delhi, where weddings and functions cluster from autumn to winter. Swelling and a pink scar under the chin are at their most visible in the first months, so many surgeons suggest keeping several months between the operation and a function. {pending}",
      ],
    },
    {
      heading: "Neck, face and the question of a facelift",
      paragraphs: [
        "Many Delhi patients are in their forties to sixties and ask whether the neck alone is enough or whether the jawline needs work too. Ask the surgeon to show, with a mirror, what lifting the neck alone would do at the jaw. A combined plan has larger scars around the ears, a longer recovery and a higher bill, and the surgeon should lay out both options in writing.",
        "Delhi has many surgeons, and a second opinion is easy. Ask each one the same questions, and ask for the plan in writing with the cuts, the scars and the anaesthesia named.",
      ],
    },
    {
      heading: "Sleeping, travelling and keeping the head raised",
      paragraphs: [
        "For the first nights you sleep with the head raised on pillows or a wedge, on your back, with the neck neutral. In a small Delhi flat with a shared room, ask who gives way, and whether a recliner is an option. A car ride needs the head support and a seat belt that does not rub the wrap. Ask the nurse to show how to wear the belt.",
      ],
    },
    {
      heading: "Hair, salons and the neck",
      paragraphs: [
        "Delhi salons are busy, and hair colour, blow-drying and head massage all tilt the neck back or heat the skin behind the ears. After a neck lift the scars sit in that area, and the skin is numb. Ask the surgeon when to return to the salon, and whether a basin wash with the neck tilted back is fine. {pending}",
        "Tell the stylist about the operation. Hot dryers on numb skin can burn without any warning.",
      ],
    },
    {
      heading: "Opinions in a crowded field",
      paragraphs: [
        "With many surgeons to choose from, you will hear different plans for the same neck, from fat removal only to a facelift with the neck. Ask each one to draw the cuts and say where every scar ends.",
        "Ask about the bands, because a plan that ignores them can leave the cords showing. Compare written scope before totals.",
      ],
    },
  ],
};

const nlGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Neck Lift in Gurgaon: Cost, Scars, Recovery",
  h1: "Neck lift in Gurgaon",
  metaDescription: "Neck lift in Gurgaon: sample cost lines, video calls and boardrooms during recovery, turning your head to drive, short stays for out-of-town patients and the road to Delhi.",
  intro: "The sample total for a neck lift in Gurgaon depends on whether the plan treats fat, muscle bands, skin or a facelift as well, and on the facility. No partner facility is confirmed in Gurgaon yet, so no price is shown. Gurgaon patients work in offices where faces appear on screen all day, and many ask how soon they can be seen.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Gurgaon has large hospitals and many smaller units, and some serve visitors from other cities who have a few days to spare. A neck lift needs a team that can respond quickly if the neck swells. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Gurgaon, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "A short stay plan for out-of-town patients", why: "Visitors from other cities have limited days", ask: "How many days must I stay near you before I fly or drive home?" },
      { check: "The neck and the face priced separately", why: "Quotes list the neck and the face together or apart", ask: "Does this price cover fat, muscle, skin and each cut, and is a facelift a separate line?" },
      { check: "A leave certificate that stays vague", why: "Employers ask for notes", ask: "What can the certificate say, and can it avoid naming the operation?" },
    ],
  },
  travel: {
    intro: "Most people who have a neck lift in Gurgaon live in the city or nearby sectors, and some fly in from other cities. After the operation, the issues are who drives and how soon a flight home is fine.",
    airport: "Indira Gandhi International Airport is close to Gurgaon (to be verified). Ask for a seat that supports the head on the ride into the city.",
    station: "Gurgaon railway station, and Delhi stations for long-distance trains (to be verified). Ask for a lower berth or a seat with head support on the train.",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a neck lift alone {pending}",
    metro: "Gurgaon has a metro link and a rapid metro loop. A wrapped neck on a platform is a poor idea, so a cab or a driver is the plan for the first two weeks.",
    roadTimes: [
      { from: "Delhi", time: "45 to 120 min", tip: "The expressway can double the trip at peak hours, so ask for a mid-day review" },
      { from: "Faridabad", time: "60 to 120 min", tip: "From Faridabad, plan the first review for a day you can take off" },
      { from: "Rewari", time: "60 to 100 min", tip: "From Rewari, a written plan lets a local doctor check the neck" },
      { from: "Noida", time: "75 to 150 min", tip: "From Noida, a night in Gurgaon before the review may beat the drive" },
    ],
    privacyNote: "Societies in Gurgaon have guards and visitor logs, and offices have a grapevine. Decide who is told what, and keep the procedure name off messages and invoices that go to an employer.",
    mapCaption: "Roads into Gurgaon from Delhi, Faridabad, Rewari and Noida, no building shown, drawn for a neck lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Gurgaon unit that will do neck lifts, and its emergency cover overnight", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: expressway peak-hour travel time between Delhi and Gurgaon, with source and date, to time the reviews after a neck lift", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether a Gurgaon corporate group policy pays for any part of neck lift work", source: "", asOf: "" },
  ],
  usefulness: "For office workers and executives in Gurgaon who want to know how a neck lift fits video meetings, driving, a client calendar and a flight home, with notes on when the neck can be seen on camera, when to turn the head to drive and how long to stay near the facility.",
  localCopy: [
    "In Gurgaon the camera is the issue, so the plan starts with when your neck can be seen.",
    "Driving needs a turn of the head, and the surgeon sets the date for it.",
    "Executives from other cities need to know how many days to stay near the facility.",
  ],
  localNotes: [
    { heading: "Cameras, meetings and when to be seen", text: "In a Gurgaon office, video calls are routine. Bruising under the chin and a swollen neck show on camera for about two weeks, and a bent neck over a screen pulls on the stitches. Ask the surgeon how many days of leave to plan, and when bruising can be hidden with a collar or make-up. {pending}" },
    { heading: "Driving and the blind spot", text: "Driving in Gurgaon means turning the head to check mirrors and a blind spot, and a stiff, numb neck makes that hard and unsafe. Ask when driving is allowed, who takes you to the first reviews and whether a driver for the first two weeks is wise." },
    { heading: "Flying home", text: "Executives and visitors from other cities often want to fly soon after a neck lift. Cabin pressure and a long sit can swell the neck, and a distant hospital is no help if a blood collection forms. Ask how many days to stay near the facility, and when a flight is fine. {pending}" },
    { heading: "Privacy and the office grapevine", text: "A Gurgaon workplace talks. A medical certificate and a claim form can name the operation. Ask the facility what a note must say, and how the invoice reads. How much you share at work is your choice, and the surgeon still needs your full history." },
  ],
  sections: [
    {
      heading: "A corporate calendar and a healing neck",
      paragraphs: [
        "Gurgaon offices run to targets and quarter ends. A neck lift needs about two weeks away from the camera and from client meetings, and a further stretch of looking and feeling a little off. Plan the date between busy periods, and write your employer's leave rules down before you book. Do not plan an investor presentation or a family photograph in the first months.",
        "Back to the gym comes later, because heavy lifting and strain raise blood pressure and can cause bleeding. Ask for dates for walking, light cardio and weights.",
      ],
    },
    {
      heading: "Insurance, certificates and what an employer sees",
      paragraphs: [
        "Many Gurgaon patients are on group health policies through an employer. A neck lift for appearance is usually outside them, so a claim is unlikely to succeed. Put the question to the insurer in writing, and ask for the answer in writing before you pay. Ask what the leave certificate says. We cannot say what your policy covers. {pending}",
      ],
    },
    {
      heading: "Neck, jawline and the facelift question",
      paragraphs: [
        "Gurgaon patients often see a surgeon after noticing the neck on video calls. Ask whether the problem is fat, bands or skin, and whether the jawline also needs work. Ask the surgeon to show what a neck lift alone would change, and what a combined plan with a facelift adds in scars, recovery and cost. Compare surgeons in Gurgaon and Delhi on the same written scope.",
        "Do not assume a smaller operation is a lesser one. A neck lift with muscle work is a real operation with real risks, and the surgeon should say so plainly.",
      ],
    },
    {
      heading: "Air conditioning on a numb neck",
      paragraphs: [
        "Gurgaon offices and cars run on cold air, and a numb neck does not feel a draft. A cold vent aimed at the neck can leave it stiff by evening. Ask the surgeon how to point the vent, what to wear around the neck and whether heat packs and hot dryers are off limits. {pending}",
        "Sun through a car window can also reach the scars under the chin. Ask about sun cover.",
      ],
    },
    {
      heading: "Where the neck sits in the plan",
      paragraphs: [
        "Many Gurgaon patients first notice the neck on a video call and ask about a neck lift alone. Ask the surgeon to show with a mirror what lifting the neck alone would change at the jaw, and what a combined plan adds. Written scope matters here, because totals differ widely between a neck alone and a face with a neck.",
        "Compare surgeons in Gurgaon and Delhi on the same written scope, and count the road time to each.",
      ],
    },
  ],
};

const nlLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Neck Lift in Lucknow: Cost, Scars, Recovery",
  h1: "Neck lift in Lucknow",
  metaDescription: "Neck lift in Lucknow: sample cost lines, dupatta and hijab clothing during recovery, wedding photographs, winter fog and stays for patients from district towns.",
  intro: "The sample total for a neck lift in Lucknow depends on whether the plan treats fat, muscle bands, skin or a facelift as well, and on the facility. No partner facility is confirmed in Lucknow yet, so no price is shown. Lucknow patients often ask how to cover the neck with a dupatta or scarf during recovery, and how to plan around wedding photographs.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Lucknow has hospitals of many sizes, and a few keep a day-care theatre. For a neck lift, ask what happens at night if the neck swells, and how near to the unit you should sleep. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Lucknow, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Ward and visitor rules", why: "Families from district towns often come in groups", ask: "How many attendants may stay, and what are the visiting hours?" },
      { check: "A night plan for a swollen neck", why: "A guest house far from the unit is a risk if the neck swells", ask: "How near should I sleep to the unit for the first nights?" },
      { check: "A fixed day for the stitch visit", why: "Stitches and wrap are checked in the first week", ask: "Can I be seen on a set day, and who takes a call at night?" },
    ],
  },
  travel: {
    intro: "Lucknow patients come from Barabanki, Sitapur, Hardoi, Raebareli and Unnao, with some from Kanpur. For a neck lift the puzzle is sleeping close enough to the unit for the first nights, since a fast swelling needs quick care.",
    airport: "Chaudhary Charan Singh International Airport, Amausi (to be verified). Ask for a seat that supports the head on the ride into the city.",
    station: "Lucknow Charbagh, and Lucknow Junction (to be verified). Ask for a lower berth or a seat with head support on the train.",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a neck lift alone {pending}",
    metro: "Lucknow's metro runs north to south with stairs at its stations. A wrapped neck on a crowded coach is a poor idea, so plan a cab or a family car for the first visits.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "From Barabanki, a same-day trip to the first review is workable for many" },
      { from: "Sitapur", time: "90 to 150 min", tip: "From Sitapur, a short stay in Lucknow for the first week saves two long rides" },
      { from: "Hardoi", time: "90 to 150 min", tip: "From Hardoi, a written plan lets a doctor near home follow the neck" },
      { from: "Kanpur", time: "90 to 150 min", tip: "From Kanpur, compare options on both sides before committing to review trips" },
    ],
    privacyNote: "A relative's home or a guest house in the city means you need not explain a wrapped neck back home. Ask the unit to keep the procedure name out of messages.",
    mapCaption: "Roads into Lucknow from Barabanki, Sitapur, Hardoi and Kanpur, no building shown, drawn for a neck lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Lucknow unit does neck lifts, and its overnight cover", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Lucknow winter fog and cold by month, from IMD records, for neck care advice", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses within a short drive of the partner unit, with rates", source: "", asOf: "" },
  ],
  usefulness: "For patients from Lucknow and the districts around it who want to know how a neck lift fits dupatta, hijab and scarf wear, wedding photographs, a joint household and a trip back from a district town, with notes on where to stay and who helps at home.",
  localCopy: [
    "A Lucknow plan starts with the dupatta, because it covers the neck and presses on it in the same moment.",
    "Wedding photographs set the calendar here, and a neck wants months, not weeks.",
    "A night near the facility matters more than a night at home if the neck swells.",
  ],
  localNotes: [
    { heading: "Dupatta, hijab and scarf", text: "Many Lucknow wardrobes include a dupatta, a hijab or a shawl that covers the neck. That helps hide bruising, though a tight pin or knot under the chin presses on the scar and the wrap. Ask when a dupatta or hijab is fine, how to wear it loosely and which fabrics are gentle on the scar. {pending}" },
    { heading: "Photographs and weddings", text: "Lucknow families gather for weddings and festivals, and photographs follow. Bruising fades over about two weeks, though swelling and a pink scar last for months. Many surgeons suggest keeping several months between the operation and a big function. The right gap is the surgeon's call. {pending}" },
    { heading: "A night near the facility", text: "A blood collection in the neck needs treatment quickly. If you live in Sitapur, Hardoi or Raebareli, a long road at night is a poor plan. Ask where to sleep for the first nights, and how far it should be from the facility. {tbc}" },
    { heading: "Language in the clinic", text: "Hindi and Urdu-influenced Hindi are common in Lucknow, and English is used in hospital paperwork. Ask for the written plan, the warning signs and the night number in the language you read most easily." },
  ],
  sections: [
    {
      heading: "Winter fog, cold and a numb neck",
      paragraphs: [
        "Lucknow has winter fog and cold mornings. A numb neck cannot tell a hot water bottle or a heater from a pleasant warmth, so keep heat off it. A cold draft on the wrap is a comfort in summer and an annoyance in winter. A cough pulls on the stitches, so ask the surgeon what to do if you catch a winter cold. We make no claim about what the air does to healing.",
      ],
    },
    {
      heading: "Earrings, necklaces and the jaw",
      paragraphs: [
        "Lucknow wardrobes include heavy earrings, jhumkas and choker necklaces. After a neck lift, the skin round the ears and under the chin is numb, and the scars sit close to the ear. A heavy earring pulls on the lobe, and a tight choker presses on the scars. Ask when you can wear each. {pending}",
        "Tell the surgeon if your earlobes are already stretched or torn, because it affects how the cuts are placed.",
      ],
    },
    {
      heading: "Choosing between a neck lift and a facelift",
      paragraphs: [
        "Many Lucknow patients ask whether the neck alone is enough, and a surgeon may say the jawline needs work too. Ask for both options in writing, with the scars, the recovery and the price for each.",
        "Take a second opinion from a surgeon in Lucknow or Kanpur, and compare like with like.",
      ],
    },
    {
      heading: "Photographs, weddings and a visible neck",
      paragraphs: [
        "The neck shows in Lucknow wedding photographs above a choker or a gold necklace. Bruising fades over about two weeks, though swelling and a pink scar under the chin last months. Ask the surgeon for a gap that suits your date, and add a spare month. {pending}",
        "If a family function falls in your recovery week, say so at the first visit.",
      ],
    },
    {
      heading: "Sleeping with the neck neutral",
      paragraphs: [
        "For the first nights you sleep with the head up on pillows or a wedge, and someone should be near enough to hear a call. Ask the nurse which signs matter: fast swelling on one side, trouble swallowing, severe pain.",
        "Visitors tire a recovering person. Agree who may enter the room in the first week.",
      ],
    },
  ],
};

const nlKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Neck Lift in Kanpur: Cost, Scars, Recovery",
  h1: "Neck lift in Kanpur",
  metaDescription: "Neck lift in Kanpur: sample cost lines, helmet use and coolers after neck surgery, summer heat, dust, and travel from Unnao and nearby towns.",
  intro: "The sample total for a neck lift in Kanpur depends on whether the plan treats fat, muscle bands, skin or a facelift as well, and on the facility. No partner facility is confirmed in Kanpur yet, so no price is shown. People in Kanpur plan around helmets, dusty roads, a hot summer and air coolers that blow on the neck.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Kanpur has hospitals and nursing homes of different sizes. For a neck lift, ask whether a doctor stays on site overnight and what happens if the neck swells. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Kanpur, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "A doctor on site overnight", why: "A neck that swells fast needs help within the hour", ask: "Who is on site overnight, and how do I reach them?" },
      { check: "A bed for a combined plan", why: "A neck lift with a facelift often needs a night", ask: "Is a bed free if my plan turns out to need one?" },
      { check: "The same surgeon from exam to review", why: "The one who finds the bands should tighten them", ask: "Will the surgeon I met do the whole operation and see my wrap?" },
    ],
  },
  travel: {
    intro: "Many Kanpur patients come from the city itself or from nearby towns. A helmet strap, a cooler blowing on the throat and a bumpy road all matter after a neck lift, because the neck is wrapped, numb and swollen for days.",
    airport: "Kanpur Airport at Chakeri has limited services (to be verified). Many travellers use Lucknow airport. Ask for a seat that supports the head on the ride into the city.",
    station: "Kanpur Central. Ask for a lower berth or a seat with head support on the train.",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a neck lift alone {pending}",
    metro: "Kanpur's metro covers only part of the city. A cab or a family car with head support is easier than a shared auto, where a jolt strains a fresh neck.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Take the first neck check after the morning rush, when the Unnao approaches are clear" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "From Kanpur Dehat, a wrap change is a small job for a nearby doctor with your written plan" },
      { from: "Fatehpur", time: "90 to 150 min", tip: "From Fatehpur, a night in Kanpur after discharge may beat a long ride" },
      { from: "Lucknow", time: "90 to 150 min", tip: "From Lucknow, compare surgeons on both sides before committing" },
    ],
    privacyNote: "You do not need to explain a wrapped neck to neighbours. Ask the hospital to keep the procedure name out of calls and messages.",
    mapCaption: "Roads into Kanpur from Unnao, Kanpur Dehat, Fatehpur and Lucknow, no building shown, drawn for a neck lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Kanpur unit does neck lifts, and who covers it overnight", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: April to June heat in Kanpur, from IMD records, as it bears on wrap sweat and cooler drafts", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: current Kanpur to Lucknow drive time, as it bears on a swelling-neck plan that needs a second opinion", source: "", asOf: "" },
  ],
  usefulness: "For women and men in Kanpur and nearby towns who want to know how a neck lift fits two-wheeler helmets, air coolers and fans that blow on the neck, a hot summer, dusty roads and a long drive for reviews, with notes on who helps and when to travel.",
  localCopy: [
    "In Kanpur the first plan is the helmet, because riding is how many people get around.",
    "An air cooler or fan on a numb neck is a quiet problem that deserves a rule.",
    "Reviews need a Kanpur doctor you can reach on the day.",
  ],
  localNotes: [
    { heading: "Helmets, scooters and the strap", text: "Many Kanpur people ride a scooter or motorbike and wear a helmet with a chin strap. The strap presses on the scar under the chin, and a jolt strains a healing neck. Ask when you can ride again, when a strap is fine and who will carry you in the meantime. {pending}" },
    { heading: "Air coolers, fans and a numb neck", text: "A Kanpur summer means coolers and fans running day and night. A numb neck does not feel a draft, and a stiff neck can follow a night under a cooler. Ask which position to sleep in, how to point the cooler and what to wear at night. {pending}" },
    { heading: "Heat and sweat under a wrap", text: "Kanpur reaches high temperatures from April to June. A wrap or chin strap traps sweat and rash is common. Ask the surgeon what to wear under it, how many to buy and how to keep the skin dry." },
    { heading: "Unnao and Kanpur Dehat", text: "If you live outside the city, ask for the stitch review to be set on a day you can travel. A written plan with the warning signs and a phone number lets a local doctor check you if you cannot return in time." },
  ],
  sections: [
    {
      heading: "Sleeping with the head raised in a full house",
      paragraphs: [
        "For the first nights you sleep with the head raised on pillows or a wedge, on your back. In a Kanpur house with several people and perhaps one shared room, plan the sleeping arrangement before the date. Someone should be close enough to hear you and take you to the facility if the neck swells fast on one side.",
        "Ask the nurse to show whoever stays how to check the neck, which signs matter and which number to call.",
      ],
    },
    {
      heading: "The wrap in May",
      paragraphs: [
        "A chin strap or neck wrap traps sweat around the throat. In Kanpur from April to June that means rash and an itchy, damp neck. Ask what to wear under the wrap, how many to buy and how to dry it. A cooler room helps, though the draft must not blow straight on the neck. {pending}",
        "Monsoon damp makes the wrap soggy. Ask how to change it on a wet day.",
      ],
    },
    {
      heading: "Who sleeps near you",
      paragraphs: [
        "For the first nights you sleep with the head raised, and someone should be close enough to hear trouble. In a Kanpur house with several adults, pick one person to stay, and ask the nurse to teach them which signs matter.",
        "Decide too who handles visitors. A bandaged neck draws questions, and how much you share is your choice.",
      ],
    },
    {
      heading: "Written plans and second opinions",
      paragraphs: [
        "Hindi and Hinglish are common in Kanpur consultations. Ask for the cuts, the warning signs and the night number in writing in the language you read most easily.",
        "If anyone promises how the neck will look before an examination, ask for the plan in writing and take a second opinion. Bring your blood pressure readings and medicine list.",
      ],
    },
    {
      heading: "Dupattas, collars and what touches the neck",
      paragraphs: [
        "A collared shirt, a dupatta, a muffler in the winter fog or a gold chain all touch the neck, and the scars sit under the chin and near the ears. Ask the surgeon when each is fine. Until then a loose, soft scarf placed over, not pressed on, the wrap hides bruising and keeps the dust off. {pending}",
        "Numb skin does not feel heat, so keep hot water and dryers away from the neck and ears.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 4 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "nl-what", 1, "What is the difference between a neck lift and a facelift?", "A neck lift works below the jaw on bands, fat and loose neck skin. A facelift works on the cheeks and jawline, with cuts around the ear. Many people have both in one plan."),
  faqRow(T, null, "nl-bands", 2, "What are platysma bands?", "They are the edges of a thin neck muscle that show as two vertical cords under the chin. Surgeons can stitch the muscle together, and some doctors soften the bands with injections."),
  faqRow(T, null, "nl-lipo", 3, "Is liposuction alone enough for a double chin?", "If the chin is mostly fat and the skin is firm, it may be. If bands or loose skin show, fat removal alone can leave the neck looking looser. See [liposuction](/liposuction)."),
  faqRow(T, null, "nl-scar", 4, "Where are the scars of a neck lift?", "Under the chin, and often in or behind the ear. Hair and the ear hide some of them. They fade with time, and how much varies."),
  faqRow(T, null, "nl-swelling", 5, "Why is sudden swelling on one side an emergency?", "A blood collection can press on the airway. Call the surgeon at once or go to an emergency department. Ask before surgery where to go and who will take you."),
  faqRow(T, null, "nl-numb", 6, "How long does numbness last?", "Often for months, and the area around the ears and under the chin can feel odd for a long time. The surgeon will tell you what to expect. {pending}"),
  faqRow(T, null, "nl-last", 7, "How long does a neck lift last?", "The neck keeps ageing, and bands and skin can loosen again. How long a result lasts varies, and the surgeon can say what they see in people like you. {pending}"),
  faqRow(T, null, "nl-hi-kharcha", 8, "Neck lift ka kharcha kis par depend karta hai?", "Isse tay hota hai ki sirf charbi hatani hai, ya muscle aur skin dono par kaam hoga, aur facelift saath mein judi hai ya nahi. Anaesthesia aur hospital mein rukna bhi kharche mein judte hain. Dekhein [cost page](/cost/neck-lift)."),
  faqRow(T, null, "nl-hi-rest", 9, "Neck lift ke baad office kab ja sakte hain?", "Aam taur par 2 hafte ke aas paas, lekin yeh surgeon tay karta hai. Neck par sujan aur neel kai din dikhte hain. Video call ke liye surgeon se poochhein. {pending}"),
  faqRow(T, null, "nl-hi-dard", 10, "Neck lift ke baad gardan sunn kyun rehti hai?", "Operation mein chhoti nasein prabhavit hoti hain, isliye gardan aur kaan ke aas paas ki skin kuch mahine sunn reh sakti hai. Surgeon bata denge ki kitna samay lag sakta hai."),

  // ---- Delhi
  faqRow(T, "delhi", "nl-del-helmet", 20, "When can I wear a helmet strap after a neck lift?", "Not for a while, because the strap presses on the scar under the chin. Ask the surgeon for a date, and use a cab or a family car until then. {pending}"),
  faqRow(T, "delhi", "nl-del-night", 21, "Where do I go if my neck swells at night?", "Ask before the operation. You need an answer for where to go, how far it is and who will drive you."),
  faqRow(T, "delhi", "nl-del-smog", 22, "Does Delhi smog matter in the first fortnight?", "We make no claim about what smog does to healing. A cough pulls on the neck, so ask the surgeon what to do for one, and whether to stay indoors on bad days."),
  faqRow(T, "delhi", "nl-del-camera", 23, "When can I be on camera at work?", "Bruising under the chin shows for about two weeks. Ask the surgeon when a call is fine, and whether work from home with the camera off is possible in week one. {pending}"),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "nl-ggn-drive", 20, "When can I drive in Gurgaon?", "Driving needs a turn of the head, and a stiff, numb neck makes that hard. The surgeon sets the date, and someone else should drive you to the first reviews."),
  faqRow(T, "gurgaon", "nl-ggn-fly", 21, "How soon can I fly home?", "Ask the surgeon. Many advise staying near the facility until the first review, because swelling can need quick care. {pending}"),
  faqRow(T, "gurgaon", "nl-ggn-note", 22, "What does a leave certificate say?", "Ask the facility what it can say, and whether it can leave out the name of the operation."),
  faqRow(T, "gurgaon", "nl-ggn-delhi", 23, "Should I compare Gurgaon with Delhi?", "Many people do. Compare the same scope, the same anaesthesia and the same follow-up, with line items in writing."),

  // ---- Lucknow
  faqRow(T, "lucknow", "nl-lko-dupatta", 20, "Can I wear a dupatta or hijab after a neck lift?", "A loose one, once the surgeon agrees. A tight knot or pin under the chin presses on the scar. {pending}"),
  faqRow(T, "lucknow", "nl-lko-wedding", 21, "How far ahead of a wedding should I plan?", "Several months is often advised, because swelling and the scar take time to settle. The surgeon advises for you. {pending}"),
  faqRow(T, "lucknow", "nl-lko-district", 22, "I live in Sitapur or Hardoi. Do I need to stay near the facility?", "Many people stay near it for the first nights and until the first review, because a swelling neck needs quick care. Ask what the surgeon advises."),
  faqRow(T, "lucknow", "nl-lko-fog", 23, "Does winter fog change the plan?", "We make no claim about what air does to healing. A cough pulls on the neck, so ask what to do if you catch a winter cold."),

  // ---- Kanpur
  faqRow(T, "kanpur", "nl-knp-helmet", 20, "When can I ride a scooter and wear a helmet?", "Not for a few weeks, and the strap presses on the scar. The surgeon sets the date. {pending}"),
  faqRow(T, "kanpur", "nl-knp-cooler", 21, "Is a cooler or fan a problem on a numb neck?", "A numb neck does not feel a draft, and a stiff neck can follow. Ask how to sleep, how to point the cooler and what to wear."),
  faqRow(T, "kanpur", "nl-knp-unnao", 22, "I live in Unnao. How do I manage the stitch review?", "Ask the facility to set it on a day you can travel, and for a written plan with warning signs that a local doctor can follow."),
  faqRow(T, "kanpur", "nl-knp-lko", 23, "Should I compare Kanpur with Lucknow?", "Many people do. Compare the same scope and the same follow-up, with line items in writing."),
];

export const neckLift: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Neck Lift: Platysma Bands, Scars, Recovery",
      description: "How a neck lift works, platysma bands, neck lift vs facelift, a week-by-week recovery calendar, risks and what sets the price. Results vary.",
      cityTitle: "Neck Lift in {city}: Cost, Scars, Recovery",
    },
    content: neckLiftContent,
    display: neckLiftDisplay,
    deskWork: "About 2 weeks, to be confirmed by the reviewer",
    costPage: neckCostPage,
    costFactors: neckCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: neckCosts,
  faqs,
  cityPages: [nlDelhi, nlGurgaon, nlLucknow, nlKanpur],
};
