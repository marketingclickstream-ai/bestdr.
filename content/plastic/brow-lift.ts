import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// brow-lift: hub, national cost page, cost lines, FAQs and four city pages (Delhi, Gurgaon, Lucknow, Kanpur).
// Rules applied: no outcome promise, no counts, no named facility or doctor, no figure for price.
// Promoted from the cost-only file in release 5. Sample data / To be confirmed on every price line.

const BROW = "brow-lift";

const browCosts: CostLine[] = [
  line(BROW, 1, "Consultation and examination", "The surgeon and the facility"),
  line(BROW, 2, "Endoscopic brow lift, usual total", "Cuts in the hairline and operating time"),
  line(BROW, 3, "Temporal (side) brow lift, usual total", "Extent of the lift"),
  line(BROW, 4, "Open brow lift (hairline or forehead cut), usual total", "Scar position and skin removed"),
  line(BROW, 5, "Add-on: upper eyelid surgery", "Whether done in the same sitting"),
  line(BROW, 6, "Dressings and follow-up visits", "Ask in writing before you book"),
];

const browCostPage: NationalCostPage = {
  seoTitle: "Brow Lift Cost in India: Method, Scar and Total Bill",
  metaDescription: "How brow lift cost is built: endoscopic, temporal or open method, hairline, eyelid surgery in the same sitting and anaesthesia. A range appears only with a date and a source.",
  h1: "Brow lift cost in India",
  answer: "A brow lift raises a low or drooping brow, and the total depends on the method (endoscopic, side or open), where the cuts sit, whether eyelid surgery is added and the anaesthesia. No amount is shown yet. A range arrives only with dated, sourced quotes.",
  unit: "total",
  rangeHeading: "Sample totals by method",
  rangeCaption: "Rows show alternatives, and no row adds to another.",
  planner: {
    heading: "Check whether the brow is really the problem",
    formula: "Total = surgeon + anaesthesia + facility + (endoscopic, side or open method) + eyelid surgery if added + follow-up",
    steps: [
      "Ask whether a low brow, loose upper lid skin or both explain the heavy look.",
      "Ask which method the surgeon plans and where the cuts sit.",
      "Ask whether eyelid surgery is in the same quote, and as a separate line.",
      "Ask what happens to the hairline and the forehead height.",
      "Ask which anaesthesia is planned.",
    ],
  },
  extraSections: [
    {
      id: "method-by-forehead",
      heading: "Method, hairline and forehead: a decision table",
      tocLabel: "Method and hairline",
      lead: "The method depends on the hairline, the height of the forehead and how much lift is planned. A surgeon decides. {pending}",
      table: {
        caption: "General differences between methods.",
        head: ["Method", "Where the cuts sit", "Often considered when", "What to ask"],
        rows: [
          ["Endoscopic", "Small cuts behind the hairline, with a thin camera to guide the lift", "A moderate lift, with a normal or low hairline", "Will the lift hold, and how are the fixing points handled?"],
          ["Temporal (side)", "Cuts at the temples, lifting the outer brow", "A drooping outer brow with a normal inner brow", "Does lifting only the outer brow suit my face?"],
          ["Open, hairline", "A cut along the hairline", "A high forehead where lowering the hairline may be wanted, or a large lift", "How will the scar look when my hair is tied back?"],
          ["Open, forehead crease", "A cut along a forehead crease", "A very high hairline in selected cases", "Can the scar be hidden in a natural crease?"],
          ["With eyelid surgery", "The above plus a cut in the upper eyelid crease", "Both a low brow and loose lid skin", "Is the brow or the lid more responsible for the heavy look?"],
        ],
      },
    },
    {
      id: "hair-and-feeling",
      heading: "Hair, feeling and movement",
      tocLabel: "Hair and feeling",
      paragraphs: [
        "A cut in or near the hairline can lead to a patch of thin hair or numbness of the scalp or forehead for weeks or longer. Ask the surgeon about the chance of hair loss at the scar and what is advised if it happens. People with a receding hairline or thin hair should say so at the first visit.",
        "Nerves that move the forehead run near the surgery. Weakness is uncommon and usually temporary, and the surgeon should explain how they protect those nerves. Ask for a clear answer. {pending}",
      ],
    },
    {
      id: "with-eyelids",
      heading: "Brow lift with or without eyelid surgery",
      tocLabel: "With eyelid surgery",
      paragraphs: [
        "A low brow pushes skin down onto the upper lid, so people sometimes have upper eyelid surgery and then still feel heavy-lidded. A surgeon who plans both can decide how to divide the work. Ask whether the brow lift should come first, and whether the lid skin to remove is then smaller. See the [blepharoplasty hub](/blepharoplasty) for the eyelid operation itself.",
      ],
    },
  ],
  factors: [
    { factor: "Method", why: "Endoscopic, side and open methods differ in time, equipment and scar position." },
    { factor: "Scar position", why: "A cut along the hairline or forehead crease changes how much skin is removed and the operating time." },
    { factor: "Eyelid surgery in the same sitting", why: "It is often priced as its own line, and it may reduce the lid skin to be removed." },
    { factor: "Anaesthesia", why: "Local with sedation and general anaesthesia are priced differently." },
    { factor: "Facility and stay", why: "A day-care unit and a hospital price the theatre and room differently." },
    { factor: "Surgeon and team", why: "Training and experience affect the fee, and we do not rank surgeons." },
    { factor: "Follow-up", why: "Review visits and dressings may be separate lines." },
    { factor: "Where it is done", why: "Facility type and local costs change the fee." },
  ],
  notIncluded: [
    "Upper eyelid surgery, if added",
    "A facelift or neck lift, if added",
    "Tests before the operation",
    "Medicines after discharge",
    "A touch-up, if advised",
    "Follow-up visits beyond those in the plan",
    "GST, if shown separately",
    "Time off, and any wig or hair cover you choose while the scalp heals",
  ],
  compareQuotes: [
    "Ask each surgeon which method is planned and where the cuts sit.",
    "Compare totals for the same method and the same anaesthesia.",
    "Ask who will do the operation. Registration can be checked on the public register.",
    "Ask whether eyelid surgery is separate and what it adds.",
    "Hold payment until a surgeon has checked your forehead and hairline.",
  ],
  insurance: "A brow lift for appearance is usually not covered by health policies. When a low brow reduces your view, a plan may be treated differently, so check your policy wording and ask your insurer in writing.",
  payment: "Payment plans come from lenders and facilities, and none are shown. How GST is billed is to be confirmed. {tbc}",
  method: "No brow lift price appears yet. Each future line will state its source type, the number of dated quotes and the month they were collected. A range needs at least three dated quotes from separate sources before the pending label comes off. We use nothing from other websites.",
  faqs: [
    { q: "What decides the cost of a brow lift?", a: "The method, the position of the cuts, whether eyelid surgery is added, the anaesthesia and the facility." },
    { q: "Is a brow lift the same as an eyelid operation?", a: "No. A brow lift raises the brow. Eyelid surgery removes lid skin or fat. Some people need both, and a surgeon decides." },
    { q: "Where are the scars?", a: "Behind the hairline for endoscopic methods, at the temples for a side lift and along the hairline or a forehead crease for open methods. They fade over months." },
    { q: "Could I lose hair?", a: "Thin hair at the scar is possible. Ask the surgeon how likely it is for your hairline and what is advised." },
    { q: "Does insurance cover it?", a: "Usually not for appearance. If a low brow reduces your view, it may be treated differently. Check the policy and put the question to your insurer in writing." },
    { q: "How long is recovery?", a: "Many people return to desk work after one to two weeks, with swelling and bruising around the eyes. A surgeon sets yours. {pending}" },
  ],
  sources: [NMC_SOURCE],
};

