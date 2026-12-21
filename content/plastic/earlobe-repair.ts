import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// Earlobe repair (torn, split or stretched lobes): hub, four city pages, cost lines, FAQs and the national cost page.
// A minor procedure, usually under local anaesthesia in a clinic or day-care unit. Piercing practices and heavy jewellery are
// treated as ordinary cultural context, without judgement.
// Rules applied: no outcome promise, no counts, no named facility, doctor, brand or manufacturer, no figure for price.
// TODO-VERIFY: every day and week range, the waiting time before piercing again and the stitch-removal timing are general
// descriptions for the plastic surgeon reviewer to confirm or replace. Marked {pending} where they are shown.

const T = "earlobe-repair";

export const earlobeDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What earlobe repair changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar for earlobe repair, day by day",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the repair.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/earlobe-repair#risks",
  priceLabel: "Earlobe repair, usual total bill",
  priceLinkText: "Other cases and add-ons",
  costMode: "options",
  costHeading: "What earlobe repair costs, by case",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Torn, split and stretched lobes",
    techniquesCaption: "Plain differences between the usual repairs. A surgeon decides which fits your lobe.",
    tocTechniques: "Types of repair",
  },
  tocLabels: { surgery: "What it changes", choices: "Repairs and situations" },
};

export const earlobeContent: TreatmentContent = {
  dek: "Earlobe repair mends a lobe that has torn through, split or stretched after heavy earrings, an accidental pull or years of wear. It is a minor procedure, usually under local anaesthesia, and many people are back at work the next day {pending}. The [cost](/cost/earlobe-repair) depends on whether one ear or both are repaired and on the type of repair. A surgeon decides who it suits, and piercing again waits until the lobe has healed.",

  shortAnswers: [
    { q: "What does it change?", a: "It closes a torn or split lobe, or reshapes a stretched hole. It leaves the rest of the ear alone.", href: "#surgery", linkText: "What it changes" },
    { q: "Is it a big operation?", a: "No. It is usually done in a clinic or a day-care unit under local anaesthesia and takes a short time {pending}.", href: "#steps", linkText: "How it is done" },
    { q: "When can I wear earrings again?", a: "Not until the lobe has healed fully and the surgeon agrees. Many people wait for several months before piercing again {pending}.", href: "#piercing-again", linkText: "Piercing again" },
    { q: "How do I stop it happening again?", a: "Choose lighter earrings, avoid pulling and take them off for sleep, sport and crowded places.", href: "#prevent", linkText: "Heavy earrings and prevention" },
  ],

  operation: {
    lead: "Earlobe repair is a small operation, usually under local anaesthesia. The surgeon numbs the lobe, trims the old edges of the tear or the stretched hole, and stitches the two sides together with fine stitches. A surgeon decides whether it suits you.",
    body: "The repair leaves a fine line, often hard to see in the fold of the lobe. A repair mends the tissue. It does not make the lobe immune to a second tear, and a heavy earring can tear the same lobe again. Many people treat the repair and the choice of jewellery as one decision. Read how earlobe repair relates to [otoplasty](/otoplasty), which reshapes the whole ear.",
    caption: "A side view of the earlobe, with a torn hole and the line a surgeon trims before stitching.",
    ask: "Which repair do you advise for my lobe, when can I pierce again and what will you tell me about the weight of earrings?",
    how: [
      "Consultation: the surgeon examines the lobe, asks how it tore or stretched and checks the skin and the other ear.",
      "History: tell the surgeon about any keloid or thick scars, allergies to metal or local anaesthetic, and any plan for a wedding or a festival.",
      "Planning: you agree which repair fits, whether both ears are done and whether piercing again is part of the plan.",
      "Anaesthesia: local anaesthetic injected into the lobe. The surgeon explains what you will feel.",
      "Repair: the old edges are trimmed, the sides are brought together and closed in layers with very fine stitches.",
      "Dressing: a small dressing is applied. Some surgeons use a cream and leave the lobe open.",
      "Stay: you go home the same day. No hospital bed is needed {pending}.",
    ],
    whoItSuits: [
      { term: "A torn or split lobe", text: "Adults and children, as the surgeon decides, whose lobe has torn through after a pull or after long wear of heavy earrings." },
      { term: "A stretched hole", text: "People whose pierced hole has widened or lengthened over time and who want it closed or narrowed." },
      { term: "Skin that heals well", text: "People without a history of thick or raised scars, or whose surgeon has a plan for them." },
      { term: "Willingness to wait", text: "People who accept that the lobe needs time to heal before it is pierced again, and who will choose lighter jewellery." },
    ],
  },

  techniques: {
    lead: "Surgeons use these names loosely, and some clinics use them as price tiers. Ask what exactly is trimmed and stitched in the quote you are given.",
    rows: [
      { name: "Simple repair of a torn lobe", how: "The torn edges are trimmed and stitched together in a straight line", often: "A clean tear through the hole of the earring", ask: "Where will the line sit, and will it be easy to see?" },
      { name: "Repair of a stretched or elongated hole", how: "The lengthened hole is closed and the lobe is reshaped, often with the hole moved to a fresh spot", often: "A slit that has grown through years of heavy earrings", ask: "How will you place the new hole, and when can it be pierced?" },
      { name: "Repair of a notch or split with a small flap", how: "The lobe edge is rebuilt with a small piece of skin so that the edge is not notched", often: "An old split with a notch at the lower edge, or a lobe that has torn more than once", ask: "Why do you advise a flap here, and what extra time does it need?" },
      { name: "Reduction of a long, heavy lobe", how: "Extra lobe tissue is trimmed and the edge is stitched", often: "A lobe that has stretched long with years of heavy earrings or gauges and has lost its shape", ask: "How much will you remove, and will the lobe still hold an earring?" },
    ],
    note: "A lobe that has been stretched very wide for many years may need more than a single minor repair. A surgeon will say so at the examination.",
  },

  extraSections: [
    {
      id: "steps",
      heading: "What happens on the day",
      tocLabel: "How it is done",
      lead: "The repair takes place in a clinic or a day-care unit. Most people come and go in a few hours. The steps are general, and your surgeon explains yours. {pending}",
      table: {
        caption: "Steps on the day and what to ask. A surgeon decides for you.",
        head: ["Step", "What usually happens", "Ask"],
        rows: [
          ["Arrival", "Remove earrings from both ears. A short check of your history and your allergies", "Do I need to stop any medicine before the day?"],
          ["Numbing", "A small injection into the lobe, which stings briefly", "How long will the numbness last?"],
          ["Repair", "Edges trimmed and stitched. You feel pressure and no sharp pain", "Will you tell me what you are doing as you go?"],
          ["Dressing", "A small dressing or cream. You may be asked to keep the ear dry", "How long do I keep the dressing, and how do I wash my hair?"],
          ["Leaving", "You walk out the same day and may return to light work", "Who do I call if the lobe bleeds or swells?"],
          ["Stitch removal", "Usually in the first week or two", "Which day do the stitches come out, and where?"],
        ],
      },
    },
    {
      id: "piercing-again",
      heading: "Piercing again after healing",
      tocLabel: "Piercing again",
      lead: "Many people ask first when they can wear earrings. The surgeon decides, and the usual advice is to wait until the repair has healed well and the scar has softened. The timings are general. {pending}",
      table: {
        caption: "Stage and what to ask. A surgeon decides for you.",
        head: ["When", "What to expect", "Ask"],
        rows: [
          ["First two weeks", "Stitches in, the lobe tender and slightly swollen. No earrings in the repaired ear", "Can I wear an earring in the other ear?"],
          ["Week 3 to 8", "The line is pink and firm. Keep it clean and out of pressure", "When can I massage the scar, and with what?"],
          ["Month 3 onward", "The lobe has settled, and many surgeons allow a new piercing if the scar is soft", "How long do you advise waiting, and in my case?"],
          ["The new hole", "Placed a little to the side of the repair, not through the scar line itself", "Will you pierce it yourself, or advise someone to do it?"],
          ["First earrings", "Light studs or rings in a metal that does not irritate your skin", "Which metals do you advise, and for how long should I wear the first pair?"],
        ],
      },
      note: { label: "Ask this", text: "How long should I wait before piercing again, who should do it and what size and weight of earring should I start with?" },
    },
    {
      id: "prevent",
      heading: "Heavy earrings and how to prevent another tear",
      tocLabel: "Heavy earrings and prevention",
      lead: "Heavy earrings are a part of many traditions, weddings and festivals in India. A surgeon will not ask you to give them up. The question is how to wear them without another tear.",
      bullets: [
        "Weight. Ask the surgeon for a limit on the weight of an earring for your lobe, and weigh your favourite pair at home on a kitchen scale.",
        "Support. Chain supports, ear cuffs and hooks that sit over the top of the ear carry weight that the lobe would otherwise bear.",
        "Short wear. Put heavy earrings on for the event, and take them off afterwards. A pair worn for a full day is more likely to drag the hole open.",
        "Sleep and sport. Take earrings out for sleep and for any activity where a pull is possible.",
        "Crowds and children. A baby can grab an earring, and a crowded wedding hall can catch one. Think about who is standing close.",
        "Dupattas, scarves and helmets. Fabric and straps can snag. Check the clasp before you put one on.",
        "Metal. Some metals irritate the skin. If a lobe has become red or itchy with certain earrings, tell the surgeon.",
        "Early signs. A hole that is widening or a lobe that is thinning is a sign to change the jewellery before it tears.",
      ],
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Which repair do you advise for my lobe, and why not a simpler or more complex one?",
        "Will you repair one ear or both, and is the other ear priced separately?",
        "Where will the scar sit, and will it show when I tie my hair back?",
        "How long do I wait before piercing again, and who does the piercing?",
        "What do I do about a thick or raised scar, given my history?",
        "When are the stitches removed, and is that visit in the price?",
        "What do I pay if the repair needs to be redone?",
        "Is the consent for a child's repair taken from the parent or guardian, and who decides if a child is old enough to agree?",
      ],
    },
  ],

  recovery: {
    lead: "A typical course is set out below. Your surgeon decides your own, and the plastic surgeon reviewer will confirm or replace these general timings. {pending}",
    body: "Expect a numb lobe for a few hours, then soreness and some swelling for several days. Keep the line clean and dry as advised and avoid pressure on the ear, including from phones, earphones, helmets and the pillow.",
    highlights: [
      { pre: "about", big: "next day", text: "Before many people return to desk work" },
      { pre: "about", big: "1 to 2 weeks", text: "Before the stitches usually come out" },
      { pre: "months", big: "3 or more", text: "Before most surgeons allow piercing again" },
    ],
    timeline: [
      { when: "Day 0", notice: "Numbness fades after a few hours. A dressing on the lobe", doThis: "Rest the ear. Take medicines as prescribed. Do not press or pull the lobe." },
      { when: "Day 1 to 3", notice: "Soreness, a little swelling and some tenderness", doThis: "Keep the line clean and dry. Sleep on the other side. Avoid earphones and helmets that press." },
      { when: "Day 5 to 14", notice: "Stitches come out or dissolve. The line looks pink", doThis: "Attend the stitch visit. Wash the area gently as advised." },
      { when: "Week 3 to 8", notice: "The scar is pink and firm, and slightly lumpy in some people", doThis: "Scar massage if the surgeon agrees. No earrings in the repaired lobe." },
      { when: "Month 3", notice: "The lobe has settled and the scar is softer", doThis: "Ask about piercing again. Choose light jewellery first." },
      { when: "Month 6 to 12", notice: "The scar fades slowly", doThis: "Final review if you have any concern. Discuss any revision only after the scar has matured." },
    ],
    grid: {
      cols: ["Day 1", "Wk 1", "Wk 2", "Wk 8"],
      rows: [
        { label: "Desk work", cells: [{ state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Washing hair", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Earphones or helmet", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }] },
        { label: "Earring in the repaired lobe", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
        { label: "Gym or contact sport", cells: [{ state: "m", text: "Ask" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. Healing varies with the type of repair, your skin and how well the lobe is protected. If a wedding or festival is near, tell the surgeon at the first visit.",
  },

  risks: {
    lead: "Small procedures still have risks. Eight common ones follow, each with a short description and a question for your surgeon, who will cover the full list.",
    rows: [
      { risk: "Infection", means: "Redness, heat, pus or fever at the line. Ears pierced in a dusty or unclean place carry extra risk.", ask: "Which signs should I report, and who do I call?" },
      { risk: "Thick or raised scar (keloid)", means: "Some people, more often with darker skin, form a raised scar on the earlobe that can grow beyond the cut.", ask: "Do I have a tendency, and what do you plan if a scar thickens?" },
      { risk: "Re-tear or widening", means: "A heavy earring or a pull can open the repair, or a lobe may stretch again.", ask: "What weight of earring can my lobe carry, and what do I do if it opens?" },
      { risk: "Notch or uneven edge", means: "The lower edge of the lobe can heal with a small notch or a step.", ask: "How do you plan the edge to avoid a notch?" },
      { risk: "Asymmetry between the two ears", means: "The repaired lobe can look slightly different in shape or size from the other ear.", ask: "Which differences are normal, and what is the plan if one persists?" },
      { risk: "Bleeding or a small collection of blood", means: "A bruise or a swelling that fills with blood in the first days.", ask: "What do you do if the lobe bleeds or swells?" },
      { risk: "Allergy", means: "Reaction to the anaesthetic, a dressing or the metal of an earring.", ask: "Which allergies should I mention, and what metals do you advise?" },
      { risk: "Change in colour", means: "The scar can look darker or lighter than the skin around it.", ask: "What scar care do you advise, and for how long?" },
    ],
    alert: "Phone your surgeon at once for fever, spreading redness or heat, pus, a lobe that swells fast or turns dark, bleeding that does not stop with gentle pressure or severe pain. If your surgeon is unreachable, go to an emergency department.",
    wait: [
      "You have an active infection or a rash on the ear",
      "You have a history of thick scars and have not discussed it",
      "You have an important event within a few days, and the lobe would not be healed",
      "You plan to wear heavy earrings again immediately and will not change them",
      "You take blood thinners and have not told your surgeon",
      "You have not stopped smoking if your surgeon has advised it",
    ],
    tell: [
      "How the lobe tore or stretched, and how long ago",
      "Any thick or raised scars after piercings or cuts",
      "Allergies to metals, anaesthetics or dressings",
      "All medicines, supplements and blood thinners",
      "Diabetes, bleeding conditions and blood pressure",
      "Whether the repair is for a child, and who gives consent",
    ],
  },

  patientQuestions: [
    { q: "Which repair suits me?", href: "#surgery", linkText: "Read: the repairs" },
    { q: "What happens on the day?", href: "#steps", linkText: "Read: how it is done" },
    { q: "When can I pierce again?", href: "#piercing-again", linkText: "Read: piercing again" },
    { q: "How do I wear heavy earrings?", href: "#prevent", linkText: "Read: prevention" },
    { q: "What are the risks?", href: "#risks", linkText: "Read: the risks table" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
  ],

  quoteProcess: [
    { title: "A coordinator handles your first call", text: "By phone or WhatsApp, with your town and questions. You should not be pushed to book." },
    { title: "A doctor examines your ears", text: "In person. Photos give a first look, and the repair is chosen at the examination." },
    { title: "The plan comes in writing", text: "It names the repair, says whether one ear or both are included, and lists the doctor, the facility and the price." },
    { title: "There is no rush", text: "Set two plans side by side for the same repair. Pay nothing before the examination." },
    { title: "After the repair", text: "Instructions for the dressing, a stitch visit and a review before any new piercing." },
  ],

  quoteChecks: [
    "name the repair and say whether one or both ears are included?",
    "say who performs it and where you can check their registration?",
    "state whether it is in a clinic or a day-care unit?",
    "show the stitch removal visit as included or separate?",
    "say whether piercing again is part of the plan and who does it?",
    "explain what is covered if the repair needs to be redone?",
  ],

  extras: [
    "Repair of the second ear",
    "A second repair if the first opens",
    "Piercing again by the surgeon",
    "Scar treatment, if a thick scar forms",
    "Medicines and dressings",
    "GST, if shown separately",
    "Your travel and time off work",
    "Light earrings for the first piercing",
  ],

  insurance:
    "Insurance. Policies rarely cover a cosmetic earlobe repair. A repair after an injury may be treated differently, so ask your insurer in writing before booking. Cashless approval is never promised here.",
  payment:
    "Payment. Clinics usually ask for payment on the day, and lenders rarely deal with small procedures. No terms are listed here, and money should wait until you have been examined. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "This page awaits review by a registered plastic surgeon, and the reviewer's name, qualification and date will follow.",
    "Healing times, stitch timing and the wait before piercing again are general and await the reviewer.",
    "No satisfaction or complication figures are given, as none has been verified.",
    "Insurance and payment details are general and not yet confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all four cities): road times, station and airport names, metro status and the availability of a surgeon for a minor
// procedure are general and must be checked against the partner facility and a dated public source before any page leaves noindex.

const elDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Earlobe Repair in Delhi: Cost, Recovery, Risks",
  h1: "Earlobe repair in Delhi",
  metaDescription: "Earlobe repair in Delhi: sample cost lines, torn and stretched lobes, timing around the wedding season, who can do it and a short visit across the NCR.",
  intro: "The sample total for earlobe repair in Delhi depends on whether one ear or both are repaired, the type of repair and the facility. Until a partner facility is confirmed in Delhi, no price is shown. A minor procedure fits a half day, but Delhi's wedding season and many kinds of provider make the timing and the choice of who does it the main questions.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "A facility partner for Delhi has not been confirmed. Earlobe repair needs a clean procedure room with a doctor who has done it before. This page will name the facility type once one exists.",
    partners: [{ type: "Clinic or day-care unit with a clean procedure room in Delhi (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Who does the repair", why: "Plastic surgeons, ENT doctors, dermatologists and general surgeons all repair lobes", ask: "Who will do mine, and how often do they repair earlobes?" },
      { check: "Clean field and sterile tools", why: "A small wound near a pierced ear needs proper sterile handling", ask: "How are the tools sterilised, and is the room a procedure room?" },
      { check: "Stitch visit", why: "A short visit in the first week or two is needed", ask: "Is the stitch visit in the price, and can I choose the day?" },
    ],
  },
  travel: {
    intro: "Earlobe repair is a day visit, and Delhi's problem is the ride, since no stay is involved. The questions are how to reach the clinic and return for the stitch visit without losing more than a morning each time.",
    airport: "Indira Gandhi International Airport, with road and rail links into the city (to be verified)",
    station: "Delhi's four main railway stations are New Delhi, Old Delhi, Nizamuddin and Anand Vihar (to be verified)",
    stayDays: "To be confirmed by the partner. No overnight stay is needed for earlobe repair {pending}",
    metro: "The Metro is the quickest way across Delhi at most hours (to be verified). It is fine for a person who has had a small local repair, but a helmet or a crowded coach can press the ear in the first days.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Book the visit outside the evening rush" },
      { from: "East Delhi and Noida", time: "40 to 90 min", tip: "Ask whether the stitch visit can be done close to home" },
      { from: "West Delhi", time: "40 to 80 min", tip: "A mid-morning slot avoids the worst traffic" },
    ],
    privacyNote: "A small dressing on the ear is easy to explain, and you do not have to. Ask the clinic to keep the procedure name off messages that reach your office.",
    mapCaption: "How people reach the clinic from across the NCR, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Delhi facility, if any, will do earlobe repair, and which doctors perform it", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: typical waiting time for a minor procedure slot in Delhi", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: rush-hour drive time to the clinic from different parts of Delhi, dated", source: "", asOf: "" },
  ],
  usefulness: "For people in Delhi and the NCR with a torn or stretched lobe who want to plan the repair around the wedding season, choose who does it and know what a short clinic visit involves.",
  localCopy: [
    "Delhi's wedding season fills the diary, and a lobe that needs several months to heal has to be repaired well before it.",
    "In Delhi the same minor repair is advertised by many kinds of provider, so the question of who does it comes first.",
    "A repaired lobe needs a break from earphones, which is hard for Delhi commuters on the metro.",
  ],
  localNotes: [
    { heading: "Planning before the wedding season", text: "Delhi weddings crowd the colder months, and heavy earrings are part of the occasion. A repaired lobe needs weeks to heal and months before it is pierced again. Plan the repair well ahead of the event. {pending}" },
    { heading: "Who performs the repair", text: "Plastic surgeons, ENT doctors, dermatologists and general surgeons all repair earlobes. Ask who will do yours, how many they do and where you can check the registration in the public medical register." },
    { heading: "Earphones and the metro", text: "A commuter who wears earphones all day needs a plan for the first weeks. Pressure on the repaired lobe can open the line. Ask when you can use earphones and whether one ear can rest." },
    { heading: "A short visit, not a stay", text: "No hospital stay is needed. Most people can plan the repair in a half day and the stitch visit in another. Ask about early or late slots. {tbc}" },
  ],
  sections: [
    {
      heading: "Repairing before the wedding season",
      paragraphs: [
        "In Delhi, the cold months bring weddings, and many families bring out heavy earrings. A torn lobe repaired in October needs weeks for the line to heal and months before a new piercing. A repair in December leaves no time for either. Plan the work at least four to six months before an event, and tell the surgeon about the date at the first visit. {pending}",
        "If the event is closer, ask the surgeon what is possible. Some people wear clip-on earrings or ear cuffs for the occasion and leave the lobe to heal.",
      ],
    },
    {
      heading: "Who should repair a lobe",
      paragraphs: [
        "A big city has many providers for a small procedure. A beauty clinic, a general practitioner, an ENT doctor, a dermatologist and a plastic surgeon may all do it. Ask who will do yours, how many they have done and what happens if the lobe tears again.",
        "Check the doctor's registration on the public medical register. Ask whether the procedure room is clean and the tools are sterilised. We rank no clinics and recommend none.",
      ],
    },
    {
      heading: "A torn lobe from a bridal or festival set",
      paragraphs: [
        "Heavy jewellery sets for a bride or for a festival are a common reason for a tear. The weight of a large pair, worn for hours with a heavy dupatta, drags a hole open. If you have a set you want to keep wearing, bring a pair to the consultation and let the surgeon weigh it.",
        "Ask about ear supports, chains and lighter copies for the occasion. A surgeon does not ask you to give up tradition, and a lighter pair for the long hours may save the lobe.",
      ],
    },
    {
      heading: "Commuting with a healing ear",
      paragraphs: [
        "Delhi commuters wear earphones for the length of the metro ride. The first week after a repair, pressure on the lobe is a problem. Ask whether you can wear earphones in the other ear, and how long the repaired one needs to rest.",
        "A helmet strap, a mask loop and a phone pressed to the ear can all press on the line. Tell the surgeon about your daily routine, and ask for a plan.",
      ],
    },
    {
      heading: "Keeping it private",
      paragraphs: [
        "A small dressing on an ear can pass unnoticed in a big city. You do not have to explain it. If you prefer privacy, ask the clinic to keep the procedure name off messages and invoices that reach your office.",
        "How much you share is your choice. The surgeon needs your history, particularly of thick scars, and nobody else does.",
      ],
    },
  ],
};

const elGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Earlobe Repair in Gurgaon: Cost, Recovery, Risks",
  h1: "Earlobe repair in Gurgaon",
  metaDescription: "Earlobe repair in Gurgaon: sample cost lines, stretched lobes from gauges and heavy earrings, a lunchtime or weekend visit, and travel from Delhi and Faridabad.",
  intro: "The sample total for earlobe repair in Gurgaon depends on whether one ear or both are repaired, the type of repair and the facility. Until a partner facility is confirmed in Gurgaon, no price is shown. Many people here have stretched lobes from gauges or years of large earrings, and want a repair that fits around work without drawing attention.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "A facility partner for Gurgaon has not been confirmed. Earlobe repair needs a clean procedure room with a doctor who has done it before. Gurgaon has hospital wings, polyclinics and private clinics, so check what each can do.",
    partners: [{ type: "Clinic or day-care unit with a clean procedure room in Gurgaon (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Experience with stretched lobes", why: "A lobe that has been stretched wide for years needs a different plan from a simple tear", ask: "How many stretched lobes have you repaired, and what do you do for a wide one?" },
      { check: "Weekend or evening slots", why: "Working people need visits at the edge of the day", ask: "Can the repair and the stitch visit be on a Saturday or after 5 pm?" },
      { check: "Billing and certificate", why: "Offices may ask for a note", ask: "What will the receipt and the certificate say?" },
    ],
  },
  travel: {
    intro: "Gurgaon patients come in from Delhi, Faridabad and Noida, and the highway sets the schedule. A repair is a half-day visit, so the questions are how to fit it around work and whether a nearby slot exists.",
    airport: "Delhi's international airport, usually under an hour from most of Gurgaon (to be verified)",
    station: "Gurugram station for regional trains (to be verified)",
    stayDays: "To be confirmed by the partner. No overnight stay is needed for earlobe repair {pending}",
    metro: "Two metro systems, the Yellow Line and Rapid Metro, cover parts of Gurgaon (to be verified). Both are workable for a small repair.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Aim for the quiet hours on the highway" },
      { from: "Faridabad", time: "60 to 100 min", tip: "Pick a mid-morning slot" },
      { from: "Noida", time: "70 to 130 min", tip: "Ask whether the stitch visit can be done nearer home" },
    ],
    privacyNote: "A small dressing is easy to explain in a busy office, and you do not have to. Ask about a receipt and a certificate with plain wording.",
    mapCaption: "Roads into Gurgaon from the NCR, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Gurgaon facility, if any, will do earlobe repair, and which doctors perform it", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: how long it takes to reach the clinic areas of Gurgaon at rush hour, dated", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether weekend slots exist at the partner facility", source: "", asOf: "" },
  ],
  usefulness: "For working people in Gurgaon, including those with stretched lobes from gauges or years of large earrings, who want a short repair planned around meetings, headsets and a weekend.",
  localCopy: [
    "A Gurgaon plan starts with the headset, because a call centre shift and a healing ear do not mix.",
    "A lobe stretched by gauges for years needs a different conversation from a lobe torn last week.",
    "A Saturday repair and a Monday stitch visit is the shape many working patients choose.",
  ],
  localNotes: [
    { heading: "Headsets and calls", text: "Many Gurgaon jobs involve a headset for hours. A headset presses on the ear and on a healing lobe. Ask when you can use one, whether you can switch ears and whether a lighter option exists. {pending}" },
    { heading: "Stretched lobes from gauges", text: "Some people in Gurgaon wear large plugs or gauges that stretch the lobe. A wide hole may need more than one operation, and a lobe that has been stretched for years may not return to its old shape. Ask what the surgeon expects." },
    { heading: "Weekend slots", text: "A Saturday repair and a stitch visit the next weekend or a weekday evening means little time off work. Ask whether the clinic keeps such slots, and who is on call." },
    { heading: "A plain certificate", text: "If your employer asks for a note, ask the clinic what wording it uses. A minor procedure on the ear is often a short absence, and the wording is for you and your doctor to agree." },
  ],
  sections: [
    {
      heading: "Headsets, calls and a healing ear",
      paragraphs: [
        "A person in a Gurgaon office or call centre may wear a headset for most of the day. After an earlobe repair, the pad of a headset can press on the line and open it. Ask the surgeon whether you can switch the headset to the other ear for the first fortnight, or use a speaker on your desk.",
        "Tell your manager that you may need a quieter job for a week. A short leave of absence is also possible.",
      ],
    },
    {
      heading: "A lobe stretched by years of wear",
      paragraphs: [
        "A lobe that has been stretched by gauges, plugs or heavy earrings for years is a different case from a recent tear. The skin is thin and the hole is wide. A surgeon may reduce the lobe and close the hole in more than one step. Ask what is realistic for your lobe, and how long to wait between steps.",
        "If you want to stretch again, say so at the first visit. The surgeon will explain what a second stretch could do to the repair.",
      ],
    },
    {
      heading: "A half day and a stitch visit",
      paragraphs: [
        "The repair itself takes a short time, and most people leave in a few hours. Gurgaon patients can plan it as a Saturday morning or a weekday late afternoon. The stitch visit comes in the first week or two. Ask for slots at the edge of the day.",
        "Ask also what to do if the lobe bleeds or swells over a weekend. A duty doctor or a phone number is better than a general helpline.",
      ],
    },
    {
      heading: "Gym, swim and the daily routine",
      paragraphs: [
        "Gurgaon has many gyms and pools. A healing lobe needs to stay clean and dry, and a swim cap or a towel can pull on the line. Ask the surgeon when you can swim, when you can return to heavy exercise and how to protect the lobe in a contact class.",
        "If you wear glasses, check that the arm does not press on the repaired line. A soft cover on the arm can help.",
      ],
    },
    {
      heading: "Piercing again, with a plan",
      paragraphs: [
        "Many people in Gurgaon want to pierce again at a mall studio or a salon. Wait until the surgeon agrees, and ask who should do it and where the new hole should sit. A piercing through the scar line is more likely to tear again.",
        "Choose light studs or rings for the first months. Ask about the metal, since some irritate healing skin.",
      ],
    },
  ],
};

const elLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Earlobe Repair in Lucknow: Cost, Recovery, Risks",
  h1: "Earlobe repair in Lucknow",
  metaDescription: "Earlobe repair in Lucknow: sample cost lines, torn lobes from heirloom earrings, a same-day trip from nearby districts, and what a family doctor can do between visits.",
  intro: "The sample total for earlobe repair in Lucknow depends on whether one ear or both are repaired, the type of repair and the facility. Until a partner facility is confirmed in Lucknow, no price is shown. A minor repair is a day trip for most people from Barabanki and Unnao, and a longer day for those from Sitapur or Hardoi.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "A facility partner for Lucknow has not been confirmed. Earlobe repair needs a clean procedure room with a doctor who has done it before. This page will name the facility type once one exists.",
    partners: [{ type: "Clinic or day-care unit with a clean procedure room in Lucknow (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "A written plan for the stitch visit", why: "People from districts need the day fixed in advance", ask: "Can the stitch visit be fixed on a single day, and who is on call after hours?" },
      { check: "A doctor who repairs children's lobes", why: "Some families bring a child with a torn lobe", ask: "Do you repair children's lobes, and how is consent taken?" },
      { check: "Clean procedure room", why: "A wound near a pierced ear needs a sterile field", ask: "How are the tools sterilised, and is the room a procedure room?" },
    ],
  },
  travel: {
    intro: "Barabanki, Sitapur, Hardoi, Raebareli, Unnao and Kanpur all send people to Lucknow. A repair is a day trip for most, so the practical points are the ride back and who in your own town can look at the lobe.",
    airport: "Amausi, home of Chaudhary Charan Singh International Airport (to be verified)",
    station: "Charbagh station for most routes, with the Junction for some (to be verified)",
    stayDays: "To be confirmed by the partner. No overnight stay is needed for earlobe repair {pending}",
    metro: "The metro in Lucknow serves a north to south corridor (to be verified). A person with a small dressing on the ear can use it comfortably.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "Repair and stitch visit can each be done in a day from here" },
      { from: "Sitapur", time: "90 to 150 min", tip: "Ask whether the stitches can be removed at a local clinic" },
      { from: "Hardoi", time: "100 to 160 min", tip: "Ask for a written plan a local doctor can follow" },
    ],
    privacyNote: "A day trip with a small ear dressing draws less notice than a hospital stay. Ask the clinic to keep the procedure name out of its calls and messages.",
    mapCaption: "Roads that bring district patients into Lucknow, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Lucknow facility, if any, will do earlobe repair, and which doctors perform it", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: which Lucknow clinics repair children's earlobes, and how consent is taken", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Lucknow road times from the districts to the clinic, with a date", source: "", asOf: "" },
  ],
  usefulness: "For people in Lucknow and nearby districts who want to repair a torn lobe from heirloom or festival earrings, plan a same-day trip, and know what a family doctor can do between visits.",
  localCopy: [
    "A Lucknow plan starts with the earrings, since an heirloom pair is often the cause and the thing a family wants to keep wearing.",
    "A day trip from Barabanki or Unnao is workable, and a day trip from Hardoi needs more planning.",
    "A family doctor in the district town can remove stitches if the surgeon agrees in writing.",
  ],
  localNotes: [
    { heading: "Heirloom and festival earrings", text: "Many Lucknow families keep heavy earrings that pass from mother to daughter. Bring a pair to the consultation. The surgeon can weigh it, suggest supports or advise when it can be worn again." },
    { heading: "A day trip from the districts", text: "Barabanki and Unnao are within easy reach for a same-day repair. From Sitapur or Hardoi, a long day on the road is tiring. Ask whether a local clinic can remove the stitches, and whether the surgeon will send a note. {pending}" },
    { heading: "Children with torn lobes", text: "Babies and young children sometimes tear a lobe on a hook or a pull. A surgeon decides how to repair it and who may give consent for a child. Ask in advance who needs to be present, and what papers to bring." },
    { heading: "Language in the clinic", text: "Hindi carries most clinic talk in Lucknow, with English on the forms. Ask for written instructions for the dressing and the stitch visit in the language you read most easily." },
  ],
  sections: [
    {
      heading: "Heirloom earrings and the next wedding",
      paragraphs: [
        "In many Lucknow families a pair of heavy earrings passes down through generations, and a bride or an elder wears it for a wedding. A pair like that is often the cause of a torn lobe. Bring it to the consultation, and let the surgeon weigh it and advise what the lobe can carry.",
        "Ask about ear supports, a chain over the top of the ear and lighter copies for the day. A repair is a long-term fix only if the lobe is not asked to carry the same weight for hours.",
      ],
    },
    {
      heading: "A day trip with a stitch visit",
      paragraphs: [
        "The repair takes a few hours, and no hospital stay is needed. A person from Barabanki or Unnao can go home the same day. A person from Sitapur or Hardoi faces a long day. Ask whether a stay with a relative in Lucknow would help, and where the stitch visit can be done.",
        "A family doctor in your town may be able to remove the stitches if the surgeon sends a note with the date and the instructions. Ask for it in writing.",
      ],
    },
    {
      heading: "What a family doctor can do",
      paragraphs: [
        "A doctor who knows you can check the line, look for signs of infection and remove stitches. Give them a note from the surgeon with the type of repair, the dates and the signs of a problem. A lobe that swells fast or turns dark needs a call to the surgeon at once.",
        "Ask the surgeon for a phone number that someone answers on a weekend. Keep it in your phone and give a copy to a relative.",
      ],
    },
    {
      heading: "A child's torn lobe",
      paragraphs: [
        "A baby or a young child may tear a lobe on a hook or a pull. A surgeon decides how to repair it, and who may give consent. A parent or a guardian is usually asked to consent, and the surgeon decides whether a child can also give agreement.",
        "Ask about local anaesthesia for a child, about how to keep a child's hand away from the dressing and about when a new piercing, if the family wants one, can be done.",
      ],
    },
    {
      heading: "Piercing again, with care",
      paragraphs: [
        "Many Lucknow families go to a jeweller or a trusted person for piercing. After a repair, wait until the surgeon agrees, and place the new hole a little to the side of the old line. A piercing through the scar is more likely to tear. Ask the surgeon how to choose a person who works with clean tools.",
        "For the first months, choose light studs or rings. Ask which metals suit your skin. Some metals irritate healing skin, so ask which one suits you.",
      ],
    },
  ],
};

const elKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Earlobe Repair in Kanpur: Cost, Recovery, Risks",
  h1: "Earlobe repair in Kanpur",
  metaDescription: "Earlobe repair in Kanpur: sample cost lines, torn and stretched lobes, hygiene in dust and heat, who should pierce again and travel from Unnao.",
  intro: "The sample total for earlobe repair in Kanpur depends on whether one ear or both are repaired, the type of repair and the facility. Until a partner facility is confirmed in Kanpur, no price is shown. A repair is a day visit, and Kanpur's main questions are who should do it, how to keep the lobe clean in heat and dust and who should pierce again.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "A facility partner for Kanpur has not been confirmed. Earlobe repair needs a clean procedure room with a doctor who has done it before. This page will name the facility type once one exists.",
    partners: [{ type: "Clinic or day-care unit with a clean procedure room in Kanpur (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "A clean procedure room", why: "A wound near a pierced ear needs a sterile field, especially in a dusty city", ask: "How are the tools sterilised, and is the room a procedure room?" },
      { check: "Experience with lobe repair", why: "A simple tear and a stretched lobe call for different skills", ask: "How often do you repair lobes, and what do you do for a wide hole?" },
      { check: "Follow-up in your own town", why: "A stitch visit near home saves a long ride", ask: "Can a local doctor remove the stitches if you send a note?" },
    ],
  },
  travel: {
    intro: "Most people who come to a Kanpur clinic live in the city or within an hour or two. The questions are how to keep a small wound clean on the road and whether the stitch visit can be done near home.",
    airport: "Chakeri is Kanpur's airport, with limited services (to be verified). Lucknow airport covers the rest",
    station: "Kanpur Central, with good connections to Delhi and Lucknow",
    stayDays: "To be confirmed by the partner. No overnight stay is needed for earlobe repair {pending}",
    metro: "Part of Kanpur is on a metro line (to be verified). A scooter helmet is a problem for a fresh repair, so a cab or a lift is better.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Plan the repair in the morning to avoid the bridge queues" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "Ask whether the stitches can be removed nearer home" },
      { from: "Fatehpur", time: "90 to 150 min", tip: "Ask for a written plan a local doctor can follow" },
    ],
    privacyNote: "A small ear dressing needs no long explanation. Ask the clinic to word its calls and messages plainly.",
    mapCaption: "Routes that bring patients into Kanpur, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Kanpur facility, if any, will do earlobe repair, and which doctors perform it", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Kanpur climate by month, from India Meteorological Department records", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Kanpur to Lucknow by road, time and condition, with a date", source: "", asOf: "" },
  ],
  usefulness: "For people in Kanpur and nearby towns who want to repair a torn or stretched lobe, keep a small wound clean in heat and dust, and choose who pierces again.",
  localCopy: [
    "In Kanpur the first question is hygiene, because a small wound on the ear sits in sweat, dust and a scooter helmet.",
    "A piercing done by a roadside jeweller is a common route, and a repair is the time to ask about a cleaner one.",
    "A repaired lobe in Kanpur's May needs shade, a clean cloth and a pause from the helmet.",
  ],
  localNotes: [
    { heading: "Sweat, dust and a small wound", text: "Kanpur reaches high temperatures from April to June, and the roads are dusty. Sweat under hair and a scarf reaches the ear. Ask how to keep the line dry, when to change the dressing and what to do if it looks red. {pending}" },
    { heading: "Helmets on a scooter", text: "Many people ride a two-wheeler in Kanpur. A helmet strap and the lining press on a healing lobe. Ask when you can ride again and whether a lift or an auto is better for the first week. A helmet is a legal requirement, so plan around it." },
    { heading: "Who pierces again", text: "Piercing is often done by a jeweller or a person from the family. After a repair, ask the surgeon who should pierce, with what tools and where on the lobe. A clean needle and a new site matter more than the price." },
    { heading: "Unnao and Kanpur Dehat", text: "If you live outside the city, ask the surgeon to send a note so a local doctor can remove the stitches. A day trip to Kanpur and a short visit near home often works better than two long journeys." },
  ],
  sections: [
    {
      heading: "A small wound in heat and dust",
      paragraphs: [
        "A repaired lobe sits close to the hair, the neck and a scarf. In Kanpur's hot months, sweat gathers under all three, and dust settles on a fresh line. Ask the surgeon how often to change the dressing, whether to leave the line open after the first days and how to wash your hair without wetting the ear.",
        "Keep a clean cotton cloth ready and wash your hands before you touch the ear. A dirty finger is a common cause of infection in small wounds. Nothing on this page says that Kanpur air changes healing.",
      ],
    },
    {
      heading: "Helmets, scarves and the commute",
      paragraphs: [
        "Many Kanpur people ride a two-wheeler, and a helmet presses on the ear. The first week after a repair, ask for a lift or an auto if you can. A helmet is a legal requirement, so plan the days around it and do not skip it. A soft pad inside the helmet can reduce pressure, and the surgeon can advise on this.",
        "A dupatta or a headscarf tied over the ear can drag on the line. Tie it loosely, and keep it off the lobe for the first weeks.",
      ],
    },
    {
      heading: "Who should repair, and who should pierce again",
      paragraphs: [
        "In Kanpur, ear piercing is often done by a jeweller, a person in the family or a clinic. Repair is different, and a doctor does it with sterile tools and local anaesthesia. Ask the doctor how many repairs they have done, and ask what happens if the line opens.",
        "For the new piercing, ask the doctor who should do it and with what tools. The new hole should sit a little to the side of the old line, and the first earrings should be light. Waiting several months is common. {pending}",
      ],
    },
    {
      heading: "Heavy jewellery and family occasions",
      paragraphs: [
        "A Kanpur wedding or festival often involves heavy earrings. If you plan to wear a heavy pair again, bring it to the first visit and let the surgeon weigh it. Ask about supports and lighter copies, and ask how long you may wear a heavy pair at one time.",
        "A surgeon does not ask you to give up your jewellery. The aim is to keep the lobe from tearing again.",
      ],
    },
    {
      heading: "Cost-conscious planning without cutting corners",
      paragraphs: [
        "A minor repair is a smaller expense than most operations on this site, and many Kanpur families compare several clinics. Compare the same repair, the same doctor's experience and the same follow-up. A lower total can leave out the stitch visit or the second ear.",
        "Ask what happens if the line opens in the first weeks, and whether a redo is in the price. Get the answers in writing. {tbc}",
      ],
    },
  ],
};

