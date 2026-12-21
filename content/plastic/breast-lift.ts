import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// Breast lift (mastopexy): hub, four city pages, cost lines, FAQs and the national cost page.
// Rules applied: no outcome promise, no counts, no named facility, doctor, brand or manufacturer, no figure for price.
// TODO-VERIFY: every day and week range, the garment period, the stay and the waiting time after breastfeeding or weight loss
// are general descriptions for the plastic surgeon reviewer to confirm or replace. Marked {pending} where they are shown.

const T = "breast-lift";

export const breastLiftDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What a breast lift changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar for a breast lift, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/breast-lift#risks",
  priceLabel: "Breast lift, usual total bill",
  priceLinkText: "Other types and add-ons",
  costMode: "options",
  costHeading: "What a breast lift costs, by type",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Scar patterns and lift with or without an implant",
    techniquesCaption: "Plain differences between the common approaches. A surgeon decides which fits your breast and your skin.",
    tocTechniques: "Types of breast lift",
  },
  tocLabels: { surgery: "What it changes", choices: "Types and situations" },
};

export const breastLiftContent: TreatmentContent = {
  dek: "A breast lift (mastopexy) raises sagging breasts, repositions the nipple and removes extra skin. It does not make breasts larger on its own, and an implant is a separate decision. The [cost](/cost/breast-lift) depends on the scar pattern, any implant and the facility. A plastic surgeon decides who it suits, and desk work often resumes after one to two weeks {pending}.",

  shortAnswers: [
    { q: "What does it change?", a: "The height of the breast and of the nipple, and the extra skin. Breast size changes little unless an implant is added.", href: "#surgery", linkText: "What it changes" },
    { q: "Who should wait?", a: "Anyone planning another pregnancy, still breastfeeding or still losing weight. Weaning and weight need time to settle first.", href: "#timing", linkText: "After pregnancy and weight loss" },
    { q: "With or without an implant?", a: "A lift alone, a lift with an implant, or the two in separate stages. The table sets them side by side.", href: "#with-implant", linkText: "With or without an implant" },
    { q: "Where does the nipple go?", a: "Higher on the breast, and the surgeon marks the new place while you stand.", href: "#nipple", linkText: "Nipple position" },
  ],

  operation: {
    lead: "A breast lift is an operation under general anaesthesia. The surgeon cuts around the areola, often down the breast and sometimes along the fold underneath, removes extra skin, reshapes the breast tissue, lifts it to a higher position and moves the nipple and areola up. A surgeon decides whether it suits you.",
    body: "The scars stay for life and fade over many months, and how far they fade varies. A breast lift reshapes and repositions tissue. It does not change how much breast tissue you have, and the breasts continue to change with weight, age and pregnancy. Read how it differs from [breast augmentation](/breast-augmentation) and [breast reduction](/breast-reduction).",
    caption: "A side view of the breast, the position of the nipple and the scar lines a surgeon plans.",
    ask: "Which scar pattern do you advise for me, will you place an implant, and where will my nipple sit?",
    how: [
      "Consultation: the surgeon examines the breasts standing and lying, measures the nipple position and the skin, and asks about pregnancies, breastfeeding, weight change and any breast lumps.",
      "Screening: a breast ultrasound or a mammogram may be advised before surgery, depending on age and history. Ask what applies to you.",
      "Marking: while you stand, the surgeon draws the planned scars and the new nipple position.",
      "Anaesthesia: usually general anaesthesia. The anaesthetist explains the plan and the risks.",
      "Operation: skin is removed, the breast tissue is reshaped and lifted, the nipple is moved up on its own blood supply and the cuts are closed in layers.",
      "Dressing and bra: a surgical bra or dressing is fitted. Some surgeons place small drains.",
      "Stay: many units keep you one night, and some discharge the same day. Ask which applies to you {pending}.",
    ],
    whoItSuits: [
      { term: "Breasts that have dropped", text: "Adults whose breasts sag, whose nipples point down or whose skin has stretched after pregnancy, weight loss or age." },
      { term: "A settled life stage", text: "People who have finished breastfeeding for some months, whose weight is stable and who do not plan another pregnancy soon." },
      { term: "Clear aims", text: "People who can say whether they want a higher breast, more fullness or both, because that decides whether an implant is discussed." },
      { term: "Health in order", text: "People who do not smoke, whose diabetes and blood pressure are controlled and who can rest for a week or more with help at home." },
    ],
  },

  techniques: {
    lead: "These names are used loosely, and clinics sometimes turn them into price tiers. Ask what exactly is cut, lifted and removed in the quote you are given.",
    rows: [
      { name: "Crescent or around the areola", how: "A short cut around the areola removes a small amount of skin and lifts the nipple slightly", often: "A small drop in the nipple with little loose skin", ask: "Will this give enough lift for my breast, and could I need a second operation sooner?" },
      { name: "Around the areola only (donut)", how: "A circular cut around the areola removes a ring of skin and gathers the breast tissue", often: "A moderate drop with mild loose skin", ask: "How will you keep the areola from widening, and what is the scar like?" },
      { name: "Vertical (lollipop)", how: "A cut around the areola and a line down to the fold underneath, reshaping the breast and removing extra skin", often: "A moderate to larger drop in the breast", ask: "How long will the vertical scar look raised, and do I get a scar along the fold?" },
      { name: "Anchor (inverted T)", how: "The vertical pattern plus a cut along the fold underneath", often: "A large drop or a lot of extra skin, as after major weight loss", ask: "Which part of my breast changes the most, and where does each scar sit under a bra?" },
      { name: "Lift with an implant", how: "An implant is placed during a lift, in one operation or in two stages", often: "People who want a higher breast and more fullness, and whose surgeon agrees it can be done together", ask: "Do you advise one stage or two for me, and what does a second stage cost?" },
    ],
    note: "A breast lift does not reduce the weight of large breasts. See [breast reduction](/breast-reduction) for that operation.",
  },

  extraSections: [
    {
      id: "timing",
      heading: "After pregnancy and weight loss: when to think about it",
      tocLabel: "After pregnancy and weight loss",
      lead: "Mothers and people who have lost weight ask this more than any other question about a breast lift. A surgeon decides, and the table lists what surgeons usually weigh. Timings are general and for the reviewer to confirm. {pending}",
      table: {
        caption: "Situation and what a surgeon usually considers. A surgeon decides for you.",
        head: ["Your situation", "What a surgeon usually considers", "Ask"],
        rows: [
          ["Still breastfeeding", "Breast size and shape keep changing, and a lift can affect milk flow later", "How long after I stop breastfeeding do you advise waiting?"],
          ["Weaned a few months ago", "Breasts need time to settle, and many surgeons wait for a period after weaning", "Is my breast at its settled size, and how do you judge that?"],
          ["Planning another baby", "A later pregnancy can stretch the lifted breast again", "Is it better for me to wait until the family is complete?"],
          ["After large weight loss", "Skin can be very loose, and a bigger scar pattern may be needed", "Is my weight stable enough, and which scar pattern do you expect?"],
          ["Still above a comfortable weight", "Weight change after a lift can alter its shape", "What weight or change do you want to see first?"],
          ["Over forty, or a family history of breast cancer", "Screening may be advised first, and the plan may change", "Which tests do I need before surgery?"],
        ],
      },
    },
    {
      id: "with-implant",
      heading: "With or without an implant",
      tocLabel: "With or without an implant",
      lead: "A lift moves breast tissue up. An implant adds volume. Some people need one, some the other, and some both. A surgeon decides, and the table shows what usually matters. No implant brand or maker is named on this site.",
      table: {
        caption: "Approach and what to ask. A surgeon decides for you.",
        head: ["Approach", "What it usually involves", "What to ask"],
        rows: [
          ["Lift alone", "Skin is removed and the tissue lifted. Size changes little", "Will I look fuller or smaller afterwards, and by how much?"],
          ["Lift with an implant, one operation", "Longer anaesthesia, and two jobs for the surgeon in one sitting", "Why do you advise one stage for me?"],
          ["Lift first, implant later", "Two operations and two recoveries, with a gap of months", "What do the two stages cost, and when would the second take place?"],
          ["Implant alone", "Adds volume and may lift a little, without removing skin", "Is a lift needed, or would an implant be enough for my breast?"],
          ["Implant follow-up", "A device stays for years and needs a record and reviews", "What follow-up do you plan, and what happens if it needs to be changed?"],
        ],
      },
      paragraphs: [
        "If an implant is part of your plan, read the page on [breast augmentation](/breast-augmentation) as well, since the implant questions are the same.",
      ],
    },
    {
      id: "nipple",
      heading: "Nipple position, feeling and breastfeeding",
      tocLabel: "Nipple position",
      paragraphs: [
        "The surgeon marks the new place for the nipple while you stand, because the breast looks different lying down. The nipple usually sits at or just above the fold under the breast, and the areola is reshaped to fit. A nipple placed too high or too low is hard to correct, so ask the surgeon to draw the plan on you and explain it.",
        "The nipple stays attached to the breast tissue and keeps its own blood supply. Sensation can change. Some people feel numb for months, and a few lose some feeling for good. Ask what feeling to expect. Milk ducts may also be cut or narrowed, so ask how a lift would affect breastfeeding in a later pregnancy.",
      ],
      note: { label: "Ask this", text: "Where will you place my nipple, what feeling should I expect, and how could this affect breastfeeding later?" },
    },
    {
      id: "home-leave",
      heading: "Leave, bras and home life",
      tocLabel: "Leave planner",
      table: {
        caption: "General planning ranges for the reviewer to confirm. Your surgeon sets yours. {pending}",
        head: ["Your day", "Usual planning", "Ask your surgeon"],
        rows: [
          ["Desk job", "Often one to two weeks off, then a gradual return", "Is working from home earlier possible, and for how long can I sit?"],
          ["On your feet or lifting", "Often longer, with lifting limits for about six weeks", "When can I lift, and can I move to lighter duty?"],
          ["Bra and clothes", "A surgical bra day and night at first, with front-opening clothes", "Which bra do I buy, and for how many weeks?"],
          ["Looking after a child", "Lifting a toddler is limited for weeks", "Who carries my child for the first weeks, and when can I lift them?"],
          ["Driving or riding", "Waits until arm movement is comfortable and the surgeon agrees", "When can I drive or ride a two-wheeler?"],
        ],
      },
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Which lift would you choose for me, and what rules out a smaller or a bigger one?",
        "Will you place an implant, and in one stage or two?",
        "Where will every scar sit under a bra, a blouse and swimwear?",
        "Where will my nipple sit, and how do you protect its blood supply?",
        "How many nights do I stay, and what does an extra night cost?",
        "Which tests do I need before surgery, and are they in the price?",
        "What follow-up is in the price, and what does an extra visit cost?",
        "If I need a touch-up, what do I pay?",
      ],
    },
  ],

  recovery: {
    lead: "Plan on a course like the one below, and let your surgeon adjust it. The reviewer, a plastic surgeon, will confirm or replace each general timing. {pending}",
    body: "Expect swollen, tight breasts, a surgical bra day and night, soreness under the arms and a limit on reaching and lifting. Swelling and tightness peak in the first fortnight and ease over months. Plan help at home, and keep to the arm and lifting rules you are given.",
    highlights: [
      { pre: "about", big: "1 to 2 weeks", text: "Before many people return to desk work" },
      { pre: "about", big: "6 weeks", text: "Before lifting and strenuous exercise are usually allowed" },
      { pre: "months", big: "6 to 12", text: "Swelling settles and the scars mature" },
    ],
    timeline: [
      { when: "Day 0 to 2", notice: "Drowsiness, tight and sore breasts, a surgical bra and possibly drains", doThis: "Walk short distances with help. Take medicines as prescribed. Keep your arms low and do not lift." },
      { when: "Day 3 to 7", notice: "Swelling, bruising, tiredness and tightness in the chest", doThis: "Short walks every few hours. Keep the bra on. Attend the first review." },
      { when: "Week 2", notice: "Drains out if used. Stitches may be dissolving. The breasts look high and tight", doThis: "Light tasks at home. No lifting and no reaching high. Work from home if the surgeon agrees." },
      { when: "Week 3 to 4", notice: "More energy. Itch and pulling around the scars. Numb patches", doThis: "Return to desk work if the surgeon agrees. Keep the bra. No two-wheeler yet." },
      { when: "Week 6", notice: "Most people feel close to usual, with a firm breast and some swelling", doThis: "Ask about lifting, exercise and a change of bra. Review visit." },
      { when: "Month 3 to 4", notice: "Swelling mostly down. The breasts begin to drop into their shape", doThis: "Gradual return to exercise. Scar care as advised." },
      { when: "Month 6 to 12", notice: "Swelling settles and the scars fade slowly", doThis: "Final review. Discuss any revision only after the scars have matured." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 6"],
      rows: [
        { label: "Desk work", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Lifting a child", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
        { label: "Driving or riding", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Reaching above the shoulder", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }] },
        { label: "Gym or strenuous work", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. Swelling, soreness and bra time vary with the type of lift, any implant and your health. Plan weddings, travel and exams months ahead.",
  },

  risks: {
    lead: "Every breast operation has risks. The ten below come up often, with a short description and a question for each, and your surgeon will cover the complete list with you.",
    rows: [
      { risk: "Bleeding and bruising", means: "Blood collecting in the breast, sometimes needing a return to theatre.", ask: "If bleeding starts, what is done, and where would I be treated?" },
      { risk: "Infection", means: "Redness, heat, pus or fever at the wounds.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "Wound healing problems", means: "The T-junction under the breast heals slowly in some people, more often in smokers.", ask: "What is your advice on nicotine, and how do you treat a slow-healing wound?" },
      { risk: "Loss of nipple or areola skin", means: "The blood supply to the nipple can be reduced, and the skin can darken or die. It is uncommon and serious.", ask: "How do you protect the nipple blood supply, and what is the plan if it is affected?" },
      { risk: "Change in nipple feeling", means: "Numbness or extra sensitivity for months, and sometimes longer.", ask: "How long does it usually last?" },
      { risk: "Scarring", means: "Scars can be raised, wide or dark in some people.", ask: "What scar care do you advise, and which scars show in a blouse?" },
      { risk: "Asymmetry", means: "The two breasts and nipples may differ in position or shape.", ask: "Which differences are normal, and what is the plan if one persists?" },
      { risk: "Sagging returns", means: "Age, weight and pregnancy can drop the breast again.", ask: "How long do you expect the lift to hold in my case?" },
      { risk: "Difficulty breastfeeding", means: "Milk ducts may be affected, and some people produce less milk after a lift.", ask: "What can I expect for a later pregnancy?" },
      { risk: "Anaesthesia risks", means: "Nausea, breathing and heart events, higher with some illnesses.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your surgeon at once for fever, spreading redness or heat, pus, severe pain, a fast-growing swelling in one breast, a dark or cold nipple, chest pain, breathlessness or a painful swollen leg. If your surgeon is unreachable, go to an emergency department at once.",
    wait: [
      "You plan another pregnancy soon",
      "You are breastfeeding or recently weaned, and your surgeon advises waiting",
      "Your weight is still changing",
      "You smoke or use nicotine and have not stopped as advised",
      "Your diabetes or blood pressure is not controlled",
      "You have a breast lump or an abnormal screening result that has not been checked",
      "You expect the operation to make the breasts much larger without an implant",
      "You have an active skin infection near the breast",
    ],
    tell: [
      "Pregnancies, breastfeeding and when you stopped",
      "All medicines, supplements and blood thinners",
      "Weight changes in the past two years",
      "Past breast surgery, lumps, biopsies or implants",
      "A family history of breast cancer",
      "Smoking, nicotine and alcohol",
    ],
  },

  patientQuestions: [
    { q: "Which scar pattern suits me?", href: "#surgery", linkText: "Read: the types" },
    { q: "When after a baby?", href: "#timing", linkText: "Read: after pregnancy" },
    { q: "Do I need an implant?", href: "#with-implant", linkText: "Read: with or without an implant" },
    { q: "Where will the nipple sit?", href: "#nipple", linkText: "Read: nipple position" },
    { q: "How many weeks off work?", href: "#home-leave", linkText: "Read: the leave planner" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
  ],

  quoteProcess: [
    { title: "Start with a call to a coordinator", text: "Phone or WhatsApp, giving your town and your questions. You should feel no pressure to book." },
    { title: "A surgeon examines your breasts in person", text: "Standing and lying down. Photos give a first look, and the type of lift is decided at the examination." },
    { title: "The plan reaches you in writing", text: "It gives the type, says whether an implant is included, and lists the surgeon, the hospital, the nights and the price." },
    { title: "Weigh your options at your own pace", text: "Put two plans side by side for the same type and stay, and pay nothing before the examination." },
    { title: "Aftercare", text: "A call after discharge, visits for dressings and drains, and reviews that continue for months." },
  ],

  quoteChecks: [
    "name the scar pattern and the type of lift?",
    "say whether an implant is included, and in which stage?",
    "state the nights in hospital and the room type?",
    "list anaesthesia, theatre and surgeon fees separately?",
    "say whether screening tests, the surgical bra and drains are included?",
    "explain what follow-up is covered and what happens if a second operation is needed?",
  ],

  extras: [
    "An implant, if added",
    "A second stage, if planned",
    "Breast ultrasound or mammogram before surgery",
    "A second surgical bra",
    "Extra nights in hospital",
    "Blood tests and the anaesthesia fitness check",
    "Medicines after discharge",
    "GST, if shown separately",
  ],

  insurance:
    "Insurance. Health policies do not usually pay for a breast lift done for cosmetic reasons. Read the wording, put the question to your insurer in writing and keep the reply. Cashless approval is never promised here.",
  payment:
    "Payment. Terms for payment and instalments belong to the hospital or lender, and none are shown here. Wait for the examination before any money changes hands. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "No medical reviewer has signed off yet. Once a registered plastic surgeon does, the name, qualification and date will appear here.",
    "Week ranges, bra periods, hospital stay and waiting times after weaning are general and await the reviewer.",
    "Satisfaction and complication figures are left out because none has been verified.",
    "Insurance and payment text is general and still to be confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all four cities): road times, station and airport names, metro status, stays and follow-up arrangements are general
// and must be checked against the partner facility and a dated public source before any page leaves noindex.

const blDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Breast Lift in Delhi: Cost, Recovery, Risks",
  h1: "Breast lift in Delhi",
  metaDescription: "Breast lift in Delhi: sample cost lines, lift alone or with an implant, comparing quotes from many surgeons, screening records and travel across the NCR.",
  intro: "The sample total for a breast lift in Delhi depends on the scar pattern, whether an implant is added and the nights you stay. A partner facility in Delhi is still to be confirmed, and no price is shown until then. Delhi patients can see many surgeons, so the work is making sure quotes describe the same operation.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Delhi has no confirmed partner facility yet. A breast lift needs a hospital with a theatre and overnight beds. Delhi has a very wide range of hospitals, so check what each plan names.",
    partners: [{ type: "Hospital with theatre and overnight beds in Delhi (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Scope written down", why: "A lift, a lift with an implant and an implant alone are sold under similar names", ask: "Does this quote say lift, lift with an implant or implant alone, and in how many stages?" },
      { check: "Screening on file", why: "Older patients and those with family history may need imaging first", ask: "Who reviews my mammogram or ultrasound, and is it included?" },
      { check: "Clot and wound plan", why: "Walking early and wound care lower common problems", ask: "Which doctor covers the ward overnight, and what do we do if a wound starts to leak?" },
    ],
  },
  travel: {
    intro: "A patient in Delhi can live at the far end of the NCR, and traffic decides the day more than distance. The questions are how to get home with a surgical bra and a tight chest, and how to reach a review without a long drive.",
    airport: "Indira Gandhi International Airport, about the same distance from most South and West Delhi homes (to be verified)",
    station: "New Delhi station for most long-distance trains, and Anand Vihar for those from the east (to be verified)",
    stayDays: "To be confirmed by the partner. One night is common for a breast lift {pending}",
    metro: "Much of Delhi and the NCR is on the Metro network (to be verified). A crowded coach is a risk for a tight, sore chest, so plan a private car in the first two weeks.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Choose a review slot before the evening rush" },
      { from: "East Delhi and Noida", time: "40 to 90 min", tip: "Ask whether a dressing check can be done close to home" },
      { from: "West Delhi", time: "40 to 80 min", tip: "A family driver beats a cab for the ride home" },
    ],
    privacyNote: "Delhi's size makes it easy to take two weeks away unnoticed. Ask that the procedure name stays off messages and invoices sent to your workplace.",
    mapCaption: "Delhi and NCR travel routes to the facility, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Delhi facility, if any, will do breast lifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: how mammography and breast ultrasound are arranged at the partner facility", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi summer temperatures by month (India Meteorological Department records)", source: "", asOf: "" },
  ],
  usefulness: "For women in Delhi and the NCR who are comparing surgeons, want to know whether a lift alone or a lift with an implant fits them, and need to plan screening records, leave and a car for the first weeks.",
  localCopy: [
    "In Delhi the same word breast lift can mean three different operations, so the quote has to say which one.",
    "A Delhi patient over forty should ask who reviews her screening before the date is fixed.",
    "A surgical bra in a Delhi June is a hot problem that deserves a plan.",
  ],
  localNotes: [
    { heading: "One word, three operations", text: "In Delhi, quotes for a breast lift can describe a lift alone, a lift with an implant or an implant that is sold as a lift. Ask each surgeon for the scar pattern, the implant decision and the stages in writing." },
    { heading: "Screening records", text: "Bring any earlier mammogram or ultrasound reports to the first visit. A surgeon may ask for new imaging before the operation, and an abnormal result changes the plan. {pending}" },
    { heading: "Summer and the surgical bra", text: "A close bra worn day and night in Delhi's hot months is hard to bear. Ask for a cotton lining, ask how to wash the bra and ask which clothes to buy in advance." },
    { heading: "Staying out of sight", text: "Two weeks at home can pass unnoticed in a big city. Decide what you will tell colleagues, neighbours and family. How much you share is your choice." },
  ],
  sections: [
    {
      heading: "Asking what the quote really covers",
      paragraphs: [
        "In a city with so many plastic surgeons, three quotes for a breast lift can describe three operations. One may be a lift around the areola only. Another may be a vertical lift. A third may include an implant. The totals differ for good reasons that do not show in the headline figure.",
        "Ask each surgeon to write the scar pattern, the implant decision, the stages and the nights in hospital. Compare totals only after the scope matches. We rank no surgeons and recommend none.",
      ],
    },
    {
      heading: "Lift, implant or both",
      paragraphs: [
        "Delhi surgeons hold different views on whether to combine a lift with an implant in one operation. Some prefer two stages to protect the nipple blood supply and the shape. Others combine them for people who are fit and want one recovery. Ask your surgeon for the reasons, and ask what a second stage costs.",
        "If you want more fullness, say so at the first visit. If you want only height, say that. The plan follows from your answer.",
      ],
    },
    {
      heading: "Screening and the first consultation",
      paragraphs: [
        "A surgeon may advise a breast ultrasound or a mammogram before a lift, depending on your age and family history. Delhi has many imaging centres, and some patients arrive with several reports from different places. Bring them all, in date order.",
        "Ask who reads the images, whether they are in the quote and how long before the date they are needed. A finding that needs more tests can move the date.",
      ],
    },
    {
      heading: "Hot months and a surgical bra",
      paragraphs: [
        "A surgical bra goes on after the operation and stays for weeks. In Delhi from April to June, a close garment and fresh dressings trap sweat, and prickly heat is a common complaint. Ask what to wear under it, how many to buy and when you can change to a softer bra.",
        "In winter the problem is the opposite: front-opening layers are easier to manage than a pullover. Plan clothes before the date.",
      ],
    },
    {
      heading: "A car for the first two weeks",
      paragraphs: [
        "The first ride home is easier in a private car, with a family member beside you. A seat belt across a tender chest is uncomfortable, and a jolting flyover is worse. Ask the hospital about a small pillow to place between the belt and the breast.",
        "Book the first review for an hour when the roads are clear. If you live across the river or in Noida, ask whether the dressing can be checked closer to home. {tbc}",
      ],
    },
    {
      heading: "Sports, support and returning to exercise",
      paragraphs: [
        "Delhi runs and yoga classes fill many mornings, and a healing breast needs support. Ask when you can walk briskly, when a sports bra is allowed and when stretching above the shoulders can begin. Yoga poses that load the chest wait longer than walking.",
        "Bring the exercise you do to the consultation, so the surgeon can set dates that match it.",
      ],
    },
  ],
};

const blGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Breast Lift in Gurgaon: Cost, Recovery, Risks",
  h1: "Breast lift in Gurgaon",
  metaDescription: "Breast lift in Gurgaon: sample cost lines, lift alone or with an implant, working mothers, school runs and domestic help, and travel from Delhi and Faridabad.",
  intro: "The sample total for a breast lift in Gurgaon depends on the scar pattern, any implant and the nights you stay. A partner facility in Gurgaon is still to be confirmed, and no price is shown until then. Many patients here are working mothers, so the plan has to cover school runs, a domestic helper's hours and a few weeks without lifting a child.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Gurgaon has no confirmed partner facility yet. Several large hospital campuses sit on the main roads. Check which one has a plastic surgery team and theatre time for a breast lift.",
    partners: [{ type: "Hospital campus with theatre and overnight beds in Gurgaon (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Weekend and evening reviews", why: "Working mothers need visits outside office hours", ask: "Can drains and dressings be checked on a Saturday, and who is on call after hours?" },
      { check: "Written scope", why: "Quotes use lift and implant loosely", ask: "Does this quote say lift alone or lift with an implant, and in how many stages?" },
      { check: "Room for a helper", why: "A family member or helper may need to stay with you", ask: "Can an attendant stay in my room, and for how many nights?" },
    ],
  },
  travel: {
    intro: "People come to Gurgaon from Delhi, Faridabad and Noida, and the highway timetable becomes the plan. The questions are how to travel with a tight chest and how to fit reviews between school pickups and office hours.",
    airport: "Indira Gandhi International Airport, a 20 to 45 minute road trip depending on traffic (to be verified)",
    station: "Gurugram railway station, with Delhi's main stations a short drive away (to be verified)",
    stayDays: "To be confirmed by the partner. One night is common for a breast lift {pending}",
    metro: "Gurgaon has Yellow Line stations and a separate Rapid Metro loop (to be verified). Take a private car for the first ride home.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Skip the morning and evening highway peaks" },
      { from: "Faridabad", time: "60 to 100 min", tip: "Pick a mid-morning review slot" },
      { from: "Noida", time: "70 to 130 min", tip: "Ask whether the dressing check can be done nearer home" },
    ],
    privacyNote: "A week away is simple to explain at a busy office. Ask about a quiet discharge and a letter that names the operation only as far as your employer needs.",
    mapCaption: "Highway routes into Gurgaon, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Gurgaon facility, if any, will do breast lifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: dated peak-hour travel times to Gurgaon hospital areas", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Rapid Metro and Yellow Line stops near the partner facility", source: "", asOf: "" },
  ],
  usefulness: "For working mothers in Gurgaon who want a breast lift planned around school hours, a domestic helper, office leave and a few weeks without lifting a child.",
  localCopy: [
    "A Gurgaon plan starts with the school run, because lifting a child into a car is off limits for weeks.",
    "A domestic helper in a Gurgaon flat can do the lifting, and the plan should say which tasks are hers.",
    "A breast lift on a Friday looks neat on a calendar, and Monday morning looks less so.",
  ],
  localNotes: [
    { heading: "The school run", text: "Many Gurgaon mothers drive or ride with children every day. Lifting a child into a car seat strains the chest. Ask who will do it for the first weeks, and ask when you can drive. {pending}" },
    { heading: "Domestic help", text: "A cook or a helper may come for a few hours a day. Decide which tasks they will take over, such as lifting pots, carrying water or laundry, and which can wait. Agree this before the date." },
    { heading: "Corporate leave", text: "A breast lift usually needs one to two weeks away from a desk. Check the type of leave that applies and whether a certificate is needed, before you pay a booking amount." },
    { heading: "Reviews at the edge of the day", text: "Dressings and drains need visits in the first fortnight. Ask for early or late slots, and ask who answers the phone on a weekend." },
  ],
  sections: [
    {
      heading: "The school run and the first month",
      paragraphs: [
        "A breast lift limits how much you lift and how high you reach for about six weeks, and the surgeon sets your dates. For a Gurgaon mother with a child in a car seat or a school bag to carry, that is a long time. Decide who lifts, who drives and who stays home with a sick child.",
        "Plan with the school calendar. A spring break or a summer holiday is a convenient window for some families. Others use the long weekend around a public holiday. Whichever you choose, add a spare week.",
      ],
    },
    {
      heading: "What a domestic helper can and cannot do",
      paragraphs: [
        "A helper in a Gurgaon flat is often the difference between a calm first fortnight and a hard one. She can lift the water jug, fold laundry and cook, and she cannot make medical decisions. Write down the tasks you hand over and the hours she is there.",
        "Decide in advance who watches your wound and who calls the surgeon. That should be a family member or a nurse, and not a helper who has no medical training.",
      ],
    },
    {
      heading: "Leave, laptops and the first week",
      paragraphs: [
        "Some assume they can work from home in week one. A tight chest, drowsiness from medicines and a limit on reaching make that harder than it sounds. Ask the surgeon when you can sit and type for an hour. Keep the laptop on a table at chest height, so you do not reach.",
        "If your job has a fixed deadline, put the operation outside it. Swelling does not read your diary.",
      ],
    },
    {
      heading: "Scars and the office wardrobe",
      paragraphs: [
        "Scars sit around the areola, down the breast and sometimes under the fold. Gurgaon offices vary in dress, and some people want a neckline that hides the scars. Ask the surgeon to show you where each scar will sit, and ask how long they stay pink and raised.",
        "For the first weeks, front-opening tops are easier. A sports-style bra may replace the surgical bra later, when the surgeon agrees.",
      ],
    },
    {
      heading: "Privacy in a high-rise building",
      paragraphs: [
        "Gurgaon residential towers share lifts and lobbies, and neighbours notice who goes out and when. You do not have to explain a breast operation to anyone. Ask the hospital to use a plain description on messages and parcels.",
        "How much you share is your choice. The surgeon needs your full history, and nobody else does.",
      ],
    },
    {
      heading: "Travel and flights after a lift",
      paragraphs: [
        "Gurgaon has many frequent flyers. A flight soon after surgery raises the chance of clots and strains the chest when lifting a bag. Ask when you may fly and how to manage luggage, and plan for a person to lift your bag for the first weeks.",
        "If a work trip is fixed, tell the surgeon at the first visit, since it may change the date.",
      ],
    },
  ],
};

const blLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Breast Lift in Lucknow: Cost, Recovery, Risks",
  h1: "Breast lift in Lucknow",
  metaDescription: "Breast lift in Lucknow: sample cost lines, lift alone or with an implant, privacy in a joint family, blouses and sarees after surgery and travel from nearby districts.",
  intro: "The sample total for a breast lift in Lucknow depends on the scar pattern, any implant and the nights you stay. A partner facility in Lucknow is still to be confirmed, and no price is shown until then. Many women here come from districts around the city and live in joint families, so privacy, clothing and a place to stay shape the plan.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Lucknow has no confirmed partner facility yet. A breast lift needs a hospital with a theatre and overnight beds. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital with theatre and overnight beds in Lucknow (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Privacy on the ward", why: "A breast operation is personal, and ward rules differ", ask: "Will I have a female nurse, a private room or a curtain, and who may enter?" },
      { check: "Written scope", why: "Quotes use lift and implant loosely", ask: "Does this quote say lift alone or lift with an implant, and in how many stages?" },
      { check: "Review plan for out-of-town patients", why: "Dressing and drain checks come soon after discharge", ask: "Can reviews be fixed on a single day, and who answers calls after hours?" },
    ],
  },
  travel: {
    intro: "Women come to Lucknow from Barabanki, Sitapur, Hardoi, Raebareli and Unnao, and some from Kanpur. Before the operation, work out where you will sleep until the first review and which female relative will stay with you.",
    airport: "Chaudhary Charan Singh International Airport at Amausi, south of the city centre (to be verified)",
    station: "Charbagh and Lucknow Junction stations, depending on the train (to be verified)",
    stayDays: "To be confirmed by the partner. One night is common for a breast lift {pending}",
    metro: "Lucknow's metro follows a north to south line (to be verified). A family car is easier for a person with a tight chest and a surgical bra.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "The first review is a manageable day trip" },
      { from: "Sitapur", time: "90 to 150 min", tip: "Plan a short stay in Lucknow for the first review week" },
      { from: "Raebareli", time: "90 to 150 min", tip: "Ask for a written plan a local doctor can follow" },
    ],
    privacyNote: "A few days with relatives in the city can spare you awkward questions at home. Ask the hospital to avoid naming the procedure in calls or messages.",
    mapCaption: "District roads into Lucknow, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Lucknow facility, if any, will do breast lifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: where relatives can stay near the facility, and what it costs", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether female surgeons and nurses are available at the partner facility", source: "", asOf: "" },
  ],
  usefulness: "For women in Lucknow and nearby districts who want to know how a breast lift fits a joint family, how to manage clothing and privacy at home, and where to stay between discharge and the first review.",
  localCopy: [
    "A Lucknow plan begins with privacy, because a breast operation is personal and a joint family is close.",
    "Blouses and sarees change after the operation, and the tailor needs a fortnight's notice.",
    "A woman from a district town should ask who in her own town can check a wound.",
  ],
  localNotes: [
    { heading: "A joint family at home", text: "Many Lucknow homes have several adults sharing a house. You may want only one or two people to know the details. Decide who helps you dress and bathe, and who may see the dressings. How much you share is your choice." },
    { heading: "Blouses, sarees and kurtas", text: "A surgical bra and swelling change how clothes fit. Front-opening blouses and loose kurtas are easier for the first weeks. Ask your tailor early, and avoid tight fits and heavy dupattas on the chest. {pending}" },
    { heading: "A female surgeon or nurse", text: "Some women prefer a female surgeon or nurse. Ask whether one is available, and whether the choice affects the date or the price. We name no surgeon and make no recommendation. {tbc}" },
    { heading: "Barabanki, Sitapur and Hardoi", text: "These towns send patients to Lucknow. A short stay near the facility for the first review avoids a long ride with a tight chest. Ask what a stay costs. {tbc}" },
  ],
  sections: [
    {
      heading: "Privacy in a joint family",
      paragraphs: [
        "In many Lucknow households, the whole family knows when someone goes to hospital. A breast lift is a personal operation, and you may want to share the details with one trusted person. Decide in advance what you will say to elders and to children, and who will care for you at night.",
        "Ask the hospital whether a relative may stay in your room, and what the visiting rules are. How much you share is your choice. The surgeon needs your full history, and nobody else does.",
      ],
    },
    {
      heading: "Clothes, blouses and the tailor",
      paragraphs: [
        "After a breast lift, a surgical bra and some swelling make a standard blouse uncomfortable. Many women switch to front-opening blouses and loose kurtas for weeks. A saree blouse with a hook at the front, cut a little loose, works for some. Ask the surgeon what to avoid, such as underwires and tight bands over the scars.",
        "Speak to your tailor at least two weeks before the date, and keep the old blouses aside. Swelling means your size may change a little in the first month.",
      ],
    },
    {
      heading: "After weaning, in a family that watches the calendar",
      paragraphs: [
        "Many patients ask about a lift after a baby. Lucknow families often count months since delivery and since the last feed. A surgeon decides when the breasts have settled, and a typical advice is to wait for a period after weaning. Ask for the timing in writing. {pending}",
        "If another pregnancy is planned, say so. A later pregnancy can change a lifted breast again, and the surgeon may advise waiting.",
      ],
    },
    {
      heading: "Staying near the hospital",
      paragraphs: [
        "A woman from Sitapur or Hardoi may face a long road home with a tight chest. Many arrange a night with a relative in Lucknow, or a guest house near the hospital. Ask the price of a stay and whether a relative may sleep in your room the first night.",
        "Write down the dates of the first review and the drain check before the operation date is fixed. Ask for a written plan that a doctor in your own town can follow.",
      ],
    },
    {
      heading: "Weddings, festivals and fasting",
      paragraphs: [
        "Wedding seasons and festivals fill the Lucknow calendar. A breast lift takes weeks to settle, and the scars stay pink for months. A date just before an event is risky. Many surgeons suggest a gap of several months. {pending}",
        "When a festival falls close to the date, check with the surgeon which rituals and meals fit the first two weeks. Fasting needs a particular question, since anaesthesia leaves you depleted.",
      ],
    },
    {
      heading: "Feeding, weaning and timing with elders",
      paragraphs: [
        "In many Lucknow households the elders have views on feeding and weaning. A lift is planned after feeding has ended, and the family may ask why the wait is needed. The surgeon can explain it, and a clear explanation helps everyone agree on the date.",
        "Ask whether a second baby is expected, and be frank with the family about it, since that changes the advice.",
      ],
    },
  ],
};

const blKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Breast Lift in Kanpur: Cost, Recovery, Risks",
  h1: "Breast lift in Kanpur",
  metaDescription: "Breast lift in Kanpur: sample cost lines, lift alone or with an implant, sweat and heat under a surgical bra, stairs at home and travel from Unnao.",
  intro: "The sample total for a breast lift in Kanpur depends on the scar pattern, any implant and the nights you stay. A partner facility in Kanpur is still to be confirmed, and no price is shown until then. People here often plan around the hot months, the stairs at home and the question of whether to travel to a larger city.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "Kanpur has no confirmed partner facility yet. A breast lift needs a hospital with a theatre and overnight beds. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital with theatre and overnight beds in Kanpur (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Experience with breast surgery", why: "A lift is a precise operation that protects the nipple blood supply", ask: "How often does your team do breast lifts, and who handles a problem?" },
      { check: "Cooling and cleanliness", why: "A surgical bra and dressings in heat need care", ask: "Is the ward air-conditioned, and how often are dressings changed?" },
      { check: "Written scope", why: "Quotes use lift and implant loosely", ask: "Does this quote say lift alone or lift with an implant, and in how many stages?" },
    ],
  },
  travel: {
    intro: "Most visitors to a Kanpur hospital come from the city, Unnao or Kanpur Dehat. A tight chest makes the stairs at home hard work, and dressing reviews have to land on days when the family can bring you.",
    airport: "The airport at Chakeri is small and has limited flights (to be verified). Lucknow's airport is the main alternative",
    station: "The main station is Kanpur Central",
    stayDays: "To be confirmed by the partner. One night is common for a breast lift {pending}",
    metro: "The metro in Kanpur covers a section of the city (to be verified). With a surgical bra and a tight chest, a cab or family car is easier.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Book the first review early to miss the bridge traffic" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "Ask whether a nearby doctor can check the dressing" },
      { from: "Lucknow", time: "90 to 150 min", tip: "Lucknow surgeons are worth a second opinion" },
    ],
    privacyNote: "A week at home is easy to explain as rest. Ask the hospital to keep the procedure out of its phone calls and texts.",
    mapCaption: "Roads from Unnao and nearby towns into Kanpur, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Kanpur facility, if any, will do breast lifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: how hot and humid each month is in Kanpur (India Meteorological Department)", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: time by road from Kanpur to Lucknow, and the date it was checked", source: "", asOf: "" },
  ],
  usefulness: "For women in Kanpur and nearby towns who want to know how heat and sweat affect scars under a surgical bra, how stairs and household work fit the first weeks, and how reviews work if the surgeon is in another city.",
  localCopy: [
    "In Kanpur the first plan is heat, because a surgical bra worn in May causes rash and slows a restful recovery.",
    "A first-floor bedroom with a narrow stair is a problem for a woman who cannot raise her arms.",
    "A Kanpur patient comparing a local surgeon with one in Lucknow should count the road trips for dressing checks.",
  ],
  localNotes: [
    { heading: "Sweat under the bra", text: "From April to June Kanpur is very hot. A surgical bra and dressings trap sweat, and rash near the scars is common. Ask what to wear under the bra, how to dry it and when to call. {pending}" },
    { heading: "Stairs and the railing", text: "Many Kanpur homes have a bedroom above the ground floor. Climbing stairs is possible with help, but pulling on a railing with the arms is not. Ask whether a ground-floor room can serve for the first fortnight." },
    { heading: "Unnao and Kanpur Dehat", text: "Living outside Kanpur, ask for the dressing review on a day you can travel. With a written plan, a doctor near home can check the dressings if you cannot get back in time." },
    { heading: "A Lucknow second opinion", text: "The nearest other city we write about is Lucknow. Surgeons in both cities can be compared once each gives the same written scope: the scar pattern, any implant and the nights." },
  ],
  sections: [
    {
      heading: "Planning around a Kanpur year",
      paragraphs: [
        "A close bra worn day and night is the difficulty here. In May it sticks to the skin, in the monsoon the skin under it stays damp and in a December fog the road to the review crawls. The surgeon sets the date on medical grounds, and the season is a fair thing to raise at the visit.",
        "A cooler month is a bonus when the surgeon agrees.",
      ],
    },
    {
      heading: "Scars, sweat and rash",
      paragraphs: [
        "Scars around the areola and under the breast sit where skin folds and sweat collects. In Kanpur's heat this is where rash begins. Ask the surgeon how to keep the area dry, what powder or cloth is acceptable and what to do if the scar line looks red or wet.",
        "Keep a clean cotton cloth between skin and bra if the surgeon agrees. Do not apply creams to the wound unless you are told to.",
      ],
    },
    {
      heading: "Stairs, floors and household work",
      paragraphs: [
        "After a lift you cannot pull yourself up with your arms. Many Kanpur homes have bedrooms upstairs and no lift. Ask whether the ground floor can serve as your room for the first fortnight, and who helps you on the stairs on discharge day.",
        "Pressure cookers, gas cylinders, buckets and a toddler are all lifts. Decide who does them for the first weeks, and whether a relative can stay with you.",
      ],
    },
    {
      heading: "Comparing a local surgeon with Lucknow",
      paragraphs: [
        "Some people prefer to stay in Kanpur for the sake of reviews. Others travel to Lucknow or Delhi for more choice. Count the full cost of each, including the road, a night's stay, an attendant and the dressing checks you will need.",
        "Whichever you pick, get a written plan, a named person to call and a doctor in Kanpur who can see you if something goes wrong.",
      ],
    },
    {
      heading: "A quiet recovery in a close neighbourhood",
      paragraphs: [
        "Visitors drop in without warning in many Kanpur homes. You owe nobody an account of a breast operation. Tell callers you are resting, and let a family member answer the door. Some women spend the first days at a relative's house.",
        "Messages from the hospital should not name the procedure. The surgeon has to know everything about your health, and the neighbours do not.",
      ],
    },
    {
      heading: "Tailor-made blouses and clothing choices",
      paragraphs: [
        "Kanpur has many tailors who stitch blouses to measure. After a lift, ask for front-opening designs, soft lining and loose cuts, and book the tailor before the date. A well-fitted blouse holds a surgical bra in place without rubbing the scars.",
        "Avoid heavy embroidery on the chest for the first weeks, and ask the surgeon when you can return to your usual styles.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ cost lines and cost page
const blCosts: CostLine[] = [
  line(T, 1, "Consultation and examination", "The surgeon and the hospital"),
  line(T, 2, "Breast ultrasound or mammogram before surgery", "Which test and where it is done"),
  line(T, 3, "Lift around the areola only, usual total", "Scope, anaesthesia and stay"),
  line(T, 4, "Vertical lift, usual total", "Operating time and nights"),
  line(T, 5, "Anchor lift, usual total", "Scar length, operating time and nights"),
  line(T, 6, "Add-on: implant in the same operation", "Implant type and operating time"),
  line(T, 7, "Surgical bra, dressings and follow-up visits", "Ask in writing before you book"),
  line(T, 8, "Second stage or touch-up", "Ask whether the first quote covers it"),
];

export const breastLiftCostPage: NationalCostPage = {
  seoTitle: "Breast Lift Cost in India: What Sets the Total Bill",
  metaDescription: "How breast lift cost is built: scar pattern, implant or none, nights in hospital, screening and follow-up. Sample ranges are labelled and dated once real quotes exist.",
  h1: "Breast lift cost in India",
  answer: "The total depends on the type of lift, whether an implant is added, the nights you stay and the screening you need. There is no price on this page yet. Real quotes will bring a dated range that replaces this note.",
  unit: "total",
  rangeHeading: "Sample totals by type of breast lift",
  rangeCaption: "Read each line as its own case. They do not sum to one price.",
  planner: {
    heading: "Build the quote you are given line by line",
    formula: "Total = surgeon + anaesthesia + theatre + nights x room rate + implant (if any) + bra + screening + follow-up",
    steps: [
      "Ask which scar pattern the quote covers and whether an implant is included.",
      "Find out how many nights the quote assumes and what a further night costs in your room.",
      "Check that the implant, a second stage and screening tests are separate lines.",
      "Ask what follow-up visits, drains and dressings are in the price.",
      "Then add what the quote omits: GST, medicines on discharge and tests before surgery.",
    ],
  },
  extraSections: [
    {
      id: "read-the-quote",
      heading: "Reading two breast lift quotes side by side",
      tocLabel: "Reading two quotes",
      lead: "Two quotes can both say breast lift and describe different operations. The table lists the lines that most often differ.",
      table: {
        caption: "What to look for in each line of a quote.",
        head: ["Line", "What may differ between quotes", "What to ask"],
        rows: [
          ["Scar pattern", "Around the areola in one, vertical or anchor in another, under one name", "Which cuts and which scars are in this price?"],
          ["Implant", "Included in one quote, a separate line in another, missing from a third", "Is an implant in this price, and which material and size?"],
          ["Stages", "One operation in one quote, two in another", "How many operations are in the price, and what is the second?"],
          ["Nights", "Day care in one quote and two nights in another", "What is the price of an extra night, and in which room?"],
          ["Screening", "Included in one, billed separately in another", "Are the mammogram or ultrasound in the price?"],
          ["Revision allowance", "A free touch-up in one quote, none in another", "What do I pay if a scar or the nipple position needs correcting?"],
        ],
      },
    },
  ],
  factors: [
    { factor: "Type of lift", why: "A short scar pattern is a smaller operation than a vertical or anchor pattern, and operating time changes the fee." },
    { factor: "Implant", why: "Adding an implant lengthens the operation and adds the cost of the device and its record." },
    { factor: "Stages", why: "A lift followed by a second operation means two theatre bookings and two recoveries." },
    { factor: "Nights in hospital", why: "Much of the facility bill comes from the room type and the number of nights." },
    { factor: "Anaesthesia", why: "A longer operation and a more complex health history change the anaesthesia fee." },
    { factor: "Surgeon and team", why: "Fees reflect the surgeon's training, experience and assisting team. No surgeon is ranked here." },
    { factor: "Screening and tests", why: "Imaging before surgery adds a fee, and some quotes do not include it." },
    { factor: "City and facility", why: "Fees vary by city because rents, wages and hospital type differ." },
  ],
  notIncluded: [
    "An implant, if added",
    "A second stage or a touch-up",
    "Breast ultrasound or mammogram",
    "A second surgical bra",
    "Extra nights in hospital",
    "Blood tests and the anaesthesia fitness check",
    "Medicines after discharge",
    "GST, if shown separately",
  ],
  compareQuotes: [
    "Have each hospital name the scar pattern and say whether an implant is part of the plan.",
    "Compare totals for the same type, the same stages and the same nights.",
    "Check the operating surgeon's registration in the public register.",
    "Ask what a return to theatre or a second stage would cost.",
    "Hold payment until after a physical examination.",
  ],
  insurance: "Health policies do not usually pay for a breast lift done for cosmetic reasons. Read the wording and put the question to your insurer in writing.",
  payment: "Terms for instalments are set by hospitals and lenders and are not listed on this page. GST wording awaits confirmation. {tbc}",
  method: "At present the page shows no price. A line added later will carry the source type, the count of data points and the collection date, and the label stays in place until three dated points from different sources are in hand. Competitor figures are not used, and cities are never mixed.",
  faqs: [
    { q: "What is included in a breast lift price?", a: "Typically the surgeon, anaesthesia, theatre, hospital stay and basic dressings. An implant, screening, a second surgical bra, medicines and extra visits can be separate. Ask for a written list." },
    { q: "Does a lift with an implant cost more than a lift alone?", a: "Usually yes, since the implant and the extra operating time add to the bill. Compare quotes for the same scope." },
    { q: "Does insurance cover a breast lift?", a: "Usually not for cosmetic reasons. Check the policy wording and ask in writing." },
    { q: "Why do two hospitals quote different totals?", a: "The scar pattern, the implant, the stages, the nights and the room may differ. Ask for line items and compare like with like." },
    { q: "Is a mammogram included?", a: "Only if the quote says so. Ask which tests are needed and who pays for them." },
    { q: "Can I pay in instalments?", a: "Some hospitals and lenders allow it. Terms vary and are not shown here." },
  ],
  sources: [NMC_SOURCE],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 3 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "bflift-what", 1, "What is the difference between a breast lift and a breast augmentation?", "A lift raises the breast and the nipple and removes extra skin, with little change in size. An augmentation adds volume with an implant or fat. Some people have both. See the [breast augmentation page](/breast-augmentation)."),
  faqRow(T, null, "bflift-baby", 2, "How long after a baby should I wait?", "A surgeon decides. Many advise waiting until breastfeeding has stopped for some months and weight is stable. Bring your delivery and feeding history to the consultation. {pending}"),
  faqRow(T, null, "bflift-scar", 3, "Where are the scars and will they show?", "Around the areola, often down the breast and sometimes under the fold. They fade over many months, and how much varies. A surgeon can draw them on you before you decide."),
  faqRow(T, null, "bflift-nipple", 4, "Will I lose feeling in the nipple?", "Feeling can change. Some people have numbness for months, and a few lose some feeling for good. Ask your surgeon what to expect for your type of lift."),
  faqRow(T, null, "bflift-feed", 5, "Can I breastfeed after a breast lift?", "Some people can and some produce less milk. It depends on the type of lift and on your own breast tissue. Ask before you decide, especially if you plan another baby."),
  faqRow(T, null, "bflift-implant", 6, "Do I need an implant with my lift?", "Not every lift needs one. A surgeon asks whether you want more fullness as well as height. The decision is yours, with the surgeon's advice."),
  faqRow(T, null, "bflift-last", 7, "How long does a breast lift last?", "Breasts keep changing with age, weight and pregnancy, so there is no fixed answer. Ask your surgeon what to expect for you. {pending}"),
  faqRow(T, null, "bflift-hi-kharcha", 8, "Breast lift ka kharcha kis par depend karta hai?", "Lift ke type par, implant lagega ya nahi us par, hospital mein kitni raat rukna hai us par, aur screening tests par. Quote mein har line likhwa lein. Dekhein [cost page](/cost/breast-lift)."),
  faqRow(T, null, "bflift-hi-rest", 9, "Breast lift ke baad kitne din rest karna padta hai?", "Aam taur par office ka kaam 1 se 2 hafte baad shuru hota hai, lekin yeh surgeon tay karta hai. Bhaari saaman aur bachche ko uthana kai hafte baad hi hota hai. {pending}"),
  faqRow(T, null, "bflift-hi-delivery", 10, "Delivery ya doodh pilane ke baad breast lift kab kara sakte hain?", "Yeh surgeon dekhkar batate hain. Aksar doodh pilana band hone ke kuch mahine baad aur weight stable hone par hi plan kiya jata hai. Delivery ke papers saath le jaayein."),

  // ---- Delhi
  faqRow(T, "delhi", "bflift-del-quotes", 20, "Why do Delhi quotes for a breast lift differ so much?", "The scar pattern, the implant, the stages and the nights may differ. Ask each surgeon for the same written scope and compare totals after that."),
  faqRow(T, "delhi", "bflift-del-screen", 21, "Do I need a mammogram before a lift?", "A surgeon decides by age and family history. Bring any earlier reports, and ask who reads them and whether they are in the quote."),
  faqRow(T, "delhi", "bflift-del-summer", 22, "How do I manage the surgical bra in summer?", "Ask what to wear under it, how to wash it and when you can change to a softer bra. A cotton lining helps some people."),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "bflift-ggn-school", 20, "Who drives my child to school in the first weeks?", "Plan for a partner, a relative or a driver. Lifting a child and driving are limited for weeks. Ask your surgeon for your dates. {pending}"),
  faqRow(T, "gurgaon", "bflift-ggn-helper", 21, "What can my domestic helper do after a lift?", "Lifting, laundry and cooking, according to what you agree. She cannot watch your wound. Ask a family member or a nurse to do that."),
  faqRow(T, "gurgaon", "bflift-ggn-leave", 22, "How much leave should I plan?", "Often one to two weeks off, then a gradual return. The surgeon sets yours. Check your leave type and whether a certificate is needed. {pending}"),

  // ---- Lucknow
  faqRow(T, "lucknow", "bflift-lko-family", 20, "How do I keep the details private in a joint family?", "Decide who needs to know and who helps you dress and bathe. You do not have to share more than you wish. The surgeon still needs your full history."),
  faqRow(T, "lucknow", "bflift-lko-blouse", 21, "What should I tell my tailor?", "Ask for front-opening blouses and loose kurtas, and book the tailor two weeks ahead. Your size may change a little in the first month."),
  faqRow(T, "lucknow", "bflift-lko-district", 22, "I live in Sitapur or Hardoi. Do I need to stay in Lucknow?", "Many people stay near the hospital until the first review. On returning home, carry a written plan and a doctor in your town who can look at the dressings."),

  // ---- Kanpur
  faqRow(T, "kanpur", "bflift-knp-heat", 20, "Is a surgical bra manageable in a Kanpur summer?", "It is hot, and rash is common. Ask what goes under it, how to dry it between washes and whether a cooler room would help."),
  faqRow(T, "kanpur", "bflift-knp-stairs", 21, "My bedroom is upstairs. Is that a problem?", "It makes the first fortnight harder. Ask about a ground-floor room, and plan help for the stairs on discharge day."),
  faqRow(T, "kanpur", "bflift-knp-lko", 22, "Should I compare Kanpur with Lucknow?", "Many people do. Line the two plans up on scar pattern, nights and follow-up, with each item written out."),
];

export const breastLift: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Breast Lift: Types, Recovery by Week, Risks",
      description: "How a breast lift works, scar patterns, with or without an implant, timing after pregnancy and weight loss, nipple position, a week-by-week recovery calendar and risks. Results vary.",
      cityTitle: "Breast Lift in {city}: Cost, Recovery, Risks",
    },
    content: breastLiftContent,
    display: breastLiftDisplay,
    deskWork: "About 1 to 2 weeks, to be confirmed by the reviewer",
    costPage: breastLiftCostPage,
    costFactors: breastLiftCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: blCosts,
  faqs,
  cityPages: [blDelhi, blGurgaon, blLucknow, blKanpur],
};