const T = BROW;

// ------------------------------------------------------------------ hub
// TODO-VERIFY: every day and week range, the dressing period, the stay and the method and hairline descriptions are general statements for the
// plastic surgeon reviewer to confirm or replace. Marked {pending} where shown.

export const browLiftDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What a brow lift changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar for a brow lift, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/brow-lift#risks",
  priceLabel: "Brow lift, usual total bill",
  priceLinkText: "Methods and eyelid add-ons",
  costMode: "options",
  costHeading: "What a brow lift costs, by method",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Endoscopic, temporal and open brow lift",
    techniquesCaption: "Plain differences between the methods. A surgeon decides which fits your brow, forehead height and hairline.",
    tocTechniques: "Types of brow lift",
  },
  tocLabels: { surgery: "What it changes", choices: "Methods and situations" },
};

export const browLiftContent: TreatmentContent = {
  dek: "A brow lift raises a low or drooping eyebrow and can soften deep forehead lines, through small cuts behind the hairline, at the temples or along the hairline. It does not remove loose upper eyelid skin. The [cost](/cost/brow-lift) follows the method and whether eyelid surgery is added. A plastic surgeon decides who it suits, and desk work often resumes after one to two weeks {pending}.",

  shortAnswers: [
    { q: "What does it change?", a: "The height and shape of the brow, and some forehead lines. It leaves loose upper eyelid skin alone unless that is added.", href: "#surgery", linkText: "What it changes" },
    { q: "Brow or eyelid?", a: "A low brow can make the upper lid look heavy. Lid surgery alone can sometimes lower the brow further.", href: "#with-blepharoplasty", linkText: "Brow lift and blepharoplasty" },
    { q: "What about the hairline?", a: "The method depends on your hairline and forehead height. Some methods raise the hairline and some leave it.", href: "#forehead-types", linkText: "Forehead types" },
    { q: "How long is recovery?", a: "A head dressing for a day or two, swelling and bruising for about two weeks and numbness that fades over months {pending}.", href: "#recovery", linkText: "The weekly calendar" },
  ],

  operation: {
    lead: "A brow lift is an operation under local anaesthesia with sedation or under general anaesthesia. The surgeon makes small cuts behind the hairline, at the temples or along the hairline, frees the brow from the bone, lifts it to a new position and fixes it there. A surgeon decides whether it suits you.",
    body: "The scars sit in the scalp or at the hairline, where hair covers most of them. They stay for life and fade over months, and how far they fade varies. A brow lift changes the height of the brow. It does not change the shape of the eye, the skin of the upper lid or the colour of the skin. Read how it relates to [blepharoplasty](/blepharoplasty), the injection options on the [botulinum toxin page](/botulinum-toxin-injections) and the [rhinoplasty](/rhinoplasty) page when the whole face is under review.",
    caption: "The brow, the forehead and the cut lines a surgeon plans behind the hairline or along it.",
    ask: "Is my heavy look from the brow, the lid or both, and which does your plan treat?",
    how: [
      "Consultation: the surgeon looks at the brow with the muscles relaxed and while you raise them, measures forehead height, and checks the hairline and any asymmetry.",
      "Fitness check: blood tests and an anaesthesia assessment. Smoking, blood pressure and blood thinners are reviewed.",
      "Marking: while you sit upright, the surgeon marks the planned cuts and the new height of the brow.",
      "Anaesthesia: local anaesthesia with sedation, or general anaesthesia. The anaesthetist explains the plan.",
      "Operation: through small cuts, or one cut along the hairline, the brow is released, lifted and fixed. Forehead muscles that pull the brow down may be weakened.",
      "Closure and dressing: the cuts are closed with stitches or clips, and a light head dressing is applied. A drain is rare.",
      "Stay: many people go home the same day, and some stay a night. The surgeon decides {pending}.",
    ],
    whoItSuits: [
      { term: "A low or drooping brow", text: "Adults whose brow sits low, often at the outer end, so the upper lid looks heavy or the face looks tired." },
      { term: "Deep forehead lines", text: "People whose lines come from raising the brow to lift a heavy lid, and who understand a lift can soften them without erasing them." },
      { term: "A forehead and hairline that fit the method", text: "People whose hairline, forehead height and hair thickness suit the method the surgeon has in mind." },
      { term: "Health in order", text: "People who do not smoke, whose blood pressure is controlled, and who can rest with the head raised for a few days." },
    ],
  },

  techniques: {
    lead: "Names vary between clinics. Ask where each cut sits, how the brow is fixed and what happens to the hairline in the quote you are given.",
    rows: [
      { name: "Endoscopic brow lift", how: "Small cuts behind the hairline, with a thin camera to free and lift the brow", often: "A moderate lift in someone with a normal or low hairline and enough hair to hide the cuts", ask: "How is the brow fixed, and will the lift hold?" },
      { name: "Temporal (lateral) brow lift", how: "Short cuts at the temples lift the outer end of the brow", often: "An outer brow that droops while the inner brow sits well", ask: "Will lifting only the outer brow look natural on my face?" },
      { name: "Open brow lift at the hairline", how: "A cut along the front of the hairline, with the forehead skin lifted and trimmed", often: "A high forehead where lowering the hairline is wanted, or a large lift", ask: "How will the scar look when I tie my hair back?" },
      { name: "Open brow lift behind the hairline", how: "A cut across the top of the head, behind the hairline", often: "A normal hairline where a larger lift is wanted, in people with thick hair", ask: "How much hair near the cut may thin, and will the hairline rise?" },
    ],
    note: "A heavy upper lid can come from loose skin as well as a low brow. See the [blepharoplasty page](/blepharoplasty).",
  },

  extraSections: [
    {
      id: "forehead-types",
      heading: "Forehead types, hairline and which method fits",
      tocLabel: "Forehead types",
      lead: "The same operation does not suit every forehead. A surgeon measures from the brow to the hairline and checks the hair. The table lists what surgeons usually weigh. {pending}",
      table: {
        caption: "General guide. A surgeon examines your face first.",
        head: ["Your forehead and hairline", "What a surgeon usually considers", "Ask"],
        rows: [
          ["Normal height, thick hair", "An endoscopic lift, or a cut behind the hairline", "Which method hides the scars well in my hair?"],
          ["High forehead", "A cut along the hairline can lower it a little, or a method that does not raise it further", "Will my hairline move up or down, and by how much?"],
          ["Low hairline", "A method that does not lower it further, usually behind the hairline", "Will my forehead look smaller?"],
          ["Receding or thin hair", "Cuts that avoid thin areas, and care about scar visibility", "Where will the scar be, and will I see it?"],
          ["Droopy outer brow only", "A temporal lift, sometimes with a small lift of the whole brow", "Will lifting the outer end make me look surprised?"],
          ["Bald or shaved head", "A cut in a forehead crease or along the hairline, in selected cases", "How will the scar show when my head is bare?"],
        ],
      },
    },
    {
      id: "with-blepharoplasty",
      heading: "Brow lift and blepharoplasty: which comes first",
      tocLabel: "Brow lift and blepharoplasty",
      paragraphs: [
        "The upper eyelid and the brow sit close together, and a low brow can push the lid skin down. If a surgeon removes lid skin without lifting a low brow, the brow can sit even lower afterwards. If the brow is lifted and the lid skin is also loose, the lid may still look heavy. The two operations need to be planned together, even when only one is done now.",
        "Ask the surgeon to hold the brow up with a finger and show how the lid looks. That simple test tells you how much of the heavy look comes from the brow. A combined plan adds a scar in the lid crease and some recovery time, and the bill usually lists each part. {pending}",
      ],
    },
    {
      id: "hair-and-feeling",
      heading: "Hair, feeling and movement of the forehead",
      tocLabel: "Hair and feeling",
      paragraphs: [
        "A cut in or near the hairline can leave a patch of thin hair or numbness of the scalp and forehead for weeks or longer. Itching as feeling returns is common. Ask what the surgeon advises for hair thinning at the scar, and say at the first visit if your hair is thin or receding.",
        "The nerve that raises the brow runs near the area of surgery. Weakness is uncommon and usually temporary. Ask how the surgeon protects the nerve, and what happens if the brow does not move on one side. {pending}",
        "Some people notice raised eyebrows or a surprised look after a lift, especially if the outer brow is lifted too far. Ask the surgeon to show on your face how high the new brow will sit.",
      ],
    },
    {
      id: "non-surgical",
      heading: "When the brow is lifted without surgery",
      tocLabel: "Non-surgical options",
      paragraphs: [
        "Some doctors use botulinum toxin to relax muscles that pull the brow down, which can raise the outer brow a little. The effect is mild and temporary, and it needs repeat visits. The skin team's [botulinum toxin page](/botulinum-toxin-injections) explains the injection and its limits, and the [anti-ageing page](/anti-aging-treatment) covers skin options. A surgeon can say honestly whether an injection could meet your goal, or whether only an operation will.",
      ],
    },
    {
      id: "anaesthesia",
      heading: "Anaesthesia in general terms",
      tocLabel: "Anaesthesia",
      paragraphs: [
        "A brow lift is done under local anaesthesia with sedation, where the area is numbed and you are drowsy, or under general anaesthesia, where you are asleep. The surgeon and the anaesthetist decide which suits the method and your health. A combined operation with eyelids more often uses general anaesthesia.",
        "Tell the anaesthetist about every medicine, past reactions, snoring or sleep apnoea and your last meal. Ask who stays with you until you are awake and how nausea is managed.",
      ],
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Is my heavy look from the brow, the lid or both?",
        "Which method do you advise for my forehead and hairline, and why?",
        "Where will every scar sit, and what happens to my hairline?",
        "Will you show me on my face how high the new brow will sit?",
        "How do you protect the nerve that raises the brow?",
        "Local with sedation or general anaesthesia, and who gives it?",
        "How long is the dressing worn, and when can I wash my hair and apply oil or colour?",
        "What does a touch-up cost, and when do you advise it?",
      ],
    },
    {
      id: "price-drivers",
      heading: "What moves the price",
      tocLabel: "Price drivers",
      lead: "No price is shown yet. These are the lines that change a quote.",
      bullets: [
        "The method and the operating time.",
        "Eyelid surgery added in the same sitting.",
        "Local with sedation or general anaesthesia.",
        "Day care or a night in hospital.",
        "Dressings and the number of reviews.",
      ],
      note: { label: "Next", text: "Read the [brow lift cost page](/cost/brow-lift) for the line-by-line quote checker." },
    },
  ],

  recovery: {
    lead: "Recovery looks like this for most people, though your surgeon sets your own plan. The days and weeks below are general figures that the plastic surgeon reviewer will confirm or replace. {pending}",
    body: "Expect swelling and bruising of the forehead and around the eyes, tightness of the scalp, numbness and itching. Sleep with your head raised, avoid pulling at the scalp and keep the dressing dry.",
    highlights: [
      { pre: "about", big: "1 to 2 weeks", text: "Before stitches or clips are usually removed and many return to desk work" },
      { pre: "about", big: "2 weeks", text: "Before bruising fades enough for most social settings" },
      { pre: "months", big: "6 to 12", text: "Numbness fades, swelling settles and the scars mature" },
    ],
    timeline: [
      { when: "Day 0 to 2", notice: "Drowsiness, a head dressing, a tight forehead and puffy eyes", doThis: "Rest with the head raised on pillows. Cold compresses as advised. Do not rub the forehead or scalp." },
      { when: "Day 3 to 7", notice: "Bruising spreads to the eyelids and cheeks, itching and numbness", doThis: "Short walks. Keep the head raised in bed. Attend the first review, where the dressing may come off." },
      { when: "Week 2", notice: "Stitches or clips out. Bruising fades. Swelling remains, worst in the morning", doThis: "Return to desk work if the surgeon agrees. Ask when you can wash your hair and use oil." },
      { when: "Week 3 to 4", notice: "Most swelling down. The forehead feels odd or tight", doThis: "Ask about hair colour, salon visits and threading. Keep sun off the scalp scars." },
      { when: "Week 6", notice: "The brow looks more settled. Numbness and itching continue", doThis: "Ask about exercise and swimming. Review visit." },
      { when: "Month 3 to 4", notice: "Swelling mostly down. Feeling returns slowly", doThis: "Gradual return to exercise. Scar care as advised." },
      { when: "Month 6 to 12", notice: "Numbness fades and the scars soften", doThis: "Final review. Discuss any touch-up only after the brow has settled." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 6"],
      rows: [
        { label: "Desk work", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Washing hair", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Hair colour or oil", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Helmet or tight cap", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Gym or strenuous work", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. Swelling, bruising and numbness vary with the method, whether eyelid surgery was added and your health. Keep weddings, travel and photographs well clear.",
  },

  risks: {
    lead: "Every operation carries risk. The ten below come up most often, with a plain description and a question for each. Your surgeon will go through the full list for you.",
    rows: [
      { risk: "Forehead nerve weakness", means: "The nerve that raises the brow can be bruised, so one brow does not move for a while. It is uncommon and usually settles.", ask: "How do you protect the nerve, and what is the plan if it is weak?" },
      { risk: "Numbness and itching", means: "The forehead and scalp can feel numb or itchy for months, and sometimes longer.", ask: "How long does it usually last?" },
      { risk: "Hair thinning at the scar", means: "Hair near the cut can thin or fall, often temporarily and sometimes for good.", ask: "How do you place the cut to protect the hair, and what is the plan if hair thins?" },
      { risk: "Visible or wide scars", means: "A scar at the hairline can be wide, raised or visible, more so with short hair.", ask: "Where will my scars sit, and how will they show when my hair is tied back?" },
      { risk: "Asymmetry", means: "The two brows may sit at different heights.", ask: "Which differences are normal, and what is the plan if one persists?" },
      { risk: "A surprised look", means: "A brow lifted too high or too far at the outer end can look startled.", ask: "Will you show me on my face how high the new brow will sit?" },
      { risk: "Bleeding and bruising", means: "Blood collecting under the skin of the forehead or scalp, sometimes needing a return to theatre.", ask: "What do you do if I bleed, and where would I be treated?" },
      { risk: "Infection", means: "Redness, heat, pus or fever at the cuts.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "The brow dropping again", means: "The brow can slip back down over time, and ageing continues.", ask: "How long does the lift usually hold in someone like me?" },
      { risk: "Anaesthesia risks", means: "Nausea, breathing and heart events, higher with some illnesses.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your surgeon at once for fever, spreading redness or heat, pus, severe pain, a fast-growing swelling on one side, sudden loss of vision or new double vision. If your surgeon is unreachable, go to an emergency department at once.",
    wait: [
      "You smoke or use nicotine and have not stopped as advised",
      "Your blood pressure is uncontrolled",
      "You take blood thinners that have not been reviewed",
      "Your hair is thinning fast and the cause is not known",
      "You have an active scalp infection or rash",
      "Your heavy look comes mainly from loose lid skin, and a lid operation may be the better step",
      "You expect the operation to remove all forehead lines",
      "You cannot rest with the head raised and arrange help for several days",
    ],
    tell: [
      "All medicines, supplements and blood thinners",
      "Blood pressure, diabetes, thyroid, heart or bleeding conditions",
      "Smoking, nicotine and alcohol",
      "Past eyelid, brow or scalp surgery and injections",
      "Hair loss, hair treatments and hair transplant",
      "Keloids or wide scars in you or your family",
    ],
  },

  patientQuestions: [
    { q: "Which method suits my forehead?", href: "#forehead-types", linkText: "Read: forehead types" },
    { q: "Brow lift or eyelid surgery?", href: "#with-blepharoplasty", linkText: "Read: brow lift and blepharoplasty" },
    { q: "Will my hair thin?", href: "#hair-and-feeling", linkText: "Read: hair and feeling" },
    { q: "Can an injection do it?", href: "#non-surgical", linkText: "Read: non-surgical options" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
    { q: "What do I ask the surgeon?", href: "#questions", linkText: "Read: questions to ask" },
  ],

  quoteProcess: [
    { title: "A coordinator takes your first call", text: "Phone or WhatsApp. Tell them your town and your questions. Nobody should push you to book on this call." },
    { title: "A surgeon examines your face", text: "In person, with the muscles relaxed and raised. Photos give a first view, but the method is decided at the examination." },
    { title: "The plan arrives in writing", text: "It names the method, the cuts, whether eyelid surgery is included, and lists the surgeon, the facility and the price." },
    { title: "You take your time", text: "Put two plans side by side for the same method and the same stay. No package is paid before the examination." },
    { title: "Care after the operation", text: "A call after discharge, reviews for dressing and stitches, and visits that continue over months." },
  ],

  quoteChecks: [
    "name the method and say where each cut sits?",
    "say what happens to the hairline?",
    "show eyelid surgery as its own line if planned?",
    "name the anaesthesia and who gives it?",
    "say whether day care or a night in hospital is included?",
    "explain what follow-up is covered and what happens if a touch-up is needed?",
  ],

  extras: [
    "Eyelid surgery, if added",
    "A second dressing or head band",
    "Blood tests and the anaesthesia fitness check",
    "Medicines after discharge",
    "A touch-up for asymmetry or scars",
    "GST, if shown separately",
    "Extra nights in hospital",
    "Help at home, and your time off work",
  ],
  insurance:
    "Insurance. A brow lift for appearance is usually not covered by health policies. In rare cases, a brow so low that it blocks the field of vision may be treated differently, so read your policy wording and put the question to your insurer in writing before you book. Cashless approval is never promised here.",
  payment:
    "Payment. Facilities and lenders set their own payment methods and instalments, and none are listed here. Keep your money back until you have been examined. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "Medical review is pending. A reviewer name, qualification and date will appear once a registered plastic surgeon signs off.",
    "The day and week ranges, dressing period, stay and method descriptions are general and await the reviewer.",
    "No satisfaction or complication figure appears, because none has been verified.",
    "Insurance and payment wording is general and still to be confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all cities): road times, station and airport names, metro and expressway status, stays and follow-up arrangements are
// general and must be checked against the partner facility and a dated public source before any page leaves noindex.

const blDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Brow Lift in Delhi: Cost, Methods, Recovery",
  h1: "Brow lift in Delhi",
  metaDescription: "Brow lift in Delhi: sample cost lines, method and hairline questions, kajal and make-up, glasses and helmets during recovery, smog and stays for patients from the NCR.",
  intro: "The sample total for a brow lift in Delhi depends on the method, whether eyelid surgery is added and the facility. No partner facility is confirmed in Delhi yet, so no price is shown. Delhi patients plan around glasses, helmets, eye make-up, salon routines and a dry, smoggy winter.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Delhi has hospitals and day-care units of every size. For a brow lift the key facts are the method, the hairline plan and whether the lids are part of it. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Delhi, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Cuts drawn on the scalp", why: "The place of each scar decides how visible it is", ask: "Will you draw each cut on my scalp and show it to me in a mirror?" },
      { check: "A bed or same-day discharge", why: "A helper and a short ride are assumed for day care", ask: "Which is in my quote, and what does a night cost?" },
      { check: "The brow and lids priced apart", why: "Many quotes bundle them", ask: "What does each part cost, and what happens if I do only one?" },
    ],
  },
  travel: {
    intro: "Delhi patients come from Noida, Ghaziabad, Faridabad and Gurgaon, and many from other states. After a brow lift the problems are how to cover a bruised forehead on the way home and how to keep the head still on a long ride.",
    airport: "Indira Gandhi International Airport (to be verified). Some travellers come in by road or rail from other states. Keep the forehead covered from glare in transit once the surgeon agrees.",
    station: "New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar (to be verified). Pick a window seat with a shade for the forehead, and avoid a bump to the head.",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a brow lift {pending}",
    metro: "Delhi's metro is wide, and a head dressing or bruised eyes draw stares in a packed coach, where a bump to the head hurts. A cab or a family car is the plan for the first visits.",
    roadTimes: [
      { from: "Noida", time: "45 to 120 min", tip: "Book the stitch review for a quiet hour, since a head dressing and a crowded car park are a poor mix" },
      { from: "Ghaziabad", time: "45 to 120 min", tip: "From Ghaziabad, sit in the back with the head supported and the sun shaded" },
      { from: "Faridabad", time: "45 to 100 min", tip: "From Faridabad, ask whether stitches can come out at a clinic nearer home" },
      { from: "Gurgaon", time: "45 to 120 min", tip: "From Gurgaon, see a local surgeon first and travel only for the review" },
    ],
    privacyNote: "A guest house or a relative's flat in Delhi hides bruised eyes from neighbours. Ask the unit to keep the procedure name out of calls and messages.",
    mapCaption: "Roads into Delhi from the NCR and other states, no building shown, drawn for a brow lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Delhi unit that will do brow lifts, and whether it discharges the same day", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi winter smog and eye irritation reports by month (CPCB, with station and date)", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses within a short drive of the partner unit, with rates", source: "", asOf: "" },
  ],
  usefulness: "For people in Delhi and the NCR who want to know how a brow lift fits glasses and helmets, eye make-up and the bindi, salon colour and threading habits, and smog days, with notes on hairline cuts, getting home and when to be seen in public.",
  localCopy: [
    "In Delhi the daily kit of glasses, helmet, kajal and bindi decides the first questions.",
    "The salon is part of life here, so the dates for hair colour and threading need an answer.",
    "Winter smog and bruised eyes call for a plan for drops and indoors.",
  ],
  localNotes: [
    { heading: "Glasses and helmets", text: "Glasses rest on the nose and brow, and a helmet presses on the scalp where the cuts sit. Ask when you can wear each, and which frames are gentle on the brow in the meantime. A scooter ride waits until the surgeon agrees. {pending}" },
    { heading: "Kajal, eye make-up and the bindi", text: "Eye make-up and a bindi sit close to the area of bruising and numbness. Ask when you can use them, and when a brand-new product is fine on healing skin. A numb forehead cannot feel an allergic reaction early, so patch test before you use anything new." },
    { heading: "Salon colour, oiling and threading", text: "Delhi salon visits are routine: hair colour, oil head massages, and threading or waxing of the brows. All of them pull on the scalp or the brow. Ask the surgeon for a date for each, and tell your salon about the operation when you return. {pending}" },
    { heading: "Winter smog and gritty eyes", text: "Delhi winters bring days of heavy smog and dry, gritty eyes. A brow lift can leave the eyes a little dry. We make no claim about what air does to healing. Ask which drops to use and whether to stay indoors on bad days." },
  ],
  sections: [
    {
      heading: "Choosing a method in a city of many opinions",
      paragraphs: [
        "Delhi has many surgeons, and each may suggest a different method for the same forehead. That is normal. The method follows your hairline, forehead height, hair thickness and how much lift is wanted. Ask each surgeon to explain why the method suits you, and to show on your face where the new brow will sit.",
        "Ask for the plan in writing, with the cuts, the hairline and the anaesthesia named. Do not compare totals until the methods match.",
      ],
    },
    {
      heading: "Hair, parting and who sees the scar",
      paragraphs: [
        "Many Delhi people change the parting, tie hair back or wear short hair, and each changes how a hairline scar shows. Men with short or thinning hair see a scar more easily, and a receding hairline limits the options. Say at the consultation how you wear your hair now and how you may wear it in future. Ask the surgeon to point to where each scar will sit.",
        "If you have had a hair transplant, or plan one, tell the surgeon, because scalp cuts and grafts affect each other. See the [hair transplant page](/hair-transplant).",
      ],
    },
    {
      heading: "Heat, humidity and the head dressing",
      paragraphs: [
        "A head dressing in a Delhi June is hot, and sweat on the scalp can irritate the cuts. In the monsoon, damp makes dressings wet. In winter, a cap over a healing scalp is a comfort, though a tight cap presses on the cuts. Ask what to wear on the head in each season and when you can wash your hair. The surgeon sets the date on medical grounds, and the season is a fair question.",
      ],
    },
    {
      heading: "Weddings, photographs and a face that looks different",
      paragraphs: [
        "The wedding calendar in Delhi runs from autumn to winter, and the forehead is the first thing in a close-up. Bruising fades over about two weeks, and swelling and the scars last for months. Many surgeons suggest keeping several months between the operation and a function. People around you may say the face looks different. Think beforehand about how you will answer. {pending}",
      ],
    },
    {
      heading: "Plans from different surgeons for one forehead",
      paragraphs: [
        "In a city with many surgeons, one may suggest a short temporal lift, another an endoscopic lift and a third a hairline cut. Ask each why, where the scars sit and what each does to the hairline.",
        "Take photographs of your own face with the brow held up by a finger, and show every surgeon the same pictures.",
      ],
    },
  ],
};

const blGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Brow Lift in Gurgaon: Cost, Methods, Recovery",
  h1: "Brow lift in Gurgaon",
  metaDescription: "Brow lift in Gurgaon: sample cost lines, screens and glasses, receding hairlines in men, working from home during recovery, corporate cover and the road to Delhi.",
  intro: "The sample total for a brow lift in Gurgaon depends on the method, whether eyelid surgery is added and the facility. No partner facility is confirmed in Gurgaon yet, so no price is shown. Gurgaon patients spend long hours on screens, and many are men and women in their forties who ask about a receding hairline and a tired look.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Gurgaon has large hospitals and many smaller units. For a brow lift the central facts are the method, the hairline and whether the lids are part of it, and a long list of services matters less. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Gurgaon, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "A plan for a receding hairline", why: "Hairline cuts show on short or thin hair", ask: "Which method hides my scar on my usual haircut, and where will it sit?" },
      { check: "Evening stitch visits", why: "Working people cannot always attend by day", ask: "Can the stitch visit be after office hours or on a Saturday?" },
      { check: "Brow and lids on separate lines", why: "Quotes may give one price for both", ask: "What does each part cost, and what happens if I do only one?" },
    ],
  },
  travel: {
    intro: "Most people who have a brow lift in Gurgaon live in the city or nearby sectors, and many expect to drive. After the operation the questions are who drives home and how soon you can sit in front of a screen.",
    airport: "Indira Gandhi International Airport is close to Gurgaon (to be verified). Keep the forehead covered from glare in transit once the surgeon agrees.",
    station: "Gurgaon railway station, and Delhi stations for long-distance trains (to be verified). Pick a window seat with a shade for the forehead, and avoid a bump to the head.",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a brow lift {pending}",
    metro: "Gurgaon has a metro link and a rapid metro loop. A cab or a driver is easier than a platform crowd for a person with a head dressing and bruised eyes.",
    roadTimes: [
      { from: "Delhi", time: "45 to 120 min", tip: "Ask for a late-morning stitch review, after the worst of the expressway queues" },
      { from: "Faridabad", time: "60 to 120 min", tip: "From Faridabad, pick a day when you do not need to be on a call afterwards" },
      { from: "Rewari", time: "60 to 100 min", tip: "From Rewari, a letter with the method and cuts helps a local doctor remove stitches" },
      { from: "Noida", time: "75 to 150 min", tip: "From Noida, stay a night in Gurgaon if the review is early" },
    ],
    privacyNote: "Societies in Gurgaon have guards and visitor logs, and workplaces have a grapevine. Decide who is told what, and keep the procedure name off messages and invoices.",
    mapCaption: "Roads into Gurgaon from Delhi, Faridabad, Rewari and Noida, no building shown, drawn for a brow lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: the Gurgaon unit that will do brow lifts, and its review hours", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: expressway peak-hour travel time between Delhi and Gurgaon, with source and date, to time the reviews after a brow lift", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether a Gurgaon corporate group policy pays for any part of brow lift work", source: "", asOf: "" },
  ],
  usefulness: "For office workers and families in Gurgaon who want to know how a brow lift fits long screen hours, spectacles, a receding hairline in men, a corporate leave policy and a drive to reviews, with notes on bruising, scar placement and the order of brow and eyelid work.",
  localCopy: [
    "In Gurgaon the screen is the first issue, because bruised, puffy eyes make a long day at the laptop hard.",
    "Men in their forties ask about hairline scars here, so the method comes before the price.",
    "Group insurance and leave rules need answers in writing.",
  ],
  localNotes: [
    { heading: "Screens, glare and dry eyes", text: "Many Gurgaon jobs mean eight or more hours at a screen. After a brow lift, eyes may feel dry or tired and the forehead swells towards evening. Ask the surgeon how many minutes at a screen are fine in week one, which eye drops to use and whether a screen break rule helps. {pending}" },
    { heading: "A receding hairline in men", text: "Many men in Gurgaon see a surgeon in their forties with a high forehead or a receding hairline. A cut along the hairline shows more on short hair, and a cut behind it may suit better. Ask where each scar will sit, how it will look with your usual haircut and what a barber should avoid near the scar. {pending}" },
    { heading: "Spectacles and a lifted brow", text: "Many Gurgaon professionals wear glasses all day. The top of a frame sits at the brow, and a lifted brow changes where it rests. Ask when you can wear glasses again, and whether a lens change is worth checking once the swelling settles." },
    { heading: "Privacy at work", text: "A lifted brow changes how the face looks, and colleagues may notice. A medical certificate can name the operation. Ask the facility what it says. How much you share at work is your choice, and the surgeon still needs your full history." },
  ],
  sections: [
    {
      heading: "A corporate calendar and a healing forehead",
      paragraphs: [
        "Gurgaon offices run to targets and quarter ends. A brow lift needs about a week at home and a further week or so before bruising fades. Plan the date between busy periods, and write your employer's leave rules down before you book. Do not plan a client pitch or a family photograph in the first weeks.",
        "Video calls show the forehead clearly. Ask the surgeon when a call is fine, and whether work from home with the camera off is an option in the first week. {pending}",
      ],
    },
    {
      heading: "Brow and eyelids: one operation or two",
      paragraphs: [
        "In Gurgaon, many people ask for eyelid surgery first, because the lids look heavy. Ask the surgeon to lift the brow with a finger and show the effect. If the brow is part of the problem, an eyelid operation alone can lower the brow further. See the [blepharoplasty page](/blepharoplasty) and ask for a written plan that treats the brow and lids together, even if you do only one now.",
        "Gurgaon has several surgeons who do both, and a second opinion is easy. Ask each for the same written scope, and compare totals only for the same scope.",
      ],
    },
    {
      heading: "Insurance and group cover",
      paragraphs: [
        "Many Gurgaon patients are on group health policies through an employer. A brow lift for appearance is usually outside them. A brow so low that it blocks the field of vision may be judged differently, and an eye doctor's report may be needed. Put the question to the insurer in writing, and ask for the reply in writing before you pay. We cannot say what your policy covers. {pending}",
      ],
    },
    {
      heading: "Sun on the scalp and a healing hairline",
      paragraphs: [
        "Gurgaon summers are bright and many people drive with the window open. A scalp cut at the hairline is tender to sun and heat, and a hat or cap too soon presses on the stitches. Ask the surgeon what to wear on the head in a car and outdoors, and when sun cover on the scar is needed. {pending}",
        "Ask too how to wash your hair and when a barber may use clippers near the cut.",
      ],
    },
    {
      heading: "The brow in a corporate face",
      paragraphs: [
        "A lifted brow changes how a face reads on a call or in a meeting. Many Gurgaon patients want a quiet change that colleagues will not remark on. Ask the surgeon to show on your face how high the new brow will sit, and ask for a modest height, since a brow set too high looks surprised.",
        "Compare surgeons in Gurgaon and Delhi on the same written scope, and count the road time to each.",
      ],
    },
  ],
};

const blLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Brow Lift in Lucknow: Cost, Methods, Recovery",
  h1: "Brow lift in Lucknow",
  metaDescription: "Brow lift in Lucknow: sample cost lines, method and hairline questions, bindi, tika and dupatta over the forehead, threading, weddings and stays for patients from district towns.",
  intro: "The sample total for a brow lift in Lucknow depends on the method, whether eyelid surgery is added and the facility. No partner facility is confirmed in Lucknow yet, so no price is shown. Lucknow patients often ask how a forehead scar sits with a bindi, a tika, a dupatta or a ghunghat, and when threading is fine.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Lucknow has hospitals of many sizes. For a brow lift ask first about the method, the hairline plan and who answers a call about swelling. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Lucknow, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "Ward and visitor rules", why: "District families usually arrive as a party", ask: "How many attendants may stay, and what are the visiting hours?" },
      { check: "A fixed day for the stitch review", why: "Stitches or clips come out in the first fortnight", ask: "Can I be seen on a set day, and who takes a call at night?" },
      { check: "The method named in the quote", why: "Brow lift is used loosely", ask: "Which method, which cuts and which hairline plan does this quote name?" },
    ],
  },
  travel: {
    intro: "Lucknow patients come from Barabanki, Sitapur, Hardoi, Raebareli and Unnao, with some from Kanpur. For a brow lift the puzzle is the stitch review, and how to cover a bruised forehead on the ride.",
    airport: "Chaudhary Charan Singh International Airport, Amausi (to be verified). Keep the forehead covered from glare in transit once the surgeon agrees.",
    station: "Lucknow Charbagh, and Lucknow Junction (to be verified). Pick a window seat with a shade for the forehead, and avoid a bump to the head.",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a brow lift {pending}",
    metro: "Lucknow's single metro corridor runs north to south, and its stations need stairs. A cab or a family car suits a bruised forehead better than a crowded coach.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "From Barabanki, a one-day round trip for the stitch review is realistic" },
      { from: "Sitapur", time: "90 to 150 min", tip: "From Sitapur, sleep in Lucknow the night before, so you do not ride with a fresh bruise at dawn" },
      { from: "Hardoi", time: "90 to 150 min", tip: "From Hardoi, ask a local doctor to check the cuts and send a photograph to the surgeon" },
      { from: "Kanpur", time: "90 to 150 min", tip: "From Kanpur, visit a Lucknow surgeon first and decide about review trips after" },
    ],
    privacyNote: "A relative's home or a guest house in the city means you need not explain a head dressing and bruised eyes back home. Ask the unit to keep the procedure name out of messages.",
    mapCaption: "Roads into Lucknow from Barabanki, Sitapur, Hardoi and Kanpur, no building shown, drawn for a brow lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Lucknow unit does brow lifts and discharges the same day", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Lucknow winter fog and cold by month, from IMD records, for scalp care advice", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses near the partner unit that suit recovering patients, with rates", source: "", asOf: "" },
  ],
  usefulness: "For patients from Lucknow and the districts around it who want to know how a brow lift fits bindi and tika wear, a dupatta or ghunghat over the forehead, threading and hair oiling habits, wedding dates and the trip back from a district town.",
  localCopy: [
    "A Lucknow plan starts with the forehead, because a bindi, a tika or a dupatta sits on it every day.",
    "Threading and oiling are routine here, so the surgeon's dates for them are worth having in writing.",
    "A district doctor needs a written summary of the plan to check the cuts.",
  ],
  localNotes: [
    { heading: "Bindi, tika and the forehead", text: "A bindi or a tika sits on the forehead, where numbness and swelling are strongest, and the glue can irritate healing skin. Ask when you can wear one and which kind is gentle. A numb forehead cannot feel an allergic reaction early, so patch test before you use anything new. {pending}" },
    { heading: "Dupatta, ghunghat and a head covering", text: "Many Lucknow women cover the head with a dupatta or ghunghat. A loose cover is a comfort after a brow lift and hides bruising, though a tight pin or knot presses on the scalp cuts. Ask when you can cover the head and how to tie it loosely." },
    { heading: "Hair oiling and threading", text: "Head oiling and eyebrow threading are routine in Lucknow households and salons. Oil on fresh scalp cuts can irritate them, and threading pulls on the brow. Ask for a date for each, and tell your salon about the operation. {pending}" },
    { heading: "District towns and the stitch review", text: "Barabanki, Sitapur and Hardoi send many patients to Lucknow. A short stay near the facility for the first review week saves a long ride with a bruised forehead. Ask what a stay costs and what it includes. {tbc}" },
  ],
  sections: [
    {
      heading: "Heat, winter cold and the scalp",
      paragraphs: [
        "Lucknow summers are hot and the monsoon is humid. A head dressing holds sweat, and wet dressings can irritate the cuts. In winter, a cap or a shawl over the head is a comfort, though a tight one presses on the scalp. Ask what to wear on the head in each season, and when you can wash your hair and head bathe. We make no claim about what the weather does to healing.",
      ],
    },
    {
      heading: "Eyebrow threading and the brow shape",
      paragraphs: [
        "Eyebrow threading is routine in Lucknow salons, and it matters after a brow lift. The brow is numb and swollen, and threading pulls on the skin near the cuts. Ask when you can thread again, and tell the beautician about the operation. A new brow height may also change the shape you prefer. {pending}",
        "Ask the surgeon to show the planned brow on your face before the day, so the shape suits you.",
      ],
    },
    {
      heading: "Reading the consent form at home",
      paragraphs: [
        "A brow lift has a consent form with risks listed. Ask for it in advance, take it home and have the surgeon explain each line you do not follow. Hindi and Urdu-influenced Hindi are common in Lucknow, and English is used in paperwork, so ask for the plan in the language you read most easily.",
        "Take a second opinion from a Lucknow or Kanpur surgeon, and compare the same written scope.",
      ],
    },
    {
      heading: "Weddings and the forehead in the frame",
      paragraphs: [
        "Lucknow weddings are long, and the forehead sits under a maang tikka, a bindi or a turban in every photograph. Bruising fades in about two weeks, though swelling and the scalp scars last months. Ask the surgeon for a sensible gap before a function, and keep a spare month in hand. {pending}",
        "If a family function falls during your recovery week, say so at the first visit. The date may need to move.",
      ],
    },
    {
      heading: "Sleeping raised and who is near",
      paragraphs: [
        "For the first nights you sleep with the head up, on your back, and someone should be within earshot. Pick that person early and ask the nurse what to watch for: swelling on one side, severe pain, or a change in vision.",
        "Many households keep visitors coming. Tell relatives in advance that you will rest, and who may enter the room.",
      ],
    },
  ],
};

const blKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Brow Lift in Kanpur: Cost, Methods, Recovery",
  h1: "Brow lift in Kanpur",
  metaDescription: "Brow lift in Kanpur: sample cost lines, method and hairline questions, helmets and caps, summer heat on a healing scalp, dusty roads and travel from Unnao.",
  intro: "The sample total for a brow lift in Kanpur depends on the method, whether eyelid surgery is added and the facility. No partner facility is confirmed in Kanpur yet, so no price is shown. People in Kanpur plan around helmets, a hot summer, dust on the road and head baths in the morning.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Kanpur has hospitals and nursing homes of different sizes. For a brow lift ask about the method, the hairline plan and who answers a call about swelling on one side. A facility will be named here once a partner is confirmed.",
    partners: [{ type: "Hospital or day-care surgical unit in Kanpur, to be confirmed", count: null }],
    accreditation: null,
    checks: [
      { check: "The same surgeon from planning to review", why: "The one who plans the lift should do it", ask: "Will the surgeon I met do the whole operation and see my cuts?" },
      { check: "A night's stay for far-off patients", why: "Dust and potholes make a long ride tiring with a head dressing", ask: "May I sleep one night near the unit before travelling, and at what charge?" },
      { check: "A number for swelling on one side", why: "A fast swelling needs an answer the same day", ask: "Whom do I call between visits, and who covers at night?" },
    ],
  },
  travel: {
    intro: "People who see a Kanpur surgeon live mostly in the city or a short drive away. Morning head baths, a helmet for the scooter and a strong sun all touch the scalp cuts of a brow lift, so the first weeks need rules for each.",
    airport: "Kanpur Airport at Chakeri has limited services (to be verified). Many travellers use Lucknow airport. Keep the forehead covered from glare in transit once the surgeon agrees.",
    station: "Kanpur Central. Pick a window seat with a shade for the forehead, and avoid a bump to the head.",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a brow lift {pending}",
    metro: "Only part of Kanpur has a metro line. A private cab or a family car keeps the head steady, which a shared auto cannot.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Choose a mid-morning stitch review, after the school and office rush" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "From Kanpur Dehat, ask if stitches can be removed by a doctor nearer home" },
      { from: "Fatehpur", time: "90 to 150 min", tip: "From Fatehpur, stay the night in Kanpur before the review" },
      { from: "Lucknow", time: "90 to 150 min", tip: "From Lucknow, see a surgeon there first and then decide on review trips" },
    ],
    privacyNote: "You do not need to explain bruised eyes to neighbours. Ask the facility to keep the procedure name out of calls and messages.",
    mapCaption: "Roads into Kanpur from Unnao, Kanpur Dehat, Fatehpur and Lucknow, no building shown, drawn for a brow lift visits.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: whether any Kanpur unit does brow lifts and discharges the same day", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: April to June heat in Kanpur, from IMD records, as it bears on scalp dressing sweat and sun", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: current Kanpur to Lucknow drive time, as it bears on a stitch review that needs a second opinion", source: "", asOf: "" },
  ],
  usefulness: "For women and men in Kanpur and nearby towns who want to know how a brow lift fits helmets and caps, morning head baths, a hot summer, dusty roads and a long drive for reviews, with notes on who helps and when to travel.",
  localCopy: [
    "In Kanpur the head is washed and covered daily, so the dates for both matter.",
    "A cap or helmet in the heat presses on a healing scalp, so ask for a plan in writing.",
    "Reviews need a Kanpur doctor you can reach on the day.",
  ],
  localNotes: [
    { heading: "Head baths and keeping cuts dry", text: "Many Kanpur households wash the hair daily or head bathe in the morning. Water on fresh scalp cuts can loosen dressings, and rough rubbing pulls on the stitches. Ask when you can wash your hair, with what, and who can help you. {pending}" },
    { heading: "Helmets and caps in the heat", text: "Two-wheeler riders in Kanpur wear helmets in hot weather, and many cover the head against sun and dust. A helmet over scalp cuts is hot and presses on them. Ask when you can ride or wear one, and use a cab or a family car until then. {pending}" },
    { heading: "Sleeping under a cooler", text: "Air coolers and fans run through a Kanpur summer. A numb forehead and scalp do not feel a draft, so ask how to point the cooler and what to wear on the head at night." },
    { heading: "A Lucknow second opinion", text: "Lucknow is the nearest other city we cover. People compare surgeons in both. Ask for the same written plan from each, with the method and the cuts named, before you compare totals." },
  ],
  sections: [
    {
      heading: "Hair, hairline and the barber",
      paragraphs: [
        "Many Kanpur men and women go to the same barber or salon for years. A scalp scar changes what the barber can do, since clippers, razors and tight combing pull on it. Ask the surgeon what to tell the barber, and how long to wait before a haircut or a hair colour. Men with a receding hairline should ask which method hides the scars well on their usual cut.",
      ],
    },
    {
      heading: "Summer on a healing scalp",
      paragraphs: [
        "From April to June Kanpur is hot and dry, and a head dressing holds heat against scalp cuts. A cap or a helmet is out of the question for weeks, yet the sun is strong. Ask what to wear on the head, when you can go out and how to keep dressings dry and clean. A cooler is a comfort, though the draft must not blow straight on a numb forehead. {pending}",
        "Dusty roads add grit to a dressing. Ask how often it is changed and who does it.",
      ],
    },
    {
      heading: "Who helps and who is told",
      paragraphs: [
        "Many Kanpur households have several adults at home in the day. Decide who helps you wash around the cuts, who changes dressings and who is told what the operation is. A lifted brow changes the face, and relatives may comment, so think of an answer beforehand.",
        "Ask the nurse to show the helper how to clean the cuts and which signs to report.",
      ],
    },
    {
      heading: "Written plans and the road home",
      paragraphs: [
        "Hindi and Hinglish are common in Kanpur consultations. Ask for the method, the cuts and the warning signs in writing in the language you read most easily, and bring your blood pressure readings to the first visit.",
        "If your home is more than an hour away, ask whether a night nearby can be arranged and what it costs. {tbc} If anyone promises how the brow will look before an examination, take a second opinion.",
      ],
    },
    {
      heading: "Barbers, salons and the hairline scar",
      paragraphs: [
        "Kanpur men and women often keep one barber or salon for years. After a brow lift the scalp cuts change what you may do: clippers, razors, tight combing, dye and oil all pull or irritate. Tell the barber about the operation, and ask the surgeon for dates for a trim, a colour and a head massage. {pending}",
        "Eyebrow threading near the lifted brow also waits. Ask when it is fine and who should do it.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 4 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "bw-what", 1, "Will a brow lift get rid of forehead lines?", "It can soften lines that come from raising the brow to hold up a heavy lid, but it does not erase them. A surgeon explains what to expect for your forehead."),
  faqRow(T, null, "bw-lid", 2, "Do I need an eyelid operation too?", "Only if loose lid skin is part of the heavy look. Ask the surgeon to lift your brow with a finger and show the effect. See the [blepharoplasty page](/blepharoplasty)."),
  faqRow(T, null, "bw-method", 3, "Which method is right for me?", "It depends on your hairline, forehead height, hair thickness and how much lift is wanted. A surgeon decides at the examination."),
  faqRow(T, null, "bw-hair", 4, "Will I lose hair?", "Hair near the cut can thin, often temporarily. Say at the first visit if your hair is thin or receding, and ask where each scar will sit."),
  faqRow(T, null, "bw-inject", 5, "Can an injection lift my brow instead?", "Some doctors use botulinum toxin to relax muscles that pull the brow down. The effect is mild and temporary. See the [botulinum toxin page](/botulinum-toxin-injections)."),
  faqRow(T, null, "bw-numb", 6, "How long does forehead numbness last?", "Often for months, and itching comes as feeling returns. The surgeon will tell you what to expect. {pending}"),
  faqRow(T, null, "bw-last", 7, "How long does a brow lift last?", "The brow can slip back down over time, and ageing continues. How long it lasts varies, and the surgeon can say what they see in people like you. {pending}"),
  faqRow(T, null, "bw-hi-kharcha", 8, "Brow lift ka kharcha kis par depend karta hai?", "Method par, aankh ki palak ki surgery saath judi hai ya nahi, anaesthesia par aur hospital mein rukne par. Quote mein har line likhwa lein. Dekhein [cost page](/cost/brow-lift)."),
  faqRow(T, null, "bw-hi-rest", 9, "Brow lift ke baad kitne din rest karna padta hai?", "Aam taur par office ka kaam 1 se 2 hafte baad shuru hota hai, lekin yeh surgeon tay karta hai. Maathe par neel kuch hafte dikh sakte hain. {pending}"),
  faqRow(T, null, "bw-hi-baal", 10, "Brow lift mein baal kahan se kate jaate hain?", "Cut aksar baalon ke peeche ya hairline par lagte hain, jahan baal unhe dhak dete hain. Surgeon hairline dekhkar method batate hain, aur nishan ki jagah pehle dikhate hain."),

  // ---- Delhi
  faqRow(T, "delhi", "bw-del-glasses", 20, "When can I wear glasses after a brow lift?", "Often within days, as long as the frame does not press on the swollen brow. The surgeon sets the date. {pending}"),
  faqRow(T, "delhi", "bw-del-salon", 21, "When can I colour my hair or thread my brows?", "Not for several weeks. The surgeon sets the date for each, and your salon should be told about the operation. {pending}"),
  faqRow(T, "delhi", "bw-del-smog", 22, "Does Delhi smog matter in the first fortnight?", "We make no claim about what smog does to healing. Eyes can feel dry and gritty, so ask which drops to use and whether to stay indoors on bad days."),
  faqRow(T, "delhi", "bw-del-helmet", 23, "When can I wear a helmet?", "Not for a few weeks, because it presses on the scalp cuts. Use a cab or a family car until the surgeon agrees. {pending}"),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "bw-ggn-screen", 20, "How soon can I use a screen at work?", "Short sessions in week one, with breaks. Ask how many minutes and what to do if your eyes feel dry. {pending}"),
  faqRow(T, "gurgaon", "bw-ggn-hairline", 21, "I have a receding hairline. Is a brow lift still possible?", "Often, but the method matters. A cut behind the hairline may suit better than a cut along it. Ask the surgeon where each scar will sit."),
  faqRow(T, "gurgaon", "bw-ggn-drive", 22, "When can I drive in Gurgaon?", "Swelling and dry eyes can affect vision. The surgeon sets the date, and someone else should drive you to the first reviews."),
  faqRow(T, "gurgaon", "bw-ggn-insurance", 23, "Will my corporate policy cover it?", "Usually not for appearance. A brow so low that it blocks vision may be treated differently. Ask the insurer in writing before you book."),

  // ---- Lucknow
  faqRow(T, "lucknow", "bw-lko-bindi", 20, "When can I wear a bindi or tika?", "Not at first, because the forehead is numb and glue can irritate healing skin. The surgeon sets the date. {pending}"),
  faqRow(T, "lucknow", "bw-lko-dupatta", 21, "Can I cover my head with a dupatta?", "A loose cover, once the surgeon agrees. A tight pin or knot presses on the scalp cuts."),
  faqRow(T, "lucknow", "bw-lko-wedding", 22, "How far ahead of a wedding should I plan?", "Several months is often advised, because swelling, numbness and the scalp scars take time to settle. The surgeon advises for you. {pending}"),
  faqRow(T, "lucknow", "bw-lko-district", 23, "I live in Sitapur or Hardoi. Do I need to stay near the facility?", "Many people stay near it until the first review. If you go home, ask for a written plan and a local doctor who can check the cuts."),

  // ---- Kanpur
  faqRow(T, "kanpur", "bw-knp-bath", 20, "When can I wash my hair or head bathe?", "Not for several days, and then gently. The surgeon sets the date and the method. {pending}"),
  faqRow(T, "kanpur", "bw-knp-helmet", 21, "When can I ride a scooter with a helmet?", "Not for a few weeks, because the helmet presses on the scalp cuts. The surgeon sets the date."),
  faqRow(T, "kanpur", "bw-knp-unnao", 22, "I live in Unnao. How do I manage the stitch review?", "Ask the facility to set it on a day you can travel, and for a written plan that a local doctor can follow."),
  faqRow(T, "kanpur", "bw-knp-lko", 23, "Should I compare Kanpur with Lucknow?", "Many people do. Compare the same method and the same follow-up, with line items in writing."),
];

export const browLift: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Brow Lift: Methods, Hairline, Recovery",
      description: "How a brow lift works, endoscopic vs open, forehead and hairline, brow lift with blepharoplasty, a week-by-week recovery calendar and risks. Results vary.",
      cityTitle: "Brow Lift in {city}: Cost, Methods, Recovery",
    },
    content: browLiftContent,
    display: browLiftDisplay,
    deskWork: "About 1 to 2 weeks, to be confirmed by the reviewer",
    costPage: browCostPage,
    costFactors: browCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: browCosts,
  faqs,
  cityPages: [blDelhi, blGurgaon, blLucknow, blKanpur],
};
