import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// Cheek augmentation (cheek implants or fat grafting): hub, four city pages, cost lines, FAQs and the national cost page.
// Rules applied: no outcome promise, no counts, no named facility, doctor, brand or manufacturer, no figure for price.
// TODO-VERIFY: every day and week range, the diet timings, the follow-up schedule and the stay are general
// descriptions for the plastic surgeon reviewer to confirm or replace. Marked {pending} where they are shown.

const T = "cheek-augmentation";

export const cheekDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What cheek augmentation changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar for cheek augmentation, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/cheek-augmentation#risks",
  priceLabel: "Cheek augmentation, usual total bill",
  priceLinkText: "Other methods and add-ons",
  costMode: "options",
  costHeading: "What cheek augmentation costs, by method",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Cheek implants and fat grafting",
    techniquesCaption: "Plain differences between the two main methods. A surgeon decides which fits your face.",
    tocTechniques: "Implant or fat",
  },
  tocLabels: { surgery: "What it changes", choices: "Methods and situations" },
};

export const cheekContent: TreatmentContent = {
  dek: "Cheek augmentation adds fullness or height to the cheekbone area, either with solid implants placed on the bone or with fat taken from your own body. It does not lift sagging skin. The [cost](/cost/cheek-augmentation) depends on the method and the facility. Who it suits is for a plastic surgeon to decide, and desk work often restarts after one to two weeks {pending}.",

  shortAnswers: [
    { q: "What does it change?", a: "The fullness and projection of the cheekbone area. It leaves sagging skin, jowls and the neck alone.", href: "#surgery", linkText: "What it changes" },
    { q: "Implant or fat?", a: "Solid implants give a fixed shape. Fat is your own tissue and some of it is absorbed. The table sets them side by side.", href: "#methods", linkText: "Implant or fat" },
    { q: "What about asymmetry?", a: "Every face is uneven to some degree. A surgeon measures it first and tells you what can and cannot be evened out.", href: "#asymmetry", linkText: "Asymmetry" },
    { q: "How long is recovery?", a: "Swelling and bruising for one to two weeks, soft food for a few days, and a slow settling over weeks to months {pending}.", href: "#recovery", linkText: "The weekly calendar" },
  ],

  operation: {
    lead: "Cheek augmentation is an operation under general anaesthesia or deep sedation. For implants, the surgeon usually cuts inside the upper lip or the lower eyelid, makes a pocket on the cheekbone and fixes the implant in place. For fat, the surgeon collects fat from another area and places it in small amounts in the cheeks. A surgeon decides whether it suits you.",
    body: "An inside-the-mouth cut leaves the skin clear, though it raises its own infection and healing questions. A cut in the lower eyelid leaves a fine line along the lash edge. Fat grafting leaves tiny marks at the collection site and at the cheek. The operation adds volume. It does not tighten loose skin, and the cheek keeps changing as you age. Read how it relates to a [facelift](/facelift), [eyelid surgery](/blepharoplasty) and [rhinoplasty](/rhinoplasty).",
    caption: "A front view of the cheekbone, the position of an implant and the usual cut lines.",
    ask: "Which method suits my face, where will the cut sit, and how will you check the two sides match?",
    how: [
      "Consultation: the surgeon examines your face from the front, the side and above, notes the bone shape, the skin and the differences between the two sides, and asks about past fillers and facial surgery.",
      "Imaging: some surgeons use photographs, a scan or a three-dimensional simulation to plan. Ask what they use and how much you can rely on it.",
      "Planning: you agree on the shape and size. Too much volume can look hard, and too little may not satisfy you.",
      "Anaesthesia: usually general anaesthesia, sometimes deep sedation with local. The anaesthetist explains the plan and the risks.",
      "Operation: implants are placed through the chosen cut and fixed to the bone with a small screw or stitch, or fat is collected, prepared and placed in layers.",
      "Closure and dressing: cuts are closed with fine stitches, and a light dressing or tape is applied. A compression garment is used at the fat collection site.",
      "Stay: most people go home the same day. Ask whether a night in hospital is advised for you {pending}.",
    ],
    whoItSuits: [
      { term: "Flat or hollow cheeks", text: "Adults whose cheekbones sit flat, or whose midface looks hollow, and who want more fullness in the cheek area." },
      { term: "Skin that does not sag much", text: "People whose skin is still firm, since volume added under loose skin can make the sag more obvious." },
      { term: "Stable weight", text: "People whose weight has settled, because a weight change alters how fat grafts and thin cheeks look." },
      { term: "Realistic aims", text: "People who accept that faces are uneven and that a surgeon can shift the balance a little, not remake it." },
    ],
  },

  techniques: {
    lead: "The names are used loosely, and some clinics turn them into price tiers. Ask what material, what cut and what size are in the quote you are given. This page names no implant products or makers.",
    rows: [
      { name: "Solid cheek implants", how: "A shaped implant made of a medical-grade solid material is placed on the cheekbone through a cut inside the mouth or in the lower eyelid, and fixed in place", often: "A flat cheekbone area where the shape needs a fixed, defined lift", ask: "What material and shape do you use, how do you fix it and what happens if I want it removed?" },
      { name: "Fat grafting", how: "Fat from another area is collected, prepared and placed in small amounts at several depths in the cheeks", often: "Hollow cheeks or mild flatness, in people who have enough fat to collect and prefer their own tissue", ask: "How much fat do you expect to last, and when will you judge the result?" },
      { name: "Implants with fat or other facial work", how: "Implants are placed and other areas such as the temples, the chin or the under-eye are treated in the same plan", often: "People with several features that they want balanced", ask: "Does each part have its own line in the quote, and will doing them together lengthen my stay?" },
    ],
    note: "A surgeon may also discuss fillers as a different, non-operative way to add cheek volume. They are covered elsewhere and are not part of this page.",
  },

  extraSections: [
    {
      id: "methods",
      heading: "Implant or fat: how the two compare",
      tocLabel: "Implant or fat",
      lead: "Most people ask which is better. The answer depends on your cheekbone, your skin and how much fat you have, and a surgeon decides. The table lists what each tends to involve. {pending}",
      table: {
        caption: "Method and what a surgeon usually considers. A surgeon decides for you.",
        head: ["Method", "What it usually involves", "What to ask"],
        rows: [
          ["Solid implants", "A pocket on the bone, a device that stays for years and a fixed shape", "How would an implant be removed, and what follow-up do you plan?"],
          ["Fat grafting", "Fat collected from the abdomen or thigh, some absorbed in the weeks after", "How many sessions do you usually plan, and how do you judge the final volume?"],
          ["Skin and bone shape", "The same volume looks different on a different bone, so a plan depends on your face", "Can you show me on a simulation what changes and what does not?"],
          ["Previous fillers", "Old filler can blur the plan and may need to settle or be dissolved first", "Do I need to wait after filler, and for how long?"],
          ["Do nothing for now", "Weight, age and dental changes can alter the cheek, so a wait can help", "What would make you advise waiting?"],
        ],
      },
    },
    {
      id: "asymmetry",
      heading: "Asymmetry: what a plan can and cannot do",
      tocLabel: "Asymmetry",
      lead: "No face is perfectly even. A cheek implant or a fat graft can shift the balance a little, and it cannot make two sides identical. A good plan starts with measuring the difference.",
      paragraphs: [
        "A surgeon looks at the height of each cheekbone, the position of the eyes and the pull of the lip and the nose. Photographs from the front and above show the difference. If one side is flatter, the surgeon may use a larger implant or more fat on that side. If one eye sits lower, a cheek implant will not correct it.",
        "Ask what difference you can expect between the two sides after surgery, and what you should do if one cheek looks fuller or sits differently. Ask also about swelling: one side usually swells more at first, and the final comparison comes weeks later. A second small operation is sometimes needed, and the quote should say what you pay for it.",
      ],
      note: { label: "Ask this", text: "Which differences in my face will this plan leave, and what is the plan if one side looks different after the swelling settles?" },
    },
    {
      id: "diet-leave",
      heading: "Eating, helmets and leave from work",
      tocLabel: "Leave planner",
      table: {
        caption: "General planning ranges for the reviewer to confirm. Your surgeon sets yours. {pending}",
        head: ["Your day", "Usual planning", "Ask your surgeon"],
        rows: [
          ["Desk job at home", "Often one week off, then a gradual return", "Could I work from home sooner, and how long can I talk at a stretch?"],
          ["Office or client meetings", "Often one to two weeks, until bruising has faded", "When will bruising be mild enough for a meeting?"],
          ["Eating", "Soft food first, especially after a cut inside the mouth", "Which foods should I avoid, and for how long?"],
          ["Helmet or face mask", "Pressure on a healing cheek is a concern for the first weeks", "When can I wear a helmet or a tight mask, and how do I fit it?"],
          ["Gym and contact sport", "Wait for the surgeon's approval, often several weeks", "When can I run, lift or play a sport where a blow to the face is possible?"],
        ],
      },
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Which method do you advise for my cheeks, and why not the other one?",
        "Where will the cut sit, and will anything show?",
        "Which material are the implants, how big are they, and will the details be put on paper for me?",
        "How do you check that the two sides match, and what do you do if they do not?",
        "How much fat do you expect to last, and will I need a second session?",
        "Which reviews does the price cover, and what would a further visit cost?",
        "How many of these operations have you done, and how do you handle nerve numbness?",
        "If I need a revision or a removal, what do I pay?",
      ],
    },
  ],

  recovery: {
    lead: "The calendar shows what many people go through. Individual plans differ, and every timing here is a general figure awaiting the plastic surgeon reviewer. {pending}",
    body: "Expect a full, tight face with bruising under the eyes, a numb upper lip or cheek for a while and soft food for the first days. Swelling is worst in week one and fades over weeks or months. Follow the diet, the mouth care and the activity limits you are given.",
    highlights: [
      { pre: "about", big: "1 to 2 weeks", text: "Before many people return to desk work" },
      { pre: "about", big: "4 to 6 weeks", text: "Before strenuous exercise and contact sport are usually allowed" },
      { pre: "months", big: "3 to 6", text: "Swelling settles and the shape can be judged" },
    ],
    timeline: [
      { when: "Day 0 to 2", notice: "Drowsiness, a full tight face, bruising under the eyes and a numb upper lip", doThis: "Rest with your head raised. Take medicines as prescribed. Eat soft food. Keep ice or cool packs as the surgeon advises." },
      { when: "Day 3 to 7", notice: "Peak swelling, bruising that moves downward, stiff speech and an odd feeling in the lip", doThis: "Short walks. Mouth care as advised. Attend the first review. Avoid hard or spicy food." },
      { when: "Week 2", notice: "Stitches dissolving or removed. Bruising fades. The face looks full and slightly uneven", doThis: "Desk work if the surgeon agrees. No blows to the face and no heavy lifting." },
      { when: "Week 3 to 4", notice: "Less swelling. Numbness may linger. Cheeks feel firmer", doThis: "Return to normal meals and light exercise if the surgeon agrees. Ask about wearing a helmet." },
      { when: "Week 6", notice: "Most people feel near normal, though swelling still varies a little through the day", doThis: "Ask about contact sport and heavy exercise. Review visit." },
      { when: "Month 3 to 6", notice: "Swelling mostly down. For fat, some volume has settled", doThis: "Review the shape with the surgeon. Discuss any change only after the swelling has settled." },
      { when: "Year 1 and later", notice: "The cheeks have their settled shape. An implant stays in place", doThis: "Keep your implant record. Tell any dentist or doctor about it." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 6"],
      rows: [
        { label: "Desk work", cells: [{ state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Normal meals", cells: [{ state: "n", text: "Soft" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Meetings in person", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Helmet or tight mask", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Gym or contact sport", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. Swelling, bruising and numbness vary with the method, the cut and your health. Plan weddings, interviews and photos months ahead.",
  },

  risks: {
    lead: "Risk comes with every operation. Ten of the commonly discussed ones follow, each with a short description and a question to ask. Your surgeon covers the full list.",
    rows: [
      { risk: "Infection", means: "Redness, heat, pus or fever at the cut. An infected implant sometimes has to be removed.", ask: "What should I report, and whom do I phone after dark?" },
      { risk: "Implant shift", means: "An implant can move out of position and change how a cheek looks.", ask: "How are the implants fixed to the bone, and what happens if one slips?" },
      { risk: "Asymmetry", means: "The two cheeks can differ in swelling, height or shape, and no operation makes a face even.", ask: "What differences are to be expected, and what happens if one remains?" },
      { risk: "Numbness or altered feeling", means: "The nerve that supplies the cheek and upper lip can be bruised. Numbness is usually temporary.", ask: "For how long is numbness usual, and what is your plan if feeling does not return?" },
      { risk: "Bleeding and bruising", means: "Blood collecting under the skin, sometimes needing a return to theatre.", ask: "If I bleed, what do you do, and where would you treat me?" },
      { risk: "Lumps or hardness from fat", means: "Placed fat can form firm lumps or oily cysts, and some is absorbed.", ask: "What do you do about lumps, and when can I be sure of the volume?" },
      { risk: "Visible or palpable implant edge", means: "Under thin skin, an implant's edge can show or be felt.", ask: "How do you taper the edge, and what is the fix if it can be seen?" },
      { risk: "Change in the smile or the lower eyelid", means: "A pulled lower eyelid or an altered smile can occur with some cuts or sizes.", ask: "Which cut do you use, and how do you protect the eyelid and the smile?" },
      { risk: "Result does not match what was hoped", means: "Cheeks can look too full, too hard or too flat to you.", ask: "How will you guide my choice of size, and what is the charge if I ask for a change later?" },
      { risk: "Anaesthesia risks", means: "Nausea, breathing and heart events, higher with some illnesses.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your surgeon at once for fever, spreading redness or heat, pus, a cheek that swells fast on one side, severe pain, vision changes or breathing difficulty. If you cannot reach your surgeon, go straight to an emergency department.",
    wait: [
      "Your weight is still changing a lot",
      "You have had fillers recently and your surgeon asks you to wait",
      "You smoke or use nicotine and have not stopped as advised",
      "You have an active infection of the mouth, teeth, gums or sinuses",
      "You expect the operation to lift sagging skin or change the shape of your jaw",
      "Your diabetes or blood pressure is not controlled",
      "You cannot attend the follow-up visits an implant needs",
      "You have an important event within a few weeks",
    ],
    tell: [
      "Past facial surgery, fillers, threads and any skin laser treatment",
      "All medicines, supplements and blood thinners",
      "Diabetes, bleeding conditions and allergies",
      "Sinus problems, dental work and any facial injury",
      "Smoking, nicotine, tobacco chewing and alcohol",
      "Scarring tendencies, including keloids",
    ],
  },

  patientQuestions: [
    { q: "Implant or fat?", href: "#methods", linkText: "Read: how the methods compare" },
    { q: "Will my face be even?", href: "#asymmetry", linkText: "Read: asymmetry" },
    { q: "How long off work?", href: "#diet-leave", linkText: "Read: the leave planner" },
    { q: "What are the risks?", href: "#risks", linkText: "Read: the risks table" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
  ],

  quoteProcess: [
    { title: "Your first call goes to a coordinator", text: "Use phone or WhatsApp and say where you live and what you want to know. A booking should not be pressed on you." },
    { title: "A surgeon looks at your face in person", text: "From the front, the side and above. Photos give a rough view, and the final method is chosen at the examination." },
    { title: "A written plan follows", text: "It states the method, the implant material if used, where the cuts go, the surgeon, the facility and the price." },
    { title: "No hurry to decide", text: "Line up two plans for the same method and stay. Keep your money until the examination is done." },
    { title: "After the operation", text: "You get a call after discharge, visits for stitches and dressings and reviews over the months. Implant records stay with you." },
  ],

  quoteChecks: [
    "name the method and, for an implant, the material, the shape and the size?",
    "say where the cuts are and whether fat is collected from another area?",
    "state whether the stay is day care or overnight?",
    "list anaesthesia, theatre and surgeon fees separately?",
    "say whether a second session of fat is in the price?",
    "explain what is covered if an implant needs to be removed or changed?",
  ],

  extras: [
    "A scan or a three-dimensional simulation, if used",
    "Fat collection from another area, if fat grafting is chosen",
    "A second session of fat grafting",
    "A second operation to change or remove an implant",
    "Blood tests and the anaesthesia fitness check",
    "Medicines and mouth care products after discharge",
    "GST, if shown separately",
    "An attendant's stay and your time off work",
  ],

  insurance:
    "Insurance. A cosmetic cheek operation is rarely covered. Reconstruction after an injury or a medical condition may be judged on other terms, so get your insurer's answer in writing before booking. Cashless approval is never promised here.",
  payment:
    "Payment. Payment methods and instalments depend on the hospital and the lender, and this page lists none of them. Pay only after an examination. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "Review by a registered plastic surgeon is still to come, and a name, qualification and date will be added after it.",
    "Recovery timings, diet advice and implant follow-up are general descriptions that the reviewer will check.",
    "No satisfaction or complication numbers appear here, as none have been verified.",
    "The insurance and payment wording is general and still to be confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all four cities): road times, station and airport names, metro status, stays and follow-up arrangements are general
// and must be checked against the partner facility and a dated public source before any page leaves noindex.

const kaDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Cheek Augmentation in Delhi: Cost, Recovery, Risks",
  h1: "Cheek augmentation in Delhi",
  metaDescription: "Cheek augmentation in Delhi: sample cost lines, implant or fat, how earlier fillers change the plan, winter wedding dates and travel across the NCR.",
  intro: "The sample total for cheek augmentation in Delhi depends on the method, the facility and whether earlier fillers need to settle first. No facility partner exists in Delhi yet, which is why no price appears. Many Delhi patients have already had treatment at one or more clinics, so the first question is what is still in the face.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "A partner facility in Delhi is still to be confirmed. Delhi has day-care rooms, procedure suites and full hospitals. Cheek implants need a proper theatre, so check which one each plan names.",
    partners: [{ type: "Hospital or day-care surgical unit with theatre in Delhi (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Theatre, not a procedure room", why: "A device that sits on bone needs a clean surgical field", ask: "Is this done in a real operating theatre, and who handles sterilisation?" },
      { check: "Record of earlier treatments", why: "Old filler or threads change the plan", ask: "How do you record what is already in my face, and do you image it?" },
      { check: "Implant record", why: "A device needs a record for future doctors", ask: "Will I get a written note of the material, shape, size and date?" },
    ],
  },
  travel: {
    intro: "People in Delhi may live at the far end of the NCR, so the time on the road counts more than the distance. The questions are how to travel with a swollen face and how to reach several reviews without losing a day each time.",
    airport: "IGI airport serves Delhi, and the terminal depends on the airline (to be verified)",
    station: "Hazrat Nizamuddin, New Delhi, Old Delhi and Anand Vihar stations, depending on the train (to be verified)",
    stayDays: "To be confirmed by the partner. Day care is common for cheek augmentation {pending}",
    metro: "Delhi Metro runs across most of the city (to be verified). In the first week a car is easier than a crowded coach for a swollen face.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Avoid evening traffic for the review" },
      { from: "East Delhi and Noida", time: "40 to 90 min", tip: "A doctor close to home might check the stitches" },
      { from: "West Delhi", time: "40 to 80 min", tip: "A relative at the wheel makes the first ride easier" },
    ],
    privacyNote: "Bruising under the eyes is easy to keep private in a big city with a week at home. Ask the hospital to keep the procedure name off any message or invoice your office could see.",
    mapCaption: "Journeys across Delhi to the facility, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Delhi facility, if any, will do cheek augmentation, and whether it keeps implant records", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi winter air quality by month (public CPCB station data, with the station and the date)", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: dated peak-hour travel times across Delhi to the facility", source: "", asOf: "" },
  ],
  usefulness: "For people in Delhi and the NCR who have had treatments elsewhere, want a plan that accounts for earlier fillers, and need to fit bruising and swelling around a winter wedding calendar.",
  localCopy: [
    "In Delhi the cheek is often already treated by the time a person reaches a surgeon, so a good plan begins with a list of what has been done.",
    "A winter wedding date in Delhi leaves little time between the swelling and the photographs.",
    "Delhi patients can compare many surgeons, but the plan has to describe the same work for the comparison to mean anything.",
  ],
  localNotes: [
    { heading: "What is already in your face", text: "Many people in Delhi have had filler, threads or a skin treatment at more than one place. Write down what, where and when. Ask the surgeon whether filler needs to settle or be dissolved before surgery." },
    { heading: "Winter wedding season", text: "Delhi weddings crowd the colder months. Bruising fades in about a fortnight, and swelling can last for months. Choose a date well ahead of any event that matters, or later after it. {pending}" },
    { heading: "Winter air and fresh stitches", text: "Winter air in Delhi is poor on many days. We make no claim about what it does to healing. Ask your surgeon about masks, outdoor trips and the month that suits you. {pending}" },
    { heading: "Staying out of sight", text: "A week of bruising under the eyes is easy to hide in a big city, and sunglasses work. Decide what you will tell colleagues and family. How much you share is your choice." },
  ],
  sections: [
    {
      heading: "Starting with a list of earlier treatments",
      paragraphs: [
        "A surgeon in Delhi often meets patients who have had filler in the cheeks or the under-eye, sometimes at several clinics. Old filler can sit in places that change how an implant or fat graft looks, and some products last for a long time. Bring a list with dates and, where you know them, the type used.",
        "Ask the surgeon whether to wait, whether a scan will help and whether any filler should be dissolved first. The answer changes the plan and the cost.",
      ],
    },
    {
      heading: "Implant or fat in a city with many opinions",
      paragraphs: [
        "In Delhi you can see surgeons who prefer implants and others who prefer fat, and each may tell you the other is a mistake. Ask for the reasons. Implants give a defined, fixed shape. Fat uses your own tissue, with some absorption. Neither is right for every face.",
        "Ask each surgeon how many of these operations they do, how they check the two sides match and what they do if you are unhappy. Compare the answers and your own sense of the face.",
      ],
    },
    {
      heading: "Planning around winter weddings",
      paragraphs: [
        "Delhi's wedding season fills the cold months, and many patients want a face that settles before it. A cheek operation needs bruising time of about two weeks and several months before the final shape can be judged. A date a month before a wedding is too close for many surgeons. {pending}",
        "If a family event is fixed, tell the surgeon at the first visit. They may advise a different method, a later date or a smaller change.",
      ],
    },
    {
      heading: "The air and the first weeks",
      paragraphs: [
        "Smoke and fine dust hang over Delhi on many days from about November. A person with fresh cuts inside the mouth and bruising has reason to ask how to go out. Ask whether a mask is acceptable over the cheeks, how often to rinse the mouth and what to do if your eyes or nose are irritated.",
        "Some people prefer to plan the operation outside the worst months. Your surgeon and your diary settle this between them.",
      ],
    },
    {
      heading: "Getting home and back for reviews",
      paragraphs: [
        "The first ride home is easier in a private car, with a family member beside you. Reviews at one week and after a month are short. A long drive across the city makes them feel long, so ask for a slot outside the rush.",
        "Living in Noida, Ghaziabad or Faridabad? Ask the surgeon for a written plan so a doctor nearby can check the stitches. {tbc}",
      ],
    },
    {
      heading: "Photographs, filters and a realistic face",
      paragraphs: [
        "Many Delhi patients arrive with edited photographs of faces they like. A surgeon cannot copy another person's cheekbones onto your face, and the plan has to fit your own bone and skin. Ask to see the plan drawn on you and judge it in ordinary light.",
        "Be wary of any plan that depends on an image alone. A real consultation includes examining the face in movement.",
      ],
    },
  ],
};

const kaGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Cheek Augmentation in Gurgaon: Cost, Recovery, Risks",
  h1: "Cheek augmentation in Gurgaon",
  metaDescription: "Cheek augmentation in Gurgaon: sample cost lines, implant or fat, enough fat for grafting in lean gym-goers, weekend recovery and travel from Delhi and Faridabad.",
  intro: "The sample total for cheek augmentation in Gurgaon depends on the method, the facility and the amount of fat available if you choose grafting. No facility partner exists in Gurgaon yet, which is why no price appears. Many people here train in a gym and work long hours, and both change the plan.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "A partner facility in Gurgaon is still to be confirmed. Hospital campuses and day-care surgical wings line the main roads. Check which one has a plastic surgery team and theatre time for facial work.",
    partners: [{ type: "Hospital campus or day-care surgical unit in Gurgaon (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Fat collection site", why: "Lean patients have limited fat to collect, and the collection area needs care", ask: "Where will you collect fat from, and is there enough for what you plan?" },
      { check: "Visit hours", why: "Long hours leave little room for daytime reviews", ask: "Can I be seen before work or after it?" },
      { check: "Escalation plan", why: "Late-night worry about swelling needs a quick answer", ask: "Whom do I ring at night, and where would I be seen?" },
    ],
  },
  travel: {
    intro: "Patients reach Gurgaon from Delhi, Faridabad and Noida, and rush hour on the highway sets the schedule. The questions are how to get home with bruising under the eyes and how to fit short reviews into a working week.",
    airport: "IGI airport lies on the Delhi side, a short road trip from most of Gurgaon (to be verified)",
    station: "The city's own station, Gurugram, and the Delhi stations nearby (to be verified)",
    stayDays: "To be confirmed by the partner. Day care is common for cheek augmentation {pending}",
    metro: "Metro access is by the Yellow Line and by Rapid Metro on parts of the city (to be verified). A private car is the better first ride home.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Keep reviews away from the highway rush" },
      { from: "Faridabad", time: "60 to 100 min", tip: "Pick a mid-morning review slot" },
      { from: "Noida", time: "70 to 130 min", tip: "Ask if a doctor nearer home can look at the stitches" },
    ],
    privacyNote: "A week of leave is easy to explain in a busy office. Ask about a quiet discharge and a letter with a plain description.",
    mapCaption: "Journeys to the Gurgaon facility from across the NCR, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Gurgaon facility, if any, will do cheek augmentation, and whether it keeps implant records", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: rush-hour road times to the hospital areas of Gurgaon, with a date", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: the metro stops closest to the partner facility, Rapid Metro or Yellow Line", source: "", asOf: "" },
  ],
  usefulness: "For working people in Gurgaon, including men, who train often and have little spare fat, who want to know how that affects the choice between implants and fat, and how to fit bruising into a working calendar.",
  localCopy: [
    "A Gurgaon patient who trains six days a week may have little fat to spare, and that can decide the method.",
    "Under-eye bruising lasts longer than a weekend, and a Monday meeting does not wait for it.",
    "Colleagues in a Gurgaon tower may share a gym and a lift with you, so privacy is a practical matter.",
  ],
  localNotes: [
    { heading: "Lean and fit patients", text: "Gym culture is strong in Gurgaon, and some patients have little body fat. Fat grafting needs fat to collect. Ask the surgeon how much they expect to get from your body and whether an implant suits you better." },
    { heading: "Men and cheek volume", text: "Some men ask about cheek volume as well. A surgeon shapes a male cheek differently from a female one, with a flatter and broader contour. Ask to see the plan drawn on your face. {pending}" },
    { heading: "Exercise after the operation", text: "A gym routine stops for weeks. Ask when you can run, lift and use a mask, and which exercises raise facial pressure. A return that is too early can move an implant or press on swollen cheeks." },
    { heading: "Camera and calls", text: "Bruising under the eyes shows on camera. Ask when you can join video calls, and plan leave for the days you cannot. {pending}" },
  ],
  sections: [
    {
      heading: "When fat is in short supply",
      paragraphs: [
        "Fat grafting takes fat from the abdomen, thighs or flanks. Many fit people in Gurgaon have little to give. A surgeon will pinch and measure it at the first visit, and may say that an implant fits better, or that a small graft in two sessions is possible.",
        "Do not gain weight to qualify for a graft. Ask the surgeon what is realistic for your body as it is.",
      ],
    },
    {
      heading: "The training pause",
      paragraphs: [
        "A cheek operation means weeks away from heavy lifting, running and contact sport. Facial swelling rises with effort, and a sudden jump in blood pressure under the cheeks is uncomfortable. Ask when light cardio is allowed and when you can lift again.",
        "A helmet, a tight mask or a swim cap can press on healing cheeks. Ask when each is acceptable and how to fit them.",
      ],
    },
    {
      heading: "Planning the week around a calendar",
      paragraphs: [
        "A week or two away from work is a common plan, though the surgeon sets yours. In Gurgaon, that often means a quarter-end, a launch or an appraisal. Choose the weeks first and the date after. Keep a spare week in case the surgeon asks you to rest longer. {pending}",
        "Check which kind of leave applies and whether the employer asks for a certificate. Settle this before paying a booking amount.",
      ],
    },
    {
      heading: "Keeping it private in a tower of colleagues",
      paragraphs: [
        "In a Gurgaon office tower, people share lifts, lunch areas and gyms. A small, sudden change in the face invites comments. Some people prefer to take leave and return when the swelling is hard to notice. Others tell a trusted colleague and say little else.",
        "How much you share is your choice. The surgeon needs your full history, and nobody else does. Ask the hospital to keep the procedure name off any letter sent to your employer.",
      ],
    },
    {
      heading: "Highway traffic and a short review",
      paragraphs: [
        "The first review comes within a week, and further visits follow over months. A long drive on the highway for a short visit is tiring. Ask for early or late slots, and ask whether a photo review can replace a visit when you have no concern.",
        "If you live in South Delhi, Faridabad or Noida, ask whether the stitches can be checked closer to home. {tbc}",
      ],
    },
    {
      heading: "Skin care routines and the first weeks",
      paragraphs: [
        "Many Gurgaon patients follow detailed skin care routines with acids, retinoids and facials. Tell the surgeon about each product, and ask when you may restart. Active products on healing cuts or swollen skin cause irritation, and facials that press on the cheeks are better left for weeks.",
        "Sunscreen on the area, once the surgeon allows it, matters in the strong sun of the NCR summer.",
      ],
    },
  ],
};

const kaLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Cheek Augmentation in Lucknow: Cost, Recovery, Risks",
  h1: "Cheek augmentation in Lucknow",
  metaDescription: "Cheek augmentation in Lucknow: sample cost lines, implant or fat, wearing a helmet on a two-wheeler, guest house stays and travel from nearby districts.",
  intro: "The sample total for cheek augmentation in Lucknow depends on the method, the facility and the nights you need near the hospital. No facility partner exists in Lucknow yet, which is why no price appears. Many people here ride a two-wheeler, and a helmet strap on healing cheeks is a practical question.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "A partner facility in Lucknow is still to be confirmed. Cheek augmentation needs a clean theatre and a team that can manage an infection near the face. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital or day-care unit with theatre in Lucknow (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Written method and material", why: "Cheek implants differ widely in material and shape", ask: "What are these implants made of, what size are they, and will I get it written down?" },
      { check: "Rooms and visitors", why: "Families from other districts arrive in groups", ask: "How many attendants can stay with me, and what is the visiting rule?" },
      { check: "Out-of-town follow-up plan", why: "Stitch checks come soon after discharge", ask: "Can the stitch visits fall on one day, and who picks up the phone at night?" },
    ],
  },
  travel: {
    intro: "Barabanki, Sitapur, Hardoi, Raebareli and Unnao all send patients to Lucknow, as does Kanpur. Bruising under the eyes makes a long ride home unattractive, so the stay before the first review needs a plan.",
    airport: "Amausi airport, officially Chaudhary Charan Singh International (to be verified)",
    station: "Lucknow Charbagh station and Lucknow Junction (to be verified)",
    stayDays: "To be confirmed by the partner. Day care is common for cheek augmentation {pending}",
    metro: "A single metro corridor runs through Lucknow from north to south (to be verified). A family car is easier for a person with bruising and a swollen face.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "You can go and return the same day for the first review" },
      { from: "Sitapur", time: "90 to 150 min", tip: "Book a night near the facility before the first review" },
      { from: "Raebareli", time: "90 to 150 min", tip: "Ask for a written plan a local doctor can follow" },
    ],
    privacyNote: "Bruising can stay out of sight if you stay with relatives in the city. Ask that the procedure name does not appear in calls or messages.",
    mapCaption: "How patients reach Lucknow from the districts, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Lucknow facility, if any, will do cheek augmentation, and whether it keeps implant records", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: guest house options near the facility, priced per night", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Lucknow summer temperatures and humidity by month (India Meteorological Department records)", source: "", asOf: "" },
  ],
  usefulness: "For patients in Lucknow and nearby districts who ride two-wheelers, travel in for reviews, and want to know how helmets, sun and a long road home fit around a cheek operation.",
  localCopy: [
    "In Lucknow the first practical question is the helmet, because a strap on a healing cheek is uncomfortable.",
    "A scooter ride home from a hospital with a swollen face is a bad idea, so plan a car or a driver.",
    "The sun on the roads around Lucknow reaches fresh bruises even through a scarf.",
  ],
  localNotes: [
    { heading: "Helmets and the cheek", text: "Many people in Lucknow ride a two-wheeler. A helmet strap and a tight fit press on healing cheeks and can shift swelling. Ask when you can ride and how to fit a helmet. A helmet is a legal requirement, so plan a car for the first weeks. {pending}" },
    { heading: "Sun and dust on bruising", text: "Bruises and fresh scars darken in strong sun in some people. Ask about a hat, a scarf and sunscreen on the cuts and bruises, and what to avoid on the road." },
    { heading: "Barabanki, Sitapur and Hardoi", text: "Patients from these towns often reach Lucknow late in the day. A night near the facility before the first review spares a long ride with a swollen face. Ask what the night costs. {tbc}" },
    { heading: "Language in the clinic", text: "Clinic conversations in Lucknow are mostly in Hindi, and forms are in English. Ask for the written plan in whichever you read more easily." },
  ],
  sections: [
    {
      heading: "Two wheels and a healing face",
      paragraphs: [
        "A scooter or motorbike is the usual transport in much of Lucknow. After a cheek operation, a helmet strap sits across tender skin, and a bump on a road shakes swelling. Ask the surgeon when riding is acceptable and which helmet fit is gentler. In the first fortnight, plan a car or an auto with a family member beside you.",
        "A helmet is a legal requirement, so plan the weeks around it and do not skip it.",
      ],
    },
    {
      heading: "Heat, sun and bruising",
      paragraphs: [
        "Lucknow summers are hot and the sun is strong. Bruising under the eyes and fresh cuts need cover from direct sun for weeks. Ask what sunscreen or cover the surgeon advises, and how to cool a swollen face without wetting the stitches.",
        "In the monsoon, ask about damp dressings and how to keep the mouth clean with frequent rinsing.",
      ],
    },
    {
      heading: "A long road after day care",
      paragraphs: [
        "Most cheek operations are day care. A person from Sitapur or Hardoi faces two hours or more on the road with bruising under the eyes and a numb lip. Many arrange a night with a relative in Lucknow or a guest house near the hospital.",
        "Ask what a stay costs and whether a family member can stay with you. Write down the days of the first review before the operation date is fixed.",
      ],
    },
    {
      heading: "What the family sees",
      paragraphs: [
        "In many Lucknow households a face operation is shared with the family. An elder may ask why the change is needed, and a sibling may compare the result with a photograph. Explain your own reasons before the date. The choice is yours, and whether the operation suits you is for the surgeon to judge.",
        "Ask the surgeon to speak to your family if it helps. They can explain the limits of the operation and the weeks of swelling.",
      ],
    },
    {
      heading: "Weddings, festivals and the calendar",
      paragraphs: [
        "Weddings and festivals crowd the Lucknow diary. A cheek operation takes weeks to settle, and swelling can last for months. A date right before an event is a gamble, and several months of margin is a common suggestion. {pending}",
        "If a festival falls near your operation date, ask which foods and rituals you can follow in the first fortnight, especially fasting, which can matter after anaesthesia.",
      ],
    },
    {
      heading: "Eating, smiling and speaking early on",
      paragraphs: [
        "A numb upper lip changes how you smile and eat. In Lucknow, with its rich table, the first days of soft food can feel long. Dal, khichdi and soups are easy, and kebabs and hard breads wait until the surgeon agrees.",
        "Expect your smile to look a little stiff for a while. Avoid judging the result in the mirror during the first fortnight, since swelling and numbness change how the face moves.",
      ],
    },
  ],
};

const kaKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Cheek Augmentation in Kanpur: Cost, Recovery, Risks",
  h1: "Cheek augmentation in Kanpur",
  metaDescription: "Cheek augmentation in Kanpur: sample cost lines, implant or fat, dust and heat around the fat collection site, local second opinions and travel from Unnao.",
  intro: "The sample total for cheek augmentation in Kanpur depends on the method, the facility and the care of the collection site if you choose fat. No facility partner exists in Kanpur yet, which is why no price appears. People here often weigh a local surgeon against Lucknow or Delhi, and ask how reviews will work.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "A partner facility in Kanpur is still to be confirmed. Cheek augmentation needs a clean theatre and a plan for infection near the face. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital or day-care unit with theatre in Kanpur (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Experience with facial implants and fat", why: "Cheek work is a small field inside plastic surgery", ask: "How often does your team do this, and who handles a problem?" },
      { check: "Wound care for the collection site", why: "A second wound on the abdomen or thigh needs a clean dressing in a dusty city", ask: "Who changes the dressing, and what do I do if it gets wet?" },
      { check: "Implant record", why: "A device needs a record for future doctors", ask: "Will I get a written note of the material, shape, size and date?" },
    ],
  },
  travel: {
    intro: "Kanpur patients come from the city and from towns up to two hours out. Bruising under the eyes shows on a dusty, sunny ride, and a few people look to Lucknow or Delhi for more choice.",
    airport: "Kanpur's Chakeri airport has few flights (to be verified). Most people fly via Lucknow",
    station: "Kanpur Central, the main station",
    stayDays: "To be confirmed by the partner. Day care is common for cheek augmentation {pending}",
    metro: "A metro line runs through part of Kanpur (to be verified). Choose a cab or a family car for the first ride.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Morning slots help avoid the queues at the bridge" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "A doctor near home may be able to check the stitches" },
      { from: "Lucknow", time: "90 to 150 min", tip: "Lucknow is an option, with a longer road to every review" },
    ],
    privacyNote: "Bruising under the eyes is hard to explain to the whole street. Ask the hospital not to name the procedure in calls and messages.",
    mapCaption: "How patients reach Kanpur from Unnao and Fatehpur, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Kanpur facility, if any, will do cheek augmentation, and whether it keeps implant records", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Kanpur humidity and heat by month, with the India Meteorological Department as source", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: the Lucknow road from Kanpur, its usual time and any works, dated", source: "", asOf: "" },
  ],
  usefulness: "For people in Kanpur and nearby towns who want to know how dust and heat affect the wounds of a cheek operation, how a second opinion in another city fits, and how reviews work when the surgeon is far.",
  localCopy: [
    "A Kanpur plan has to think about dust, because a second wound on the abdomen or thigh needs a clean dressing.",
    "Comparing a Kanpur surgeon with one in Lucknow is sensible if the same written plan comes from both.",
    "Bruising under the eyes in Kanpur's May sun is a reason to plan the date with the season in mind.",
  ],
  localNotes: [
    { heading: "Two wounds with fat grafting", text: "Fat grafting leaves a collection site as well as cuts at the cheek. Dust and heat make dressings harder to keep clean. Ask who changes the dressing and how to keep the garment dry. {pending}" },
    { heading: "Summer bruising", text: "Strong heat from April to June brings out sweat and glare in Kanpur. Bruising and fresh stitches need cover from the sun. Ask about a hat, a scarf and sunscreen, and plan the date with the season in mind." },
    { heading: "A Lucknow second opinion", text: "Lucknow, the nearest city we cover, is a common second opinion. Get the same written plan from each surgeon, naming the method and the nights, and only then compare totals." },
    { heading: "Unnao and Kanpur Dehat", text: "From outside the city, ask for the first review on a day you can travel. A written plan lets a doctor near home look at you when a return trip is not possible." },
  ],
  sections: [
    {
      heading: "A second wound in a dusty city",
      paragraphs: [
        "Fat grafting leaves cuts at the collection site, often the abdomen or the thigh, as well as at the cheeks. Kanpur is industrial and its roads are dusty all year. Whether local air affects healing is not something this page claims either way. Ask the surgeon how often dressings change, who changes them and what to do if a dressing gets wet.",
        "A compression garment over the collection site is worn for weeks. In May it is hot. Ask what to wear under it and how to wash it.",
      ],
    },
    {
      heading: "Reviews if the surgeon is elsewhere",
      paragraphs: [
        "Some Kanpur patients pick a surgeon in Lucknow or Delhi for the wider field. Reviews then mean a road trip every time, with a night away and an attendant. Ask which visits need you in the room and which can be done from photographs.",
        "Keep the written plan, the implant record and one number to ring after discharge, in whichever city you choose.",
      ],
    },
    {
      heading: "Heat, sun and bruising",
      paragraphs: [
        "Bruising under the eyes shows in the strong Kanpur sun, and a scarf over the face draws its own glances. Shade, a hat and a car with the windows up help in summer. December fog slows the roads to a review, so allow time. The surgeon decides the date on medical grounds.",
        "If a month is open, ask which one the surgeon prefers for your face.",
      ],
    },
    {
      heading: "Helmets and the city roads",
      paragraphs: [
        "Many people in Kanpur ride a two-wheeler. A helmet strap rests close to the cheek, and a pothole shakes a swollen face. Ask when riding is acceptable and how to fit a helmet over healing cheeks. For the first fortnight, plan a car or an auto with a family member.",
        "A helmet is a legal requirement, so plan the weeks around it.",
      ],
    },
    {
      heading: "A neighbourhood that notices",
      paragraphs: [
        "Neighbours in Kanpur notice a change in a face quickly. Say what you wish and no more. Some days at a relative's place across the city let the bruising fade out of view.",
        "Settle your answer to the obvious question before the date. The hospital should not put the procedure name in messages, and only the surgeon needs your complete history.",
      ],
    },
    {
      heading: "Planning around sinus problems",
      paragraphs: [
        "Dusty cities bring many people with blocked noses and sinus trouble, and cheek surgery sits close to the sinuses. Tell the surgeon about any sinus history, allergies or frequent colds, and ask whether treatment should come first.",
        "A cold with heavy sneezing in the first week puts pressure on the face. Ask what to take for a cold and when to call, and keep a clean handkerchief and a mask for crowded places.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ cost lines and cost page
const kaCosts: CostLine[] = [
  line(T, 1, "Consultation and examination", "The surgeon and the facility"),
  line(T, 2, "Scan or simulation, if used", "Type of imaging and where it is done"),
  line(T, 3, "Cheek implants, usual total", "Material, shape, cut and anaesthesia"),
  line(T, 4, "Fat grafting to the cheeks, usual total", "Fat collection, area and number of sessions"),
  line(T, 5, "Add-on: another facial procedure in the same sitting", "Which procedure and how long it adds"),
  line(T, 6, "Second session of fat grafting", "Whether the first quote covers it"),
  line(T, 7, "Dressings, garment and follow-up visits", "Ask in writing before you book"),
  line(T, 8, "Removal or exchange of an implant", "Ask whether the first quote covers it"),
];

export const cheekCostPage: NationalCostPage = {
  seoTitle: "Cheek Augmentation Cost in India: What Sets the Bill",
  metaDescription: "How cheek augmentation cost is built: implants or fat, imaging, anaesthesia, second sessions and follow-up. Sample ranges are labelled and dated once real quotes exist.",
  h1: "Cheek augmentation cost in India",
  answer: "The total depends on the method (implants or fat), the anaesthesia, the facility and any second session. This page carries no price for now. A dated range will take the place of this note once real quotes are in hand.",
  unit: "total",
  rangeHeading: "Sample totals by method",
  rangeCaption: "Read each line as its own case. They do not sum to one price.",
  planner: {
    heading: "Build the quote you are given line by line",
    formula: "Total = surgeon + anaesthesia + theatre + implant or fat handling + imaging + dressings + follow-up",
    steps: [
      "Ask which method the quote covers, and which material if implants.",
      "Ask whether fat collection from another area is in the price, and how many sessions are covered.",
      "Find out if it is day care or a night in hospital, and the price of an added night.",
      "Ask how many reviews the price includes, and over how many months.",
      "Ask what removal, exchange or a second session would cost.",
    ],
  },
  extraSections: [
    {
      id: "read-the-quote",
      heading: "Reading two cheek augmentation quotes side by side",
      tocLabel: "Reading two quotes",
      lead: "Two quotes can both say cheek augmentation and describe different operations. The table lists the lines that most often differ.",
      table: {
        caption: "What to look for in each line of a quote.",
        head: ["Line", "What may differ between quotes", "What to ask"],
        rows: [
          ["Method", "Implants in one quote, fat in another", "Which method does this price cover?"],
          ["Material", "Named in one quote and left blank in another", "What are the implants made of, and how is that recorded?"],
          ["Fat", "Collection included in one, charged separately in another", "Is collection from another area in the price?"],
          ["Sessions", "One session in one quote and two in another", "How many sessions are in the price, and what is a second one?"],
          ["Anaesthesia", "Local with sedation in one, general in another", "Which anaesthesia, and what does it add?"],
          ["Removal", "Covered in one quote, charged in full in another", "What do I pay to remove or exchange an implant?"],
        ],
      },
    },
  ],
  factors: [
    { factor: "Method", why: "Implants and fat grafting involve different operations, and fat adds a collection site and a garment." },
    { factor: "Material and shape", why: "The device itself costs more or less with its shape and size, and some quotes show it as its own line." },
    { factor: "Sessions", why: "Fat is partly absorbed, and a second session adds a fee." },
    { factor: "Anaesthesia", why: "Sedation with local and full general anaesthesia carry different fees, and a longer operation adds to it." },
    { factor: "Day care or stay", why: "Most cheek operations go home the same day, while a combined plan may need a night." },
    { factor: "Surgeon and team", why: "The surgeon's training and experience, and the assisting team, move the fee. We rank no surgeon." },
    { factor: "Follow-up", why: "Reviews, an implant record and later removal may or may not be in a quote." },
    { factor: "City and facility", why: "Fees follow local rents, wages and the type of facility, so they vary by city." },
  ],
  notIncluded: [
    "A scan or a three-dimensional simulation",
    "Fat collection from another area, if fat is chosen",
    "A second session of fat grafting",
    "Extra nights in hospital",
    "Blood tests and the anaesthesia fitness check",
    "Medicines and mouth care products after discharge",
    "A second operation to change or remove an implant",
    "GST, if shown separately",
  ],
  compareQuotes: [
    "Have each facility name the method and, for implants, the material and shape.",
    "Compare totals for the same method and the same number of sessions only.",
    "Check who will operate and where their registration can be verified.",
    "Ask what a second session, a change or a removal would cost.",
    "Pay no package amount until you have been examined in person.",
  ],
  insurance: "A cosmetic cheek operation is rarely covered. Reconstruction after an injury or a medical condition may be judged on other terms, so ask your insurer in writing.",
  payment: "Any instalment plan comes from the hospital or lender, and none is described here. How GST is shown is to be confirmed. {tbc}",
  method: "This page holds no price at present. Every future line will give its source type, its number of data points and its collection date, and the pending label stays until three dated points from separate sources exist. No other website's figures are used here, and one city's range is not applied to another.",
  faqs: [
    { q: "What is included in a cheek augmentation price?", a: "Usually the surgeon, anaesthesia, theatre and a basic set of dressings. Imaging, the implants, fat collection, medicines and extra visits can be separate. Ask for a written list." },
    { q: "Does fat grafting cost less than implants?", a: "Not always. Fat collection, a garment and a second session add up. Compare the full plan over a year, with every session counted." },
    { q: "Does insurance cover cheek augmentation?", a: "Usually not for cosmetic reasons. Reconstruction after an injury may be treated differently. Check the policy wording and ask in writing." },
    { q: "Why do two clinics quote different totals?", a: "Method, material, anaesthesia and follow-up can all differ. Ask for line items and compare like with like." },
    { q: "Is removal of an implant included?", a: "Only if the quote says so. Ask before you book." },
    { q: "Can I pay in instalments?", a: "Some hospitals and lenders allow it. Terms vary and are not shown here." },
  ],
  sources: [NMC_SOURCE],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 3 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "cheekaug-what", 1, "What is the difference between cheek implants and fat grafting?", "Implants are solid devices placed on the cheekbone and give a fixed shape. Fat grafting uses your own fat, collected from another area, and some of it is absorbed. A surgeon decides which fits your face and your body."),
  faqRow(T, null, "cheekaug-facelift", 2, "Will cheek augmentation lift sagging skin?", "No. It adds volume under the skin. Where skin sags, a lift may be the operation to discuss. See the [facelift page](/facelift)."),
  faqRow(T, null, "cheekaug-fillers", 3, "I have had fillers before. Does that matter?", "Yes. Old filler can sit where an implant or fat would go, and some of it lasts a long time. Tell the surgeon what you had, where and when."),
  faqRow(T, null, "cheekaug-scar", 4, "Where are the cuts and will they show?", "Inside the upper lip, or in the lower eyelid, and sometimes at the cheek for fat. A cut inside the mouth leaves the skin unmarked. A cut in the eyelid leaves a fine line at the lash edge."),
  faqRow(T, null, "cheekaug-even", 5, "Will both cheeks be the same?", "No face is perfectly even. A surgeon can shift the balance a little, and the plan should say what difference may remain. {pending}"),
  faqRow(T, null, "cheekaug-remove", 6, "Can an implant be taken out later?", "Yes. It is a second operation under anaesthesia. Ask what removal costs and whether the first quote covers it."),
  faqRow(T, null, "cheekaug-last", 7, "How much fat will last?", "Some fat is absorbed in the weeks after the operation, and the amount varies. A surgeon cannot give a fixed figure, and a second session is sometimes needed. {pending}"),
  faqRow(T, null, "cheekaug-hi-kharcha", 8, "Cheek augmentation ka kharcha kis par depend karta hai?", "Method par (implant ya fat), anaesthesia par, kitne session lagenge us par aur follow-up par. Quote mein har line likhwa lein. Dekhein [cost page](/cost/cheek-augmentation)."),
  faqRow(T, null, "cheekaug-hi-rest", 9, "Cheek ke operation ke baad kitne din aaram karna padta hai?", "Aam taur par 1 se 2 hafte, aankhon ke neeche neel aur sujan rehti hai. Surgeon aapka plan tay karta hai. {pending}"),
  faqRow(T, null, "cheekaug-hi-helmet", 10, "Operation ke baad bike chalate waqt helmet kab pehen sakte hain?", "Pehle kuch hafte surgeon se poochhein, kyunki helmet ka strap sujan wale gaal par dabav daalta hai. Tab tak car ya auto ka plan rakhein. Helmet zaroori hai, isliye uska sahi fit surgeon se poochh lein."),

  // ---- Delhi
  faqRow(T, "delhi", "cheekaug-del-filler", 20, "How do I list earlier filler for the surgeon?", "Write down what you had, where and when, and bring any treatment cards. Ask whether you need to wait or whether the filler needs to be dissolved first."),
  faqRow(T, "delhi", "cheekaug-del-wedding", 21, "How far ahead of a winter wedding should I plan?", "Several months is often advised, because swelling takes time to settle. The surgeon advises for you. {pending}"),
  faqRow(T, "delhi", "cheekaug-del-air", 22, "Does winter air matter for healing?", "We make no claim about that. Ask your surgeon about masks, outdoor trips and the right month for you."),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "cheekaug-ggn-lean", 20, "I am lean from training. Can I still have fat grafting?", "A surgeon checks how much fat you have to collect. Some lean patients do better with implants or a small graft in two sessions. Do not gain weight to qualify."),
  faqRow(T, "gurgaon", "cheekaug-ggn-gym", 21, "When can I go back to the gym?", "Many surgeons advise weeks without heavy lifting or running, since effort raises facial swelling. Ask your surgeon for your dates. {pending}"),
  faqRow(T, "gurgaon", "cheekaug-ggn-calls", 22, "When can I join video calls?", "Bruising under the eyes shows on camera. Ask when you can join, and plan leave for the days you cannot. {pending}"),

  // ---- Lucknow
  faqRow(T, "lucknow", "cheekaug-lko-helmet", 20, "Can I ride a two-wheeler after the operation?", "Not at first. A helmet strap presses on healing cheeks. Ask your surgeon when and how to fit it, and plan a car or an auto for the first weeks."),
  faqRow(T, "lucknow", "cheekaug-lko-district", 21, "I live in Sitapur or Hardoi. Do I need to stay in Lucknow?", "Many people stay a night near the facility. If you head home, take a written plan and name a local doctor who can look at your cheeks."),
  faqRow(T, "lucknow", "cheekaug-lko-wedding", 22, "How far ahead of a wedding should I plan?", "Several months is often advised, because swelling and bruising take time to settle. The surgeon advises for you. {pending}"),

  // ---- Kanpur
  faqRow(T, "kanpur", "cheekaug-knp-dust", 20, "How do I keep a collection site clean in dusty Kanpur?", "Ask the surgeon how often dressings change, who changes them and what to do if one gets wet. Keep the garment clean and dry."),
  faqRow(T, "kanpur", "cheekaug-knp-city", 21, "Is it better to stay with a Kanpur surgeon or go to a larger city?", "Count the whole cost of each: travel, a night's stay, an attendant and every review. Whichever you pick, get a written plan and the implant record."),
  faqRow(T, "kanpur", "cheekaug-knp-privacy", 22, "How do I manage questions from neighbours?", "Decide in advance what you will say. Some people stay a few days with a relative. You do not have to explain the operation."),
];

export const cheekAugmentation: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Cheek Augmentation: Implants or Fat, Recovery",
      description: "How cheek augmentation works: implants vs fat grafting, asymmetry, what it cannot lift, a week-by-week recovery calendar and risks. Results vary.",
      cityTitle: "Cheek Augmentation in {city}: Cost, Recovery, Risks",
    },
    content: cheekContent,
    display: cheekDisplay,
    deskWork: "About 1 to 2 weeks, to be confirmed by the reviewer",
    costPage: cheekCostPage,
    costFactors: cheekCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: kaCosts,
  faqs,
  cityPages: [kaDelhi, kaGurgaon, kaLucknow, kaKanpur],
};