// ------------------------------------------------------------------ cost lines and cost page
const elCosts: CostLine[] = [
  line(T, 1, "Consultation and examination", "The surgeon and the clinic"),
  line(T, 2, "Repair of one torn lobe, usual total", "Type of tear and anaesthesia"),
  line(T, 3, "Repair of both lobes, usual total", "Whether both are done in one visit"),
  line(T, 4, "Repair of a stretched or split lobe with a flap", "Operating time and skill"),
  line(T, 5, "Reduction of a long or heavy lobe", "How much tissue is removed"),
  line(T, 6, "Piercing again after healing", "Who does it and with what tools"),
  line(T, 7, "Dressings, stitch removal and follow-up visits", "Ask in writing before you book"),
  line(T, 8, "Redo of a repair that opens", "Ask whether the first quote covers it"),
];

export const earlobeCostPage: NationalCostPage = {
  seoTitle: "Earlobe Repair Cost in India: What Sets the Bill",
  metaDescription: "How earlobe repair cost is built: one ear or both, type of repair, local anaesthesia, stitch removal and piercing again. Sample ranges are labelled and dated once real quotes exist.",
  h1: "Earlobe repair cost in India",
  answer: "The total depends on whether one ear or both are repaired, the type of repair and where it is done. No price is shown yet, and a dated range replaces this note only when real quotes exist.",
  unit: "total",
  rangeHeading: "Sample totals by case",
  rangeCaption: "Read each line as its own case. They do not sum to one price.",
  planner: {
    heading: "Build the quote you are given line by line",
    formula: "Total = doctor + local anaesthesia + procedure room + dressings + stitch removal + follow-up",
    steps: [
      "Ask which repair the quote covers and whether it is one ear or both.",
      "Ask who will perform it and where you can check their registration.",
      "Check that stitch removal and any redo are shown as separate lines or included.",
      "Ask whether piercing again is part of the plan and who does it.",
      "Add the lines the quote leaves out: GST, medicines and a scar treatment if needed.",
    ],
  },
  extraSections: [
    {
      id: "read-the-quote",
      heading: "Reading two earlobe repair quotes side by side",
      tocLabel: "Reading two quotes",
      lead: "Two quotes can both say earlobe repair and describe different work. The table lists the lines that most often differ.",
      table: {
        caption: "What to look for in each line of a quote.",
        head: ["Line", "What may differ between quotes", "What to ask"],
        rows: [
          ["Number of ears", "One ear in one quote, both in another", "Is the price for one lobe or two?"],
          ["Type of repair", "A simple closure in one, a flap or a reduction in another", "Which repair is this price for?"],
          ["Who performs it", "A plastic surgeon in one, another doctor in a second", "Who will perform mine, and where can I check the registration?"],
          ["Stitch removal", "Included in one, a separate visit in another", "Is the stitch visit in this price?"],
          ["Piercing again", "A later step with its own price in one, left out of another", "Is the new piercing part of the plan, and who does it?"],
          ["Redo", "Covered once in one quote, charged in full in another", "What do I pay if the line opens?"],
        ],
      },
    },
  ],
  factors: [
    { factor: "One ear or both", why: "A second lobe adds time and materials, and some clinics charge a second fee." },
    { factor: "Type of repair", why: "A simple tear is a smaller job than a stretched lobe, a flap or a reduction." },
    { factor: "Who performs it", why: "Training and experience of the doctor change the fee, and we do not rank doctors." },
    { factor: "Procedure room", why: "A clinic procedure room and a day-care unit carry different room charges." },
    { factor: "Anaesthesia", why: "Local anaesthesia is usual. A child may need a different plan, which changes the fee." },
    { factor: "Follow-up", why: "A quote may or may not include stitch removal, a review and a redo." },
    { factor: "Piercing again", why: "A new piercing by the surgeon is a separate step and may carry a fee." },
    { factor: "City and facility", why: "Rents, wages and the kind of clinic differ between cities, and so do fees." },
  ],
  notIncluded: [
    "Repair of the second ear, if priced separately",
    "A redo if the line opens",
    "Piercing again, if added",
    "Scar treatment, if a thick scar forms",
    "Medicines and dressings",
    "GST, if shown separately",
    "Light earrings for the first piercing",
    "Your travel and time off work",
  ],
  compareQuotes: [
    "Ask each clinic which repair is quoted and whether it covers one ear or both.",
    "Compare totals only for the same repair and the same follow-up.",
    "Find out which doctor will perform it and check the registration.",
    "Ask what a redo would cost if the line opens.",
    "Pay nothing before you have been examined.",
  ],
  insurance: "Policies rarely cover a cosmetic earlobe repair. A repair after an injury may be treated differently, so ask your insurer in writing.",
  payment: "Clinics usually take payment on the day, and no instalment terms are listed on this page. GST wording is to be confirmed. {tbc}",
  method: "No price is stated here yet. When lines are added, each will give its source type, number of data points and collection date, with three dated points from separate sources needed before the pending label is removed. Other websites' figures are not used, and cities are kept apart.",
  faqs: [
    { q: "What is included in an earlobe repair price?", a: "Usually the doctor, local anaesthesia, the procedure room and a basic dressing. Stitch removal, the second ear, a redo and piercing again can be separate. Ask for a written list." },
    { q: "Is repairing both ears priced twice?", a: "Often a second ear adds a fee, though some clinics give a combined price. Ask for each as its own line." },
    { q: "Does insurance cover earlobe repair?", a: "Usually not for cosmetic reasons. A repair after an injury may be treated differently. Check the policy wording and ask in writing." },
    { q: "Why do two clinics quote different totals?", a: "The repair, the doctor's experience, the room and the follow-up may differ. Ask for line items and compare like with like." },
    { q: "Is piercing again included?", a: "Only if the quote says so. It is often a separate step with its own price." },
    { q: "Can I pay in instalments?", a: "For a small procedure most clinics ask for payment on the day. Terms vary and are not shown here." },
  ],
  sources: [NMC_SOURCE],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 3 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "earlobe-what", 1, "What causes a torn or stretched earlobe?", "Heavy earrings worn for long hours, a sudden pull on an earring, a child grabbing one, or a hole that has widened over years. A surgeon examines the lobe and says which repair fits."),
  faqRow(T, null, "earlobe-pain", 2, "Does the repair hurt?", "The local anaesthetic stings briefly, and then the lobe is numb. You feel pressure and no sharp pain. Soreness comes after the numbness fades, and medicines help. {pending}"),
  faqRow(T, null, "earlobe-time", 3, "How long does it take?", "A short time, usually under an hour for one ear. You go home the same day. {pending}"),
  faqRow(T, null, "earlobe-pierce", 4, "When can I pierce again?", "Many surgeons advise waiting several months until the scar has softened, and placing the new hole a little to the side of the repair. Your surgeon decides. {pending}"),
  faqRow(T, null, "earlobe-heavy", 5, "Can I wear heavy earrings again?", "Occasionally, with care. Ask your surgeon for a weight limit, and ask about supports and shorter wear. A heavy pair worn for a full day is the usual cause of a second tear."),
  faqRow(T, null, "earlobe-keloid", 6, "What if I form thick scars?", "Tell the surgeon at the first visit. Some people form raised scars on the ear, and a plan to prevent and treat them can be made."),
  faqRow(T, null, "earlobe-child", 7, "Can a child have an earlobe repair?", "Yes, in many cases. A surgeon decides how to repair it and who must give consent. A parent or a guardian is usually asked to consent, and the surgeon decides whether the child can also agree."),
  faqRow(T, null, "earlobe-hi-kharcha", 8, "Earlobe repair ka kharcha kis par depend karta hai?", "Ek kaan ya dono kaan, repair ke type par, kaun sa doctor karega us par, aur follow-up par. Quote mein har line likhwa lein. Dekhein [cost page](/cost/earlobe-repair)."),
  faqRow(T, null, "earlobe-hi-kaan", 9, "Kaan phat gaya ho to dobara chhed kab kara sakte hain?", "Aam taur par kai mahine ruk kar, jab nishan naram ho jaye. Surgeon se pooch kar hi karein, aur naya chhed purani line se thoda alag jagah par hona chahiye. {pending}"),
  faqRow(T, null, "earlobe-hi-bhaari", 10, "Bhaari jhumke dobara pehen sakte hain kya?", "Kabhi kabhi, dhyan ke saath. Surgeon se wazan ki seema poochh lein, aur din bhar nahi, kuch ghante hi pehnein. Sahara dene wali chain ya hook se bhi madad milti hai."),

  // ---- Delhi
  faqRow(T, "delhi", "earlobe-del-wedding", 20, "How far ahead of a wedding should I repair a lobe?", "Several months is often advised, since the line needs weeks to heal and months before a new piercing. The surgeon advises for you. {pending}"),
  faqRow(T, "delhi", "earlobe-del-who", 21, "Which doctor should repair my earlobe?", "Plastic surgeons, ENT doctors, dermatologists and general surgeons all do it. Ask who will do yours, how many they have done and where you can check their registration."),
  faqRow(T, "delhi", "earlobe-del-earphones", 22, "Can I use earphones on the metro after a repair?", "In the other ear, often yes. In the repaired ear, wait until the surgeon agrees, since pressure can open the line."),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "earlobe-ggn-headset", 20, "Can I wear a headset at work after a repair?", "Ask the surgeon. Many advise switching the headset to the other ear or using a speaker for the first weeks. {pending}"),
  faqRow(T, "gurgaon", "earlobe-ggn-gauge", 21, "Can a stretched lobe from gauges be repaired?", "Often, in one or more steps. A surgeon examines the lobe and says what is realistic. A lobe stretched for years may not return fully to its old shape."),
  faqRow(T, "gurgaon", "earlobe-ggn-weekend", 22, "Can the repair and the stitch visit be on weekends?", "Ask when you book. Some clinics keep Saturday or evening slots, and it is better to know before the date than after."),

  // ---- Lucknow
  faqRow(T, "lucknow", "earlobe-lko-heirloom", 20, "Can I keep wearing my family earrings?", "Often, with care. Bring them to the consultation, let the surgeon weigh them and ask about supports and shorter wear."),
  faqRow(T, "lucknow", "earlobe-lko-district", 21, "I live in Sitapur. Can a local doctor remove the stitches?", "Often yes, if the surgeon sends a note with the dates and the signs of a problem. Ask for it in writing."),
  faqRow(T, "lucknow", "earlobe-lko-child", 22, "My child tore a lobe. What should I bring?", "Bring the child's papers and your identity. The surgeon decides how to repair it and who must consent. Ask in advance who needs to be present."),

  // ---- Kanpur
  faqRow(T, "kanpur", "earlobe-knp-dust", 20, "How do I keep the line clean in Kanpur heat and dust?", "Wash your hands before you touch the ear, keep a clean cotton cloth ready and ask the surgeon how often to change the dressing and when to leave it open."),
  faqRow(T, "kanpur", "earlobe-knp-helmet", 21, "Can I ride a scooter with a helmet after a repair?", "Not at first. A helmet presses on the lobe. Ask when you can ride again, and plan a lift or an auto for the first week. A helmet is a legal requirement, so plan around it."),
  faqRow(T, "kanpur", "earlobe-knp-pierce", 22, "Who should pierce my ear again?", "Ask the surgeon. A person who works with clean tools and places the new hole a little to the side of the old line is the aim. Wait until the surgeon agrees."),
];

export const earlobeRepair: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Earlobe Repair: Torn or Stretched Lobes, Recovery",
      description: "How earlobe repair works for torn, split or stretched lobes, local anaesthesia, piercing again after healing, heavy earrings and prevention, a recovery calendar and risks. Results vary.",
      cityTitle: "Earlobe Repair in {city}: Cost, Recovery, Risks",
    },
    content: earlobeContent,
    display: earlobeDisplay,
    deskWork: "Often the next day, to be confirmed by the reviewer",
    costPage: earlobeCostPage,
    costFactors: earlobeCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: elCosts,
  faqs,
  cityPages: [elDelhi, elGurgaon, elLucknow, elKanpur],
};
