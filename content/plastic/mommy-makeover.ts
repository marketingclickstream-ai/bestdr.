import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// Mommy makeover: a plan that combines breast and abdominal procedures after pregnancy. Hub, four city pages, cost lines,
// FAQs and the national cost page.
// Rules applied: no outcome promise, no counts, no named facility, doctor, brand or manufacturer, no figure for price.
// TODO-VERIFY: every limit on operating time, every day and week range, the stay, the waiting time after breastfeeding and the
// staging advice are general descriptions for the plastic surgeon reviewer to confirm or replace. Marked {pending} where they are shown.

const T = "mommy-makeover";

export const mommyDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What a mommy makeover changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar for a mommy makeover, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/mommy-makeover#risks",
  priceLabel: "Mommy makeover plan, usual total bill",
  priceLinkText: "Other combinations and stages",
  costMode: "options",
  costHeading: "What a mommy makeover costs, by combination",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Common combinations and how they are staged",
    techniquesCaption: "Plain differences between the usual plans. A surgeon decides what can be done together for you.",
    tocTechniques: "Combinations and stages",
  },
  tocLabels: { surgery: "What it changes", choices: "Combinations and situations" },
};

export const mommyContent: TreatmentContent = {
  dek: "A mommy makeover is a plan that combines operations on the breasts and the abdomen after pregnancy, most often a [tummy tuck](/tummy-tuck) with a [breast lift](/breast-lift), an implant or a reduction, and sometimes liposuction. It is not one standard operation. The [cost](/cost/mommy-makeover) depends on which parts are chosen and whether they are done together or in stages. A plastic surgeon decides what suits you, and recovery is longer than for one operation alone {pending}.",

  shortAnswers: [
    { q: "What is in it?", a: "A mix chosen from a tummy tuck, a breast lift, breast implants or reduction and liposuction. No two plans are the same.", href: "#surgery", linkText: "What it changes" },
    { q: "Together or in stages?", a: "A surgeon weighs how long you can stay under anaesthesia and how much you can recover from at once. Many plans are split.", href: "#staging", linkText: "Staging and limits" },
    { q: "Who should wait?", a: "Anyone breastfeeding, planning another baby, still losing weight or unable to arrange weeks of help at home.", href: "#who-waits", linkText: "Who should wait" },
    { q: "What about my children?", a: "You cannot lift them for weeks. The plan needs named people for lifting, driving and nights.", href: "#leave-childcare", linkText: "Leave and childcare" },
  ],

  operation: {
    lead: "A mommy makeover is a set of operations under general anaesthesia. A surgeon tightens the abdomen and removes extra skin, reshapes and lifts the breasts, changes their size with an implant or a reduction if planned, and may add liposuction. A surgeon decides what is done, whether it is done together and whether it suits you.",
    body: "Each part leaves its own scars, which stay for life and fade over many months. The plan treats changes that came with pregnancy and breastfeeding. It does not treat weight, and it does not stop later changes. Read about each part on its own page: [tummy tuck](/tummy-tuck), [breast lift](/breast-lift), [breast augmentation](/breast-augmentation), [breast reduction](/breast-reduction) and [liposuction](/liposuction).",
    caption: "The breasts and the abdomen, and the areas a combined plan may treat.",
    ask: "Which parts do you advise for me, which in one operation and which later, and what is the longest time you plan to keep me under anaesthesia?",
    how: [
      "Consultation: the surgeon examines the breasts and the abdomen, checks for muscle separation and hernia, and asks about pregnancies, breastfeeding, weight and past surgery.",
      "Planning: you rank what bothers you most. The surgeon proposes which parts to combine and which to leave for later.",
      "Fitness check: blood tests, a check for anaemia, clot risk and an anaesthesia assessment. Smoking, diabetes, thyroid and blood thinners are reviewed.",
      "Marking: while you stand, the surgeon draws every planned scar and the new nipple position.",
      "Anaesthesia: general anaesthesia. The anaesthetist explains the plan, the expected length and the risks.",
      "Operation: the planned parts are done in an order the surgeon explains. Some surgeons work with a second surgeon to shorten the time.",
      "Stay: a hospital stay of one or more nights is common, longer than for one operation alone {pending}.",
    ],
    whoItSuits: [
      { term: "Changes from pregnancy", text: "Adults whose breasts have dropped or lost fullness and whose abdomen has loose skin or stretched muscle after pregnancy, and who want both addressed." },
      { term: "Finished with pregnancy and feeding", text: "People who do not plan another baby soon and who have stopped breastfeeding for the period the surgeon advises." },
      { term: "Stable weight and good health", text: "People whose weight has held for some time, who do not smoke and whose blood count, diabetes and blood pressure are in order." },
      { term: "Help at home", text: "People who can arrange several weeks of help with children, cooking and lifting, because the first weeks need it." },
    ],
  },

  techniques: {
    lead: "A mommy makeover is a name for a plan, not an operation. These are the combinations most often discussed. Ask your surgeon exactly which operations are in your quote, and which are left for another day.",
    rows: [
      { name: "Tummy tuck and breast lift", how: "The abdomen is tightened and extra skin removed, and the breasts are lifted with the nipple moved higher", often: "Loose abdominal skin together with breasts that have dropped but are still full enough", ask: "Do you do both in one sitting for me, and how long will I be under anaesthesia?" },
      { name: "Tummy tuck and breast implants, with or without a lift", how: "An implant adds fullness, with or without a lift, together with a tummy tuck", often: "Breasts that have lost volume as well as height, and an abdomen with loose skin", ask: "Do you advise doing the implant and the lift in the same stage, and what is the plan for the implant record?" },
      { name: "Tummy tuck and breast reduction", how: "The abdomen is tightened and the breasts are made smaller and lifted", often: "Heavy breasts that cause neck or back discomfort, with abdominal loose skin", ask: "How much tissue do you plan to remove, and how does that change the operating time?" },
      { name: "With liposuction of other areas", how: "Fat from the flanks, back or thighs is removed in the same plan", often: "Local fat that diet and exercise have not moved", ask: "How much can be treated at once, and what does this add to the stay?" },
      { name: "Staged plan", how: "The abdomen is done first, and the breasts are done a few months later, or the other way round", often: "People whose surgeon advises limits on operating time or on blood loss, or who cannot arrange one long leave", ask: "What is the gap between stages, and what is the price of each?" },
    ],
    note: "Some of these operations can also be done on their own. A combined plan is not always better. The sections below explain how a surgeon sets limits.",
  },

  extraSections: [
    {
      id: "staging",
      heading: "Staging and limits: how much at once",
      tocLabel: "Staging and limits",
      lead: "The question is how many parts to combine in one sitting. A surgeon decides this for you, based on your health and the work. The table lists what is usually weighed. These are general descriptions for the reviewer to confirm. {pending}",
      table: {
        caption: "What a surgeon usually weighs when deciding on one stage or two. A surgeon decides for you.",
        head: ["What is weighed", "Why it matters", "Ask"],
        rows: [
          ["Time under anaesthesia", "A long operation raises risks such as clots, chills and fatigue", "What is the longest time you plan for, and what happens if it overruns?"],
          ["Blood loss and blood count", "Large operations lose more blood, and a low blood count raises the concern", "Is my blood count enough, and do you plan to have blood available?"],
          ["Clot risk", "Pregnancy history, weight, long travel and a long operation all raise it", "What do you do to lower my clot risk, and how soon will I walk?"],
          ["Fluid and wound problems", "A big raw area and several wounds raise the chance of fluid and slow healing", "How do you plan the wounds so that healing is not stretched?"],
          ["Your health and weight", "Diabetes, anaemia, thyroid problems and high weight change what a team will do at once", "Which of my conditions would make you split the plan?"],
          ["The team and the facility", "A long combined operation needs a team, blood bank access and an intensive care option", "Where would I be treated if something goes wrong at night?"],
          ["Recovery at home", "More wounds mean a longer time with limited lifting and sleep", "Can I arrange help for the longer time your plan needs?"],
        ],
      },
      paragraphs: [
        "A surgeon who proposes a very long, very large combined operation should explain why. A surgeon who splits a plan should explain what the gap does to cost and leave. Ask for both versions in writing and compare them. No hospital or surgeon is named here, and no advice on one is given.",
      ],
    },
    {
      id: "who-waits",
      heading: "Who should wait, and for how long",
      tocLabel: "Who should wait",
      lead: "Most of the questions about a mommy makeover are about timing. A surgeon decides, and the table lists what surgeons usually weigh. Timings are general and for the reviewer to confirm. {pending}",
      table: {
        caption: "Situation and what a surgeon usually considers. A surgeon decides for you.",
        head: ["Your situation", "What a surgeon usually considers", "Ask"],
        rows: [
          ["Still breastfeeding", "Breast size changes, and anaesthesia and medicines may matter for the baby. Many surgeons wait until feeding has stopped for some months", "How long after I stop feeding do you advise waiting?"],
          ["Baby a few months old", "The body is still settling and sleep is short, which affects recovery", "Do you advise waiting, and what would change your view?"],
          ["Planning another baby", "A later pregnancy can undo part of the work", "Is it better for me to wait until the family is complete?"],
          ["Weight still changing", "A big change afterwards alters the result", "What weight or change do you want to see first?"],
          ["Low blood count", "A common problem after pregnancy, and it matters for a long operation", "Do I need treatment for it before a date is fixed?"],
          ["No help at home", "The first weeks need people for lifting, cooking and nights", "What do you advise if I cannot arrange this?"],
        ],
      },
    },
    {
      id: "leave-childcare",
      heading: "Leave from work and childcare in an Indian household",
      tocLabel: "Leave and childcare",
      lead: "The medical part of the plan is half the problem. The other half is the house. Walk through yours before the date is fixed.",
      bullets: [
        "Lifting a child. A baby or toddler cannot be lifted for weeks. Decide who does it by day and at night, and write down the names.",
        "Night feeds and wake-ups. A child who calls at night needs a person who is not you. A grandparent, a partner or a hired carer can take the nights.",
        "Grandparents and in-laws. Many families call a mother, a mother-in-law or a sister for the first weeks. Agree the dates, their own health needs and where they sleep.",
        "Hired help. A nanny, a maid or a cook can take on tasks. Decide what each does and who watches the wound, which should be a family member or a nurse.",
        "School and tuition. Pickups, bags and the school bus all involve lifting and standing. Ask the school about leave for the child if the plan needs it.",
        "Kitchen and household work. Pressure cookers, gas cylinders, buckets and laundry are all lifts. Decide who does them for the first six weeks or longer.",
        "Toilet type. A squat toilet strains a tight abdomen and sore chest. Ask about a commode seat or a raised stool.",
        "Employer leave. Ask your employer which kind of leave covers surgery, whether a certificate is needed and what it will say.",
      ],
      table: {
        caption: "General planning ranges for the reviewer to confirm. Your surgeon sets yours. {pending}",
        head: ["Your day", "Usual planning", "Ask your surgeon"],
        rows: [
          ["Desk job at home or office", "Often three to four weeks off, then a gradual return", "Can I work from home earlier, and how long can I sit at a time?"],
          ["On your feet or lifting", "Often longer, with lifting limits for about six to eight weeks", "When can I lift, and can I be moved to lighter duty?"],
          ["Two-wheeler or long commute", "Driving and riding wait until the surgeon agrees", "When can I drive or ride, and what do I do about a bumpy road?"],
          ["A baby or toddler at home", "Lifting a child is limited for weeks", "Who carries my child for the first weeks, and when can I lift them?"],
        ],
      },
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Which parts do you advise for me, and which would you leave for a second stage?",
        "What is the longest time you plan for me under anaesthesia?",
        "Who else will operate, and will the surgeon I met do the whole plan?",
        "What is my blood count, and do you plan to have blood available?",
        "How many nights do I stay, and what does an extra night cost?",
        "Where would I be treated if I develop a problem at night?",
        "What follow-up is in the price, and what does a second stage cost?",
        "If I need a touch-up, what do I pay?",
      ],
    },
  ],

  recovery: {
    lead: "This is a common course for a combined plan, and your surgeon may set a different one. The plastic surgeon reviewer will check or replace every general timing shown. {pending}",
    body: "Expect to walk bent forward for the first week, a garment and a surgical bra day and night, sore breasts and a tight abdomen, drains for some people and a long limit on lifting. Swelling and tightness peak in the first fortnight and ease over months. Plan help at home for the whole first month.",
    highlights: [
      { pre: "about", big: "3 to 4 weeks", text: "Before many people return to desk work" },
      { pre: "about", big: "6 to 8 weeks", text: "Before lifting a child and strenuous exercise are usually allowed" },
      { pre: "months", big: "6 to 12", text: "Swelling settles and the scars mature" },
    ],
    timeline: [
      { when: "Day 0 to 3", notice: "Drowsiness, a tight abdomen, sore breasts, drains and a garment, walking bent forward", doThis: "Walk short distances with help. Take medicines as prescribed. Do not lift or strain." },
      { when: "Day 4 to 7", notice: "Swelling, bruising, tiredness and slow bowels", doThis: "Short walks every few hours. Drink water and eat fibre. Keep the garment and bra on. Attend the first review." },
      { when: "Week 2", notice: "Drains usually out. Tightness remains. You may stand straighter", doThis: "Light tasks at home. No lifting a child. Work from home only if the surgeon agrees." },
      { when: "Week 3 to 4", notice: "More energy. Numb patches and pulling around the scars", doThis: "Return to desk work if the surgeon agrees. Keep the garment and bra. No two-wheeler yet." },
      { when: "Week 6 to 8", notice: "Most people feel close to usual, with firm scars and some swelling", doThis: "Ask about lifting a child, driving and exercise. Review visit." },
      { when: "Month 3 to 4", notice: "Swelling mostly down. The scars are pink and firm", doThis: "Gradual return to exercise. Scar care as advised." },
      { when: "Month 6 to 12", notice: "Swelling settles and the scars fade slowly", doThis: "Final review. Discuss any revision or a second stage only after the scars have matured." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 8"],
      rows: [
        { label: "Desk work", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }] },
        { label: "Stairs", cells: [{ state: "m", text: "Slowly" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Lifting a child", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
        { label: "Driving or riding", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Gym or strenuous work", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. A combined plan means more wounds, more swelling and more fatigue, and the time varies with the parts chosen and with your health. Plan weddings, exams and travel months ahead.",
  },

  risks: {
    lead: "A combined plan adds up the risks of each part and of a long time under anaesthesia. Ten that come up often are listed with a question for each. Your surgeon will go through the complete list.",
    rows: [
      { risk: "Blood clots", means: "A clot in the leg or lung is rare and serious. Risk rises with a long operation, pregnancy history and weight.", ask: "What do you do to lower the clot risk, and when do I move around?" },
      { risk: "Longer anaesthesia", means: "Nausea, chills, low oxygen and heart events are more likely with a long operation and some illnesses.", ask: "Who gives my anaesthesia, and what is the longest time you plan?" },
      { risk: "Bleeding and need for blood", means: "More wounds mean more blood loss. A return to theatre or a transfusion is sometimes needed.", ask: "What do you do if I bleed, and where would I be treated?" },
      { risk: "Fluid collection (seroma)", means: "Fluid under the skin after drains are out, sometimes needing draining.", ask: "How do you lower the chance, and how is a collection treated?" },
      { risk: "Infection", means: "Redness, heat, pus or fever at the wounds.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "Wound healing problems", means: "Wounds on the abdomen and the breast can open or heal slowly, more often in smokers.", ask: "What do you advise about nicotine, and how is a slow wound managed?" },
      { risk: "Changes in nipple feeling or blood supply", means: "Numbness is common. Skin loss at the nipple is uncommon and serious.", ask: "How do you protect the nipple blood supply?" },
      { risk: "Scarring", means: "Scars on the abdomen and the breasts can be raised, wide or dark in some people.", ask: "What scar care do you advise, and which scars show under my usual clothes?" },
      { risk: "Asymmetry or uneven contour", means: "The two breasts or the two sides of the abdomen may differ.", ask: "Which differences are normal, and what is the plan if one persists?" },
      { risk: "Need for a second operation", means: "Part of the plan may need a touch-up, and an implant may need a later change.", ask: "What do I pay if a second operation is needed?" },
    ],
    alert: "Phone your surgeon at once for fever, spreading redness or heat, pus, severe pain, fast-growing swelling on one side, a dark or cold nipple, chest pain, breathlessness or a painful swollen leg. If your surgeon is unreachable, go to an emergency department at once.",
    wait: [
      "You plan another pregnancy soon",
      "You are breastfeeding, and your surgeon advises waiting",
      "Your weight is still changing",
      "You smoke or use nicotine and have not stopped as advised",
      "Your blood count is low and has not been treated",
      "Your diabetes or blood pressure is not controlled",
      "You have a history of blood clots and have not discussed it",
      "You cannot arrange weeks of help with children and housework",
    ],
    tell: [
      "Pregnancies, deliveries, C-sections and when you stopped breastfeeding",
      "All medicines, supplements and blood thinners",
      "Weight changes in the past two years",
      "Anaemia, diabetes, thyroid, heart, lung or bleeding conditions",
      "Past breast or abdominal surgery, hernias, lumps or biopsies",
      "Smoking, nicotine and alcohol",
    ],
  },

  patientQuestions: [
    { q: "What can be combined?", href: "#surgery", linkText: "Read: combinations" },
    { q: "One stage or two?", href: "#staging", linkText: "Read: staging and limits" },
    { q: "Who should wait?", href: "#who-waits", linkText: "Read: who should wait" },
    { q: "How do I manage my children?", href: "#leave-childcare", linkText: "Read: leave and childcare" },
    { q: "What are the risks?", href: "#risks", linkText: "Read: the risks table" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
  ],

  quoteProcess: [
    { title: "A coordinator takes the first call", text: "Phone or WhatsApp, with your town and your questions. No one should hurry you into booking." },
    { title: "A surgeon examines you in person", text: "The breasts and the abdomen, standing and lying. Photos give a first idea, and the parts of the plan are settled at the examination." },
    { title: "A written plan arrives", text: "It names each operation, says whether they are done together or in stages, and lists surgeons, hospital, nights and the price of each part." },
    { title: "You choose when ready", text: "Compare two plans covering the same parts and the same stay. Do not pay a package before the examination." },
    { title: "Support after discharge", text: "A call after you go home, visits for drains and dressings, and reviews over the coming months." },
  ],

  quoteChecks: [
    "name every operation in the plan and say which are done together?",
    "state the expected operating time and the nights in hospital?",
    "show each part as its own line, with the price of a second stage?",
    "list anaesthesia, theatre and surgeon fees separately?",
    "say whether blood, a second surgeon and intensive care access are covered?",
    "explain what follow-up is covered and what happens if a second operation is needed?",
  ],

  extras: [
    "Breast implants, if chosen, and their record",
    "Liposuction of other areas",
    "A second stage",
    "A second garment and a second surgical bra",
    "Extra nights in hospital",
    "Blood tests, a blood count and the anaesthesia fitness check",
    "Medicines after discharge",
    "An attendant's stay, hired help and your time off work",
  ],

  insurance:
    "Insurance. Policies rarely cover a cosmetic combined plan, though a related medical repair such as a hernia may be handled differently. Ask your insurer in writing before you book. Cashless approval is never promised here.",
  payment:
    "Payment. Hospitals and lenders set the terms for instalments, and this page lists none. Make no payment until you have been examined and have the full plan in writing. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "A registered plastic surgeon has not yet reviewed this page. Their name, qualification and date will be added after sign-off.",
    "Operating-time limits, recovery ranges, hospital stay and waiting times are general and await the reviewer.",
    "This page carries no satisfaction or complication figures, because none has been verified.",
    "Insurance and payment wording is general, and confirmation is still due.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all four cities): road times, station and airport names, metro status, stays, blood bank and intensive care access
// are general and must be checked against the partner facility and a dated public source before any page leaves noindex.

const mmDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Mommy Makeover in Delhi: Cost, Recovery, Risks",
  h1: "Mommy makeover in Delhi",
  metaDescription: "Mommy makeover in Delhi: sample cost lines, what a plan combines, one stage or two, team and blood bank questions and recovery help for NCR families.",
  intro: "The sample total for a mommy makeover in Delhi depends on which operations are in the plan, whether they are done together and the nights you stay. Delhi has no confirmed partner facility yet, and so no price is shown. Delhi has teams of every size, so the first job is to find out who exactly will operate and what back-up the building has.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "There is no confirmed facility partner in Delhi at the moment. A combined operation needs a full hospital with a blood bank and intensive care access, and not a small day-care room. Delhi has both kinds, so check which one each plan names.",
    partners: [{ type: "Hospital with theatre, blood bank, intensive care access and overnight beds in Delhi (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Blood bank and intensive care access", why: "A long combined operation can need blood or a higher level of care", ask: "Does this building have a blood bank and an intensive care unit, and who decides if I move there?" },
      { check: "One surgeon or a team", why: "Large plans are often shared between surgeons to shorten the time", ask: "Who will do the breast part and who will do the abdomen, and will they meet me first?" },
      { check: "Clot plan", why: "Walking early and leg compression lower common problems", ask: "What is my clot plan on the day, and when do I walk after the operation?" },
    ],
  },
  travel: {
    intro: "Delhi patients can live far out in the NCR, and traffic, more than distance, decides the day. The questions are how a person with a tight abdomen and a sore chest gets home and to reviews, and where the relative who stays with her can rest.",
    airport: "The city's airport is Indira Gandhi International, reached by road or the Airport Express line (to be verified)",
    station: "Old Delhi, New Delhi, Nizamuddin and Anand Vihar, each serving different routes (to be verified)",
    stayDays: "To be confirmed by the partner. Two or more nights in hospital are common for a combined plan {pending}",
    metro: "Delhi's Metro lines reach most areas, with changes at interchange stations (to be verified). A tight abdomen, a sore chest and drains make a private car the better choice in the first two weeks.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Reviews go better outside rush hour" },
      { from: "East Delhi and Noida", time: "40 to 90 min", tip: "Ask whether a drain check can be done close to home" },
      { from: "West Delhi", time: "40 to 80 min", tip: "Ask a relative to drive you home instead of booking a cab" },
    ],
    privacyNote: "Delhi's size makes it easy to take several weeks away unnoticed. The procedure name should stay off messages and invoices that go to your workplace, so say so at booking.",
    mapCaption: "Routes across Delhi to the treating centre, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Delhi facility, if any, will do combined breast and abdomen plans, and whether it has a blood bank and intensive care access", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether the partner facility works with a second surgeon for long combined operations", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: lodging near the facility for a week or more, with rates", source: "", asOf: "" },
  ],
  usefulness: "For mothers in Delhi and the NCR who are comparing combined plans, want to know what back-up a hospital has for a long operation, and need to plan for weeks of help at home.",
  localCopy: [
    "A Delhi plan has to ask what the building can do if the operation runs long, because a big hospital differs from a small one.",
    "Two surgeons in one operation is common for large plans, and a patient should meet both.",
    "A helper from another state who arrives in Delhi for the first weeks needs a place to sleep near the hospital.",
  ],
  localNotes: [
    { heading: "Many surgeons, different plans", text: "Delhi has a large number of plastic surgeons, and quotes for a mommy makeover can describe very different plans. Ask each one to list every operation, the stages and the nights, so that you compare like with like." },
    { heading: "A building that can cope", text: "A long combined operation needs more than a theatre. Ask whether the hospital has a blood bank, an intensive care unit and a doctor on site overnight. A small day-care room may not be the right place for a large plan. {pending}" },
    { heading: "The second surgeon", text: "Some plans use two surgeons, one for the breasts and one for the abdomen, to shorten the time. Ask who they are, how they work together and who is responsible for your care afterwards." },
    { heading: "Family from out of town", text: "Mothers, sisters and in-laws often travel to Delhi for the first weeks. Ask the hospital about nearby stays and visiting rules. {tbc}" },
  ],
  sections: [
    {
      heading: "Asking what the building can do",
      paragraphs: [
        "A combined plan is a bigger event than a single operation. It runs longer, handles more wounds and carries a higher chance of needing help in the night. A Delhi hospital with a blood bank, an intensive care unit and doctors on site is better placed to handle that than a small unit. Ask which one your plan uses.",
        "If the plan is in a small unit, ask where you would be moved in an emergency and how long that takes at night. We rank no hospital and make no recommendation.",
      ],
    },
    {
      heading: "One surgeon or two",
      paragraphs: [
        "In a large Delhi hospital, two surgeons may share a combined plan. One works on the abdomen while the other works on the breasts, which shortens the time under anaesthesia. Ask who they are, where they trained and whether they have worked together on this kind of plan before.",
        "Ask also who will see you afterwards. A patient with two surgeons can end up with two sets of instructions. Ask for one written plan.",
      ],
    },
    {
      heading: "Comparing plans that look the same and are not",
      paragraphs: [
        "Three quotes for a mommy makeover can include three different sets of operations. One may have a tummy tuck and a breast lift, another a tummy tuck, an implant and liposuction, and a third only the tummy tuck with a promise of the breasts later. The totals differ for sound reasons.",
        "Ask each surgeon to list every operation, the stage it is in, the nights and the follow-up. Compare totals only after the list matches.",
      ],
    },
    {
      heading: "Helpers who come from outside Delhi",
      paragraphs: [
        "Many Delhi families call a mother, a sister or a mother-in-law from another state for the first weeks. Agree the dates, the sleeping arrangement and their own health needs. A visitor who is unwell is another person to look after.",
        "If nobody can come, ask the hospital about a trained nurse at home, and what a night costs. {tbc}",
      ],
    },
    {
      heading: "Delhi weather and the garments",
      paragraphs: [
        "A mommy makeover means a compression garment and a surgical bra for weeks. In Delhi from April to June the heat makes both hard to bear. In winter the problem is the opposite: loose layers and front-opening clothes are easier to manage. Ask which clothes to buy before the date.",
        "Winter air is poor on many days. We make no claim about what air does to healing. Ask the surgeon about masks and outdoor trips in the first fortnight. {pending}",
      ],
    },
  ],
};

const mmGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Mommy Makeover in Gurgaon: Cost, Recovery, Risks",
  h1: "Mommy makeover in Gurgaon",
  metaDescription: "Mommy makeover in Gurgaon: sample cost lines, what a plan combines, working-mother leave, nuclear households, childcare while you cannot lift, and travel from Delhi.",
  intro: "The sample total for a mommy makeover in Gurgaon depends on which operations are in the plan, whether they are done together and the nights you stay. Gurgaon has no confirmed partner facility yet, and so no price is shown. Many Gurgaon households have two working parents and no elder at home, so the main planning problem is who takes care of the children and the house for several weeks.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "There is no confirmed facility partner in Gurgaon at the moment. A combined operation needs a full hospital with a blood bank and intensive care access. Several large campuses sit on the main roads, so check what each plan names.",
    partners: [{ type: "Hospital campus with theatre, blood bank, intensive care access and overnight beds in Gurgaon (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Written scope and stages", why: "Quotes for a plan call different sets of operations by the same name", ask: "Which operations are in this quote, and which are left for a second stage?" },
      { check: "Nights and visitor rules", why: "A combined plan means a longer stay, and relatives from other cities arrive", ask: "How many attendants can stay, and what does an extra night cost in my room?" },
      { check: "Reviews outside office hours", why: "Working mothers need visits at the edge of the day", ask: "Can drain checks be booked for a Saturday, and who covers the phone after hours?" },
    ],
  },
  travel: {
    intro: "Delhi, Faridabad and Noida send patients to Gurgaon, and highway traffic decides when they can come. The questions are how to get home with a tight abdomen, and how to fit several reviews around childcare and work.",
    airport: "The nearest airport is Indira Gandhi International, on the Delhi side (to be verified)",
    station: "Gurugram junction for local trains, and New Delhi station for long-distance ones (to be verified)",
    stayDays: "To be confirmed by the partner. Two or more nights in hospital are common for a combined plan {pending}",
    metro: "Yellow Line and Rapid Metro stations serve some areas of Gurgaon (to be verified). For the ride home a private car is easier.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Pick a slot between the two rush hours" },
      { from: "Faridabad", time: "60 to 100 min", tip: "Pick a mid-morning review slot" },
      { from: "Noida", time: "70 to 130 min", tip: "Ask whether a drain check can be done nearer home" },
    ],
    privacyNote: "A few weeks of leave is easy to explain as a medical absence. Ask for a discreet discharge and a letter that says only what your employer must know.",
    mapCaption: "How patients reach Gurgaon from Delhi and Faridabad, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Gurgaon facility, if any, will do combined breast and abdomen plans, and whether it has a blood bank and intensive care access", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Gurgaon hospital areas, rush-hour drive times and the date checked", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: crèche and day-care options near the partner facility, with hours and rules", source: "", asOf: "" },
  ],
  usefulness: "For working mothers in Gurgaon who live in nuclear households and want to plan several weeks of childcare, leave from work and help at home around a combined plan.",
  localCopy: [
    "A Gurgaon plan starts with a childcare roster, because two working parents and a mother who cannot lift add up to a gap.",
    "A grandparent who flies in for the first month needs a date, a bed and a task list.",
    "Employers may ask for a certificate, and the wording is something to agree with the hospital before the date.",
  ],
  localNotes: [
    { heading: "A childcare roster", text: "Write down who does school drop and pickup, who handles bath time and bedtime, and who is in the house at night. A mother who cannot lift for six weeks needs a named person for each job, with a back-up." },
    { heading: "A grandparent or a hired carer", text: "Many Gurgaon families bring a parent from another city for the first weeks. Agree dates, travel and their own health needs. If nobody can come, ask about a hired carer and a night nurse, and what they cost. {tbc}" },
    { heading: "Leave policy", text: "Check the type of leave that covers surgery, how many weeks it allows and whether a certificate is needed. A plan that needs three to four weeks away from a desk may need more than a few days of sick leave. {pending}" },
    { heading: "Crèche and school", text: "A crèche or school may need notice if a child is being picked up by someone new. Tell them in advance and give the names of the people who will collect." },
  ],
  sections: [
    {
      heading: "The childcare roster for the first six weeks",
      paragraphs: [
        "A mommy makeover limits lifting for about six to eight weeks, and the surgeon sets your dates. In a Gurgaon household with two working parents, that is a long stretch. Draw up a roster before the date. Name the person for each job: morning routine, school pickup, evening bath, bedtime and the night.",
        "Include a back-up for every slot. A partner who falls ill or a driver who does not arrive is a common problem in the second week.",
      ],
    },
    {
      heading: "Bringing in a grandparent or a hired carer",
      paragraphs: [
        "Many Gurgaon families fly or drive in a parent from Lucknow, Patna or Jaipur for the first weeks. Agree on arrival dates, where they will sleep and how long they can stay. A relative who is unwell is another person to look after.",
        "If nobody can come, a hired carer for the child and a nurse for you can fill the gap. Ask about references, cost and hours, and agree what each person does.",
      ],
    },
    {
      heading: "Leave from a corporate job",
      paragraphs: [
        "A combined plan often means three to four weeks before a person is comfortable at a desk, longer if the surgeon advises a second stage. Check whether sick leave, annual leave or unpaid leave applies, and whether the employer asks for a certificate. Sort this out before any booking payment.",
        "If your employer allows a phased return, ask the surgeon whether a few hours from home in week three would be reasonable. {pending}",
      ],
    },
    {
      heading: "Doing it in one go or in two",
      paragraphs: [
        "Gurgaon families often prefer one long leave to two shorter ones. A surgeon may advise two stages for health reasons, and then the choice is about leave twice against a longer single plan. Ask for both versions in writing, with the nights, the leave and the costs.",
        "The surgeon's advice on limits comes first. Leave and convenience come second.",
      ],
    },
    {
      heading: "A small flat, a lift and the first night home",
      paragraphs: [
        "Gurgaon flats often have a lift and a lobby, which helps. The harder parts are a low bed, a toilet with no raised seat and a child who wants to climb on your lap. Ask about a wedge pillow, a raised toilet seat and a plan to keep the child off your stomach.",
        "Ask the hospital for a written list of what to prepare at home before you come back.",
      ],
    },
  ],
};

const mmLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Mommy Makeover in Lucknow: Cost, Recovery, Risks",
  h1: "Mommy makeover in Lucknow",
  metaDescription: "Mommy makeover in Lucknow: sample cost lines, what a plan combines, joint family decisions, in-laws and children, and travel from nearby districts.",
  intro: "The sample total for a mommy makeover in Lucknow depends on which operations are in the plan, whether they are done together and the nights you stay. Lucknow has no confirmed partner facility yet, and so no price is shown. In many Lucknow families the decision involves husband, in-laws and sometimes parents, so the plan needs to be explained clearly to several people.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "There is no confirmed facility partner in Lucknow at the moment. A combined operation needs a full hospital with a blood bank and intensive care access. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital with theatre, blood bank, intensive care access and overnight beds in Lucknow (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Female staff and privacy", why: "Many women want a female nurse for dressings and bathing", ask: "Can I have a female nurse, and how is privacy kept on the ward?" },
      { check: "Visitor rules", why: "Families from districts arrive in groups", ask: "How many attendants may stay, and what are the visiting hours on my ward?" },
      { check: "Blood bank and intensive care access", why: "A long combined operation can need blood or a higher level of care", ask: "Does this building have a blood bank and an intensive care unit?" },
    ],
  },
  travel: {
    intro: "The districts around Lucknow, from Barabanki to Raebareli, and Unnao and Kanpur send patients here. With a combined plan the stay is longer, so decide where you will lodge after discharge and whether a relative and a child travel with you.",
    airport: "The airport at Amausi serves Lucknow (to be verified)",
    station: "Most trains use Charbagh, and some use Lucknow Junction (to be verified)",
    stayDays: "To be confirmed by the partner. Two or more nights in hospital are common for a combined plan {pending}",
    metro: "Lucknow Metro covers one main north to south route (to be verified). A tight abdomen and a sore chest make a family car or a cab the easier option.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "Most can reach the first review in one day" },
      { from: "Sitapur", time: "90 to 150 min", tip: "Plan a stay near the facility for the first review week" },
      { from: "Raebareli", time: "90 to 150 min", tip: "Ask for a written plan a local doctor can follow" },
    ],
    privacyNote: "A long absence needs less explaining if you stay in the city with relatives or in a guest house. The hospital can be asked to keep the procedure name out of its calls and messages.",
    mapCaption: "Journeys to Lucknow from Barabanki, Sitapur and beyond, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Lucknow facility, if any, will do combined breast and abdomen plans, and whether it has a blood bank and intensive care access", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest houses or serviced stays near the partner facility, rates and distance", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether the partner facility has female nursing staff and a female surgeon on the roster", source: "", asOf: "" },
  ],
  usefulness: "For women in Lucknow and nearby districts who decide with a husband and in-laws, have children at home and want to plan a long recovery in a joint family with the right help.",
  localCopy: [
    "A Lucknow plan starts with the question of who in the family needs to understand the operation and what each person is worried about.",
    "In a joint family the child is rarely alone, and the plan should use that without leaving the mother out of it.",
    "A mother from a district town should ask where she will sleep between discharge and the first review.",
  ],
  localNotes: [
    { heading: "Explaining a combined plan to the family", text: "A husband, a mother-in-law or a parent may worry about a long operation. A surgeon can explain the parts, the limits and the weeks of recovery to several people at once. The decision belongs to the person having it, and the surgeon decides whether it suits her." },
    { heading: "A joint family helps with children", text: "A grandparent, an aunt or an older child can take the lifting and the night wake-ups. Agree who does what, and write it down. A willing relative still needs a break." },
    { heading: "Barabanki, Sitapur and Hardoi", text: "From these towns the road is long. A combined plan means a longer stay and an early first review, so lodging near the facility helps. Ask what it costs. {tbc}" },
    { heading: "Fasting and festivals", text: "A long combined operation and fasting do not go together in the first fortnight. If a festival falls near the date, ask which foods and rituals you can follow. {pending}" },
  ],
  sections: [
    {
      heading: "Who decides in a Lucknow family",
      paragraphs: [
        "In many Lucknow families a mother's operation involves her husband and her in-laws, and sometimes her parents. Each may have a worry. A husband may ask about the risk, a mother-in-law about the children and the kitchen, a parent about the cost. A good consultation makes room for them, and the surgeon explains the plan and the limits.",
        "You are the person having the operation. Write down your own reasons before the visit, and check that the plan answers them.",
      ],
    },
    {
      heading: "Children and a joint family",
      paragraphs: [
        "A joint family can share the lifting and the night wake-ups, and that is a real advantage. Decide who does which job for the first six to eight weeks, and agree who is allowed to lift the youngest. A toddler who climbs onto your lap may need a clear rule from the first day.",
        "Make sure the relatives who help are not also doing a full day of their own work. A tired helper makes mistakes with wound care.",
      ],
    },
    {
      heading: "Where to stay after a longer admission",
      paragraphs: [
        "A mother from Sitapur, Hardoi or Raebareli faces a long road home after a stay of two or more nights. Many arrange a week with a relative in Lucknow, or a guest house near the hospital. Ask what a stay costs and whether a relative can sleep in your room on the first nights.",
        "Fix the dates of the first review and the drain check before you fix the operation date. Get a written plan that a doctor in your own town can follow.",
      ],
    },
    {
      heading: "Weddings, exams and the family calendar",
      paragraphs: [
        "Wedding seasons, festivals and board exams fill the Lucknow calendar. A combined plan takes weeks to settle, and swelling can last for months. A date near a wedding is risky. Surgeons often advise leaving several months. {pending}",
        "If a child has board exams, plan the operation after them. A mother who cannot sit with a child for study in the first weeks may feel the gap more than she expects.",
      ],
    },
    {
      heading: "Language and written plans",
      paragraphs: [
        "Hindi and Urdu-influenced Hindi are common in Lucknow, and English is used in hospital paperwork. A plan with many parts needs to be understood by the family as well as by you. Ask for the plan in the language you read most easily, and check that the quoted parts match the ones the surgeon described.",
        "If the family has a trusted family doctor, share the plan with them and ask for their view.",
      ],
    },
  ],
};

const mmKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Mommy Makeover in Kanpur: Cost, Recovery, Risks",
  h1: "Mommy makeover in Kanpur",
  metaDescription: "Mommy makeover in Kanpur: sample cost lines, what a plan combines, whether a local hospital fits a long combined operation, heat, home nursing and travel from Unnao.",
  intro: "The sample total for a mommy makeover in Kanpur depends on which operations are in the plan, whether they are done together and the nights you stay. Kanpur has no confirmed partner facility yet, and so no price is shown. A combined plan asks a lot of a hospital, so Kanpur patients should ask what the local building can do and when a larger city makes more sense.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "There is no confirmed facility partner in Kanpur at the moment. A combined operation needs a full hospital with a blood bank and intensive care access. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital with theatre, blood bank, intensive care access and overnight beds in Kanpur (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "What the building can handle", why: "A long combined plan needs more than a theatre", ask: "What happens if I need blood or intensive care in the night, and how long does it take?" },
      { check: "Experience with combined plans", why: "A plan of several operations is different from a single one", ask: "How often has this team done a combined plan like mine, and with which parts?" },
      { check: "Cool recovery room", why: "Heat and a garment together are hard on a recovering patient", ask: "Is the room air-conditioned, and what is the plan for the garment in summer?" },
    ],
  },
  travel: {
    intro: "Kanpur patients are mostly local, with some from towns within two hours. The first question for a combined plan is whether the local hospital can handle it, and the second is how reviews and home nursing will work after discharge.",
    airport: "Flights from Chakeri are limited (to be verified), so many travellers reach Kanpur through Lucknow",
    station: "Kanpur Central station",
    stayDays: "To be confirmed by the partner. Two or more nights in hospital are common for a combined plan {pending}",
    metro: "Kanpur Metro has a limited route (to be verified). With a garment and drains, a cab or family car is easier than any public transport.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Plan the drain review visits for mid-morning to avoid the bridge queues" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "Ask who closer to home can check a drain site" },
      { from: "Lucknow", time: "90 to 150 min", tip: "Weigh Lucknow against Kanpur for a long plan" },
    ],
    privacyNote: "A long absence draws questions on a street where people know each other. Ask the hospital to leave the procedure name off messages.",
    mapCaption: "Journeys into Kanpur from the surrounding towns, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Kanpur facility, if any, will do combined breast and abdomen plans, and whether it has a blood bank and intensive care access", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: availability and rates of home nursing in Kanpur", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: dated road time between Kanpur and Lucknow, and the state of the highway", source: "", asOf: "" },
  ],
  usefulness: "For mothers in Kanpur and nearby towns who want to know whether a local hospital can handle a combined plan, how heat affects two garments, and how home nursing and family help cover the first weeks.",
  localCopy: [
    "In Kanpur the first question is whether the local hospital is the right place for a long combined plan.",
    "A mother in Kanpur wearing a garment and a surgical bra in May needs a plan for heat as much as for pain.",
    "Home nursing is a real choice in Kanpur, and the plan should say what a nurse will and will not do.",
  ],
  localNotes: [
    { heading: "A local hospital or a larger city", text: "A combined plan asks for a blood bank, intensive care access and a team with experience. Ask what Kanpur has, and compare it with Lucknow or Delhi. Count the full cost of each, including travel and a longer stay." },
    { heading: "Two garments in summer", text: "April to June brings Kanpur's highest temperatures. A compression garment on the abdomen and a surgical bra on the chest trap heat. Ask what to wear under them, how many sets to buy and how to dry them. {pending}" },
    { heading: "Home nursing", text: "A trained nurse at home can change dressings, check drains and watch for warning signs. Ask the hospital whether it can arrange one, for how many days and at what cost. {tbc}" },
    { heading: "A Lucknow second opinion", text: "Lucknow is the nearest city with its own page here. Compare the two cities only after each surgeon has listed every operation and every night in writing." },
  ],
  sections: [
    {
      heading: "Is Kanpur the right place for a long combined plan",
      paragraphs: [
        "A combined plan puts more weight on a hospital than a single operation. It needs a theatre for many hours, a team that has done it before, a blood bank and a plan for the night. Some Kanpur hospitals have all of these. Others may be better for a staged plan, or for one part only.",
        "Ask the surgeon directly where you would be treated if something went wrong, and how long it would take. If the answer is vague, ask another surgeon. We rank no hospital and recommend none.",
      ],
    },
    {
      heading: "Splitting the plan into stages",
      paragraphs: [
        "Staging helps a Kanpur patient in two ways. Each operation is smaller, and each recovery needs less help at home. The cost is two admissions, two periods of leave and some extra travel. A surgeon may advise it for health reasons, and then your choice is about when to do the second part.",
        "Ask for the plan in both forms, one stage and two, with the nights, the leave and the price of each. Decide with the surgeon, not before.",
      ],
    },
    {
      heading: "Heat, two garments and the monsoon",
      paragraphs: [
        "A combined plan means a compression garment on the abdomen and a surgical bra on the chest, worn for weeks. In Kanpur summers this is a trial, and in the monsoon damp skin under both can break out. Ask the surgeon what to wear beneath them, how many sets to buy and what to do about rash.",
        "Two garments in a Kanpur June are a trial that a December date would not bring. The surgeon decides on medical grounds, and the month is still worth asking about.",
      ],
    },
    {
      heading: "Home nursing and family help",
      paragraphs: [
        "A mother who goes home after two or three nights needs wound checks, drain care and help with the toilet and with stairs. A trained nurse can do much of that, with a relative for the rest. Ask the hospital about home nursing, for how many days and at what cost.",
        "A relative who stays should know the warning signs: fever, spreading redness, a swelling that grows on one side, chest pain or a painful leg. Write them on a card and keep the surgeon's number with it.",
      ],
    },
    {
      heading: "Children, school and the neighbourhood",
      paragraphs: [
        "A Kanpur mother who cannot lift a child for six to eight weeks needs a roster. Name who takes the child to school, who does bath time and who sleeps beside the child. Children often sense a change and want to climb on a mother. A calm explanation from a relative helps.",
        "Neighbours notice a long absence. You do not have to explain the operation. Decide in advance what you will say, and ask the hospital to keep the procedure name out of messages.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ cost lines and cost page
const mmCosts: CostLine[] = [
  line(T, 1, "Consultation and examination", "The surgeon and the hospital"),
  line(T, 2, "Tummy tuck with breast lift, usual total", "Scar patterns, stages and nights"),
  line(T, 3, "Tummy tuck with breast implants, usual total", "Implant type, lift and nights"),
  line(T, 4, "Tummy tuck with breast reduction, usual total", "Tissue removed and nights"),
  line(T, 5, "Add-on: liposuction of other areas", "Number of areas and added time"),
  line(T, 6, "Second surgeon or assistant", "Whether the plan uses two operating surgeons"),
  line(T, 7, "Garment, surgical bra, dressings and follow-up visits", "Ask in writing before you book"),
  line(T, 8, "Second stage, if the plan is split", "Ask whether the first quote covers it"),
];

export const mommyCostPage: NationalCostPage = {
  seoTitle: "Mommy Makeover Cost in India: What Sets the Total Bill",
  metaDescription: "How mommy makeover cost is built: which operations are combined, stages, nights in hospital, a second surgeon and follow-up. Sample ranges are labelled and dated once real quotes exist.",
  h1: "Mommy makeover cost in India",
  answer: "The total depends on which operations are combined, whether they are done in one stage or two, and the nights you stay. No price is shown yet, and a dated range replaces this note only when real quotes exist.",
  unit: "total",
  rangeHeading: "Sample totals by combination",
  rangeCaption: "Read each line as its own case. They do not sum to one price.",
  planner: {
    heading: "Build the quote you are given line by line",
    formula: "Total = surgeon(s) + anaesthesia + theatre + nights x room rate + implants (if any) + garments + follow-up",
    steps: [
      "Ask which operations the quote covers and which are left for a second stage.",
      "Ask how many surgeons will operate and how long the plan expects to take.",
      "Ask how many nights it assumes, and the price of one more night in your room type.",
      "Check that implants, liposuction and a second stage are separate lines.",
      "Add the lines the quote leaves out: GST, blood, discharge medicines and pre-operative tests.",
    ],
  },
  extraSections: [
    {
      id: "read-the-quote",
      heading: "Reading two mommy makeover quotes side by side",
      tocLabel: "Reading two quotes",
      lead: "Two quotes can both say mommy makeover and describe different plans. The table lists the lines that most often differ.",
      table: {
        caption: "What to look for in each line of a quote.",
        head: ["Line", "What may differ between quotes", "What to ask"],
        rows: [
          ["Operations", "Two in one quote, three in another, under one name", "Which operations are in this price?"],
          ["Stages", "One long operation in one quote, two stages in another", "How many operations are in the price, and what is the second?"],
          ["Surgeons", "One in one quote, two in another", "Who operates, and is the second surgeon's fee in the price?"],
          ["Nights", "Two in one quote and four in another", "What is the price of an extra night, and in which room?"],
          ["Implants and liposuction", "Folded into the total in one, separate in another", "Are they separate lines with their own prices?"],
          ["Blood and intensive care", "Included in one, billed as needed in another", "What happens to the bill if I need blood or intensive care?"],
        ],
      },
    },
  ],
  factors: [
    { factor: "Which operations", why: "Each part adds operating time, skill and materials, and the total depends on the set chosen." },
    { factor: "One stage or two", why: "A staged plan means two theatre bookings and two stays. A single long plan needs a bigger team." },
    { factor: "Number of surgeons", why: "A second operating surgeon adds a fee and shortens the time." },
    { factor: "Nights in hospital", why: "A combined plan usually needs more nights, and room type sets a large part of the facility bill." },
    { factor: "Anaesthesia", why: "A longer operation and a more complex health history change the anaesthesia fee." },
    { factor: "Implants and add-ons", why: "Implants and liposuction add the cost of devices, time and consumables." },
    { factor: "Back-up services", why: "A blood bank and intensive care access change what a hospital charges and what a quote covers." },
    { factor: "City and facility", why: "Rents, wages and the kind of hospital differ between cities, and so do fees." },
  ],
  notIncluded: [
    "Breast implants, if added",
    "Liposuction of other areas",
    "A second stage, if the plan is split",
    "Blood, if needed",
    "A second garment and a second surgical bra",
    "Extra nights in hospital",
    "Blood tests and the anaesthesia fitness check",
    "GST, if shown separately",
  ],
  compareQuotes: [
    "Ask each hospital to list every operation and say which are done together.",
    "Set totals side by side only when the operations and nights match.",
    "Check each operating surgeon's registration in the public register.",
    "Ask what blood, intensive care or a return to theatre would cost.",
    "Make no package payment before an examination.",
  ],
  insurance: "Policies rarely cover a cosmetic combined plan. A related medical repair such as a hernia may be handled differently, so ask your insurer in writing.",
  payment: "Hospitals and lenders write their own instalment terms. None appear here, and the GST wording is to be confirmed. {tbc}",
  method: "No price is published on this page yet. Later lines will name their source type, how many data points back them and the date collected, and the pending label comes off only after three dated points from different sources. We take no figures from other sites, and no city borrows another's range.",
  faqs: [
    { q: "What is included in a mommy makeover price?", a: "Usually the surgeons, anaesthesia, theatre, the hospital stay and a basic set of dressings. Implants, liposuction, a second stage, blood, medicines and extra visits can be separate. Ask for a written list." },
    { q: "Is a combined plan cheaper than separate operations?", a: "It can save on theatre time and a second stay, but the total for a larger plan is higher. Compare the full cost of each route, including leave from work." },
    { q: "Does insurance cover a mommy makeover?", a: "Usually not for cosmetic reasons. A related medical repair such as a hernia may be treated differently. Check the policy wording and ask in writing." },
    { q: "Why do two hospitals quote different totals?", a: "The operations, the stages, the surgeons, the nights and the room may differ. Ask for line items and compare like with like." },
    { q: "Is a second stage included?", a: "Only if the quote says so. Ask what it costs and when it would happen." },
    { q: "Can I pay in instalments?", a: "Some hospitals and lenders allow it. Terms vary and are not shown here." },
  ],
  sources: [NMC_SOURCE],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 3 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "mommy-what", 1, "What is a mommy makeover?", "A plan that combines operations on the breasts and the abdomen after pregnancy. Most often it includes a tummy tuck and a breast lift, an implant or a reduction, and sometimes liposuction. No two plans are the same, and a surgeon decides what suits you."),
  faqRow(T, null, "mommy-onego", 2, "Can everything be done in one operation?", "Sometimes. A surgeon weighs the time under anaesthesia, the blood count, the clot risk and your health. Many plans are split into two stages. {pending}"),
  faqRow(T, null, "mommy-breastfeed", 3, "How long after breastfeeding should I wait?", "A surgeon decides. Many advise waiting until feeding has stopped for some months and weight is stable. Bring your delivery and feeding history to the consultation. {pending}"),
  faqRow(T, null, "mommy-pregnancy", 4, "Can I get pregnant after a mommy makeover?", "A pregnancy is possible, but it can undo part of the work. Many surgeons advise waiting until the family is complete."),
  faqRow(T, null, "mommy-leave", 5, "How much leave from work should I plan?", "Often three to four weeks off from a desk, longer if you lift or stand, and lifting limits for six to eight weeks. The surgeon sets yours. {pending}"),
  faqRow(T, null, "mommy-child", 6, "When can I lift my child?", "Not for weeks. Many surgeons advise six to eight weeks without lifting a baby or toddler. Plan named people for the lifting and the nights. {pending}"),
  faqRow(T, null, "mommy-stay", 7, "How many nights in hospital?", "Two or more nights is common for a combined plan, so that pain, drains and walking can be managed. The surgeon sets yours. {pending}"),
  faqRow(T, null, "mommy-hi-kharcha", 8, "Mommy makeover ka kharcha kis par depend karta hai?", "Kaun se operations plan mein hain us par, ek stage mein honge ya do mein us par, hospital mein kitni raat rukna hai us par, aur implant ya liposuction jaise add-ons par. Quote mein har line likhwa lein. Dekhein [cost page](/cost/mommy-makeover)."),
  faqRow(T, null, "mommy-hi-bachcha", 9, "Operation ke baad bachche ko kab utha sakte hain?", "Aam taur par kai hafte tak nahi. Zyada tar surgeon 6 se 8 hafte tak bachche ko uthane se mana karte hain. Pehle se tay kar lein ki kaun uthayega aur raat ko kaun sambhalega. {pending}"),
  faqRow(T, null, "mommy-hi-doodh", 10, "Doodh pilana band hone ke kitne baad mommy makeover ho sakta hai?", "Yeh surgeon dekhkar batate hain. Aksar doodh pilana band hone ke kuch mahine baad aur weight stable hone par hi plan kiya jata hai. Delivery ke papers saath le jaayein. {pending}"),

  // ---- Delhi
  faqRow(T, "delhi", "mommy-del-building", 20, "What back-up should a Delhi hospital have for a combined plan?", "A blood bank, an intensive care unit and a doctor on site overnight. Ask where you would be moved if something went wrong at night."),
  faqRow(T, "delhi", "mommy-del-two", 21, "Is it normal for two surgeons to operate?", "In large plans it is common, since it shortens the time under anaesthesia. Ask who they are and who is responsible for you afterwards."),
  faqRow(T, "delhi", "mommy-del-helper", 22, "My mother will come from another state. What should I plan?", "Agree dates, a place to sleep and her own health needs. Ask the hospital about stays near the facility. {tbc}"),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "mommy-ggn-roster", 20, "How do I plan childcare when both parents work?", "Write a roster for each job: school drop, pickup, bath, bedtime and the night. Name a back-up for each. Many families bring in a grandparent or a hired carer for the first weeks."),
  faqRow(T, "gurgaon", "mommy-ggn-leave", 21, "Which leave covers the operation?", "Check your policy. Sick leave, annual leave or unpaid leave may apply, and a certificate may be needed. Do this before you pay a booking amount. {pending}"),
  faqRow(T, "gurgaon", "mommy-ggn-stages", 22, "Should I do it in one go or in two?", "A surgeon advises on health grounds first. Then compare one long leave with two shorter ones, with the costs of each."),

  // ---- Lucknow
  faqRow(T, "lucknow", "mommy-lko-family", 20, "How do I explain the plan to my in-laws?", "Ask the surgeon to explain the parts, the limits and the weeks of recovery to the family. The decision belongs to you, and the surgeon decides whether it suits you."),
  faqRow(T, "lucknow", "mommy-lko-children", 21, "Who should lift my child in a joint family?", "Name one or two people and a back-up. Agree a rule about the toddler climbing on your lap from the first day."),
  faqRow(T, "lucknow", "mommy-lko-district", 22, "I live in Sitapur or Hardoi. Do I need to stay in Lucknow?", "Many people stay near the hospital until the first review. If you go home, ask for a written plan and a local doctor who can check the wounds."),

  // ---- Kanpur
  faqRow(T, "kanpur", "mommy-knp-place", 20, "Can a Kanpur hospital do a combined plan?", "Ask what back-up the building has: blood bank, intensive care access and a team that has done this before. If the answer is vague, ask another surgeon or consider Lucknow or Delhi."),
  faqRow(T, "kanpur", "mommy-knp-nurse", 21, "Can a nurse come home after discharge?", "Some hospitals can arrange it. Ask for how many days, what the nurse will do and at what cost. {tbc}"),
  faqRow(T, "kanpur", "mommy-knp-heat", 22, "How do I manage two garments in a Kanpur summer?", "Ask what to wear under them, how many sets to buy and how to dry them. The date can also be chosen with the season in mind."),
];

export const mommyMakeover: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Mommy Makeover: Combinations, Staging, Recovery",
      description: "What a mommy makeover combines, one stage or two, who should wait, breastfeeding timing, leave from work and childcare at home, recovery by week and risks. Results vary.",
      cityTitle: "Mommy Makeover in {city}: Cost, Recovery, Risks",
    },
    content: mommyContent,
    display: mommyDisplay,
    deskWork: "About 3 to 4 weeks, to be confirmed by the reviewer",
    costPage: mommyCostPage,
    costFactors: mommyCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: mmCosts,
  faqs,
  cityPages: [mmDelhi, mmGurgaon, mmLucknow, mmKanpur],
};
