import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// Chin augmentation (implant, sliding genioplasty, fat grafting): hub, four city pages, cost lines, FAQs and the national cost page.
// Rules applied: no outcome promise, no counts, no named facility, doctor, brand or manufacturer, no figure for price.
// TODO-VERIFY: every day and week range, the diet timings, the follow-up schedule for an implant and the stay are general
// descriptions for the plastic surgeon reviewer to confirm or replace. Marked {pending} where they are shown.

const T = "chin-augmentation";

export const chinDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What chin augmentation changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar for chin augmentation, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/chin-augmentation#risks",
  priceLabel: "Chin augmentation, usual total bill",
  priceLinkText: "Other methods and add-ons",
  costMode: "options",
  costHeading: "What chin augmentation costs, by method",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Implant, genioplasty and fat grafting",
    techniquesCaption: "Plain differences between the three methods. A surgeon decides which fits your chin, jaw and bite.",
    tocTechniques: "Implant, bone or fat",
  },
  tocLabels: { surgery: "What it changes", choices: "Methods and situations" },
};

export const chinContent: TreatmentContent = {
  dek: "Chin augmentation adds projection to a small or set-back chin, with a solid implant, a cut and slide of the chin bone (sliding genioplasty) or fat taken from your own body. It does not correct a bite problem or a small jaw. The [cost](/cost/chin-augmentation) depends on the method and the facility. A plastic surgeon decides who it suits, and many people return to desk work in about a week {pending}.",

  shortAnswers: [
    { q: "What does it change?", a: "How far the chin sits forward in profile. It leaves the teeth, the bite and the width of the jaw alone.", href: "#surgery", linkText: "What it changes" },
    { q: "Which method?", a: "A solid implant, a bone slide or fat. Each has its own limits, and the table sets them side by side.", href: "#methods", linkText: "Implant, bone or fat" },
    { q: "What about my bite?", a: "A small chin sometimes goes with a bite or jaw problem. A dentist or orthodontist may need to see you first.", href: "#jaw-bite", linkText: "Chin, jaw and bite" },
    { q: "Is there follow-up for an implant?", a: "Yes. Keep a written record of the implant and arrange reviews. Ask what happens if it shifts or needs removal.", href: "#device-follow-up", linkText: "Implant follow-up" },
  ],

  operation: {
    lead: "Chin augmentation is a small facial operation under local anaesthesia with sedation or under general anaesthesia. The surgeon makes a cut under the chin or inside the lower lip, builds a pocket on the bone and places an implant, or cuts and moves the bone, or injects fat. A surgeon decides whether it suits you.",
    body: "A cut under the chin leaves a small scar in the skin fold that fades over months. A cut inside the mouth leaves the skin unmarked but carries its own infection and healing questions. The operation changes the profile and little else. It does not alter the bite, the width of the jaw or the neck. Read how it relates to [rhinoplasty](/rhinoplasty), a [facelift](/facelift) and a [neck lift](/cost/neck-lift).",
    caption: "A side view of the chin, the lower jaw and the position of an implant or a bone cut.",
    ask: "Which method suits my chin and my bite, where will the cut sit, and what will I need to do for follow-up?",
    how: [
      "Consultation: the surgeon examines your face from the front and the side, checks the bite, the teeth and the neck, and looks at any past chin or jaw treatment.",
      "Imaging: some surgeons ask for a side X-ray or a scan of the jaw, and may advise a dental opinion.",
      "Planning: you agree on how much projection suits your face, since too much is easy to overshoot and hard to undo.",
      "Anaesthesia: local anaesthesia with sedation, or general anaesthesia. The anaesthetist explains the plan and the risks.",
      "Operation: an implant is placed through the chosen cut, or the bone is cut and moved forward and fixed with small plates and screws, or fat is placed after being collected from another area.",
      "Closure and dressing: the cut is closed with fine stitches. A chin strap or tape is often applied.",
      "Stay: most people go home the same day. Ask whether an overnight stay is advised for you {pending}.",
    ],
    whoItSuits: [
      { term: "A set-back chin", text: "Adults whose chin sits behind the line of the lower lip or the nose in profile, and who want a more balanced side view." },
      { term: "A finished jaw", text: "People whose facial growth is complete, which a surgeon usually confirms from age and imaging." },
      { term: "A settled bite", text: "People whose teeth and bite have been checked, because some small chins need a dental or jaw plan first." },
      { term: "Clear aims", text: "People who can describe what bothers them in profile and who accept that the face is never symmetrical." },
    ],
  },

  techniques: {
    lead: "Surgeons use these names loosely, and some clinics use them as price tiers. Ask what material, what cut and what bone work are in the quote you are given. This page names no implant products or makers.",
    rows: [
      { name: "Solid implant", how: "A shaped implant made of a medical-grade solid material is placed in a pocket on the chin bone, through a cut under the chin or inside the lip", often: "A small chin with a normal bite, in people who want a quick operation that can be reversed by removal", ask: "What material and shape do you use, and what happens if I want it removed later?" },
      { name: "Sliding genioplasty", how: "The front of the chin bone is cut, moved forward, up, down or sideways, and fixed with small plates and screws", often: "A bone that needs moving in more than one direction, or a chin that needs height changed as well as projection", ask: "How much will you move the bone, and what nerve and tooth root checks do you make?" },
      { name: "Fat grafting", how: "Fat taken from another area is injected into the chin in small amounts", often: "A small change in projection, or in people who prefer their own tissue", ask: "How much of the fat do you expect to last, and will I need a second session?" },
      { name: "Implant with fat or other facial work", how: "The chin is built up and other areas such as the cheeks or the neck are treated in the same plan", often: "People with several features that they want balanced", ask: "Is each part a separate line in the quote, and does the combined time change my stay?" },
    ],
    note: "A jaw that is small or set back as a whole, or a bite that does not close well, may need orthodontic or jaw surgery planning. See the section on chin, jaw and bite.",
  },

  extraSections: [
    {
      id: "methods",
      heading: "Implant, bone or fat: how the three compare",
      tocLabel: "Implant, bone or fat",
      lead: "Most people ask which one is better. The answer depends on your chin and your bite, and a surgeon decides. The table lists what each tends to involve. {pending}",
      table: {
        caption: "Method and what a surgeon usually considers. A surgeon decides for you.",
        head: ["Method", "What it usually involves", "What to ask"],
        rows: [
          ["Solid implant", "Short operation, a pocket on the bone, a material that stays in place for years", "What follow-up do you plan, and what are the signs that an implant has moved?"],
          ["Sliding genioplasty", "A bone cut with plates and screws, longer swelling and a longer operation", "Can the plates be felt, and would they ever need removal?"],
          ["Fat grafting", "No implant, some of the fat is absorbed, a second session is sometimes needed", "How many sessions do you usually plan?"],
          ["Combination", "Adds time under anaesthesia and widens the area of swelling", "Which parts could be left for a second stage?"],
          ["Do nothing for now", "A second look in a few months may change the plan, especially if weight or teeth are changing", "What would make you advise waiting?"],
        ],
      },
    },
    {
      id: "jaw-bite",
      heading: "Chin, jaw and bite: when a dentist comes first",
      tocLabel: "Chin, jaw and bite",
      lead: "A chin that looks small is sometimes the visible part of a bigger pattern. The jaw may sit back, the teeth may not meet well or the neck may be full. A surgeon will check for this, and may send you to a dentist or an orthodontist.",
      paragraphs: [
        "A chin implant adds to the front of the chin. It does not move the teeth or the jaw. If the lower jaw is set back or the bite is open, a dental or jaw plan may do more for the profile and for chewing. This is for a surgeon and a dentist to decide together after a full examination. This site covers no operation that reshapes the width or angle of the jaw.",
        "If you have braces or plan to start them, tell the surgeon. The order matters. Some people complete dental treatment first, and others plan the two together. Ask your dentist and your surgeon the same question and compare the answers.",
      ],
      note: { label: "Ask this", text: "Is my chin small, or is my whole lower jaw set back, and do I need a dentist to see me before I decide?" },
    },
    {
      id: "device-follow-up",
      heading: "If you have an implant: follow-up and records",
      tocLabel: "Implant follow-up",
      lead: "An implant is a device that stays in the body for years, so follow-up matters more than with most facial operations. Ask for these points in writing. {pending}",
      bullets: [
        "A record of the implant: the material, the size and the date, kept by you and by the hospital.",
        "A review schedule: some surgeons see you at a week, a month and a few months, and then when you have a concern.",
        "Signs to report: a lump or shift in the chin, pain, redness, a discharge, a numb lower lip that does not recover, or a change in how your lip sits.",
        "What removal involves: ask how an implant would be taken out, and whether that is covered in the original quote.",
        "Changes in your health: tell the surgeon before dental surgery, jaw X-rays or any procedure near the chin.",
        "Moving city: carry the implant record and a letter from your surgeon, so a doctor elsewhere knows what you have.",
      ],
    },
    {
      id: "diet-leave",
      heading: "Eating, speaking and leave from work",
      tocLabel: "Leave and diet",
      table: {
        caption: "General planning ranges for the reviewer to confirm. Your surgeon sets yours. {pending}",
        head: ["Your day", "Usual planning", "Ask your surgeon"],
        rows: [
          ["Desk job at home", "Often three to five days off, then a gradual return", "Can I work from home earlier, and for how long can I speak at a time?"],
          ["Office or client meetings", "Often one to two weeks, until the swelling is hard to notice", "When will the swelling be mild enough for a meeting?"],
          ["Eating", "Soft food first, especially after a cut inside the mouth", "Which foods should I avoid, and for how long?"],
          ["Mouth care", "Rinsing and brushing as advised, particularly after an inside-the-mouth cut", "How do I clean my teeth near the cut?"],
          ["Gym and contact sport", "Wait for the surgeon's approval, often several weeks", "When can I run, lift or play a sport with a risk of a blow to the chin?"],
        ],
      },
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Which method do you advise for my chin, my jaw and my bite, and why not the others?",
        "Where will the cut sit, and will anything show?",
        "What material is the implant, what shape and what size, and do I get the record in writing?",
        "How do you plan the amount of projection, and can I see a simulation?",
        "What happens if I want it removed or changed?",
        "What follow-up is in the price, and what does an extra visit cost?",
        "How often do you do this operation, and what do you do about nerve numbness?",
        "If I need a revision, what do I pay?",
      ],
    },
  ],

  recovery: {
    lead: "Below is a typical course. Your surgeon may change it for you, and the plastic surgeon reviewer will confirm or replace the general timings shown. {pending}",
    body: "Expect a swollen, tight chin, a numb lower lip for a while and a strap or tape for the first days. Swelling peaks in the first week and eases over weeks to months. Keep to the diet, the mouth care and the activity limits you are given.",
    highlights: [
      { pre: "about", big: "1 week", text: "Before many people return to desk work" },
      { pre: "about", big: "4 to 6 weeks", text: "Before strenuous exercise and contact sport are usually allowed" },
      { pre: "months", big: "3 to 6", text: "Swelling settles and the final profile can be judged" },
    ],
    timeline: [
      { when: "Day 0 to 2", notice: "Drowsiness, a tight chin, a strap or tape and a numb lower lip", doThis: "Rest with your head raised. Take medicines as prescribed. Eat soft food and keep the strap on." },
      { when: "Day 3 to 7", notice: "Peak swelling, bruising along the jaw, stiff speech and an odd feeling in the lip", doThis: "Short walks. Mouth care as advised. Attend the first review. Avoid hard or spicy food." },
      { when: "Week 2", notice: "Stitches out or dissolving. Swelling ebbs but the chin still looks full", doThis: "Desk work if the surgeon agrees. No blows to the chin and no heavy lifting." },
      { when: "Week 3 to 4", notice: "Less swelling. The numbness may linger. The chin feels firmer", doThis: "Return to normal meals and light exercise if the surgeon agrees." },
      { when: "Week 6", notice: "Most people feel close to usual, with a small change in swelling during the day", doThis: "Ask about contact sport and heavy exercise. Review visit." },
      { when: "Month 3 to 6", notice: "Swelling mostly down. The profile settles", doThis: "Review the profile with the surgeon. Discuss any change only after the swelling has settled." },
      { when: "Year 1 and later", notice: "The chin has its final shape. An implant stays in place", doThis: "Keep your implant record. Tell any dentist or doctor about it." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 6"],
      rows: [
        { label: "Desk work", cells: [{ state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Normal meals", cells: [{ state: "n", text: "Soft" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Meetings in person", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Driving or riding", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Gym or contact sport", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. Swelling, numbness and diet limits vary with the method, the cut and your health. Plan interviews, weddings and photos months ahead.",
  },

  risks: {
    lead: "No operation is free of risk. The ten below are among the most common, and each comes with a question for your surgeon, who will go through the rest.",
    rows: [
      { risk: "Infection", means: "Redness, heat, pus or fever at the cut. An infected implant sometimes has to be removed.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "Implant shift", means: "The implant can move out of position, which changes how the chin looks.", ask: "How do you hold the implant in place, and what do you do if it moves?" },
      { risk: "Bone changes under an implant", means: "The bone beneath an implant can thin slowly over time in some people.", ask: "How do you watch for this over the years?" },
      { risk: "Nerve numbness or weakness", means: "The nerve to the lower lip and chin skin can be bruised or stretched. Numbness is usually temporary, and a weak lower lip can change a smile for a while.", ask: "How long does numbness usually last, and what do you do if it does not recover?" },
      { risk: "Bleeding and bruising", means: "Blood collecting under the skin, sometimes needing a return to theatre.", ask: "What do you do if I bleed, and where would I be treated?" },
      { risk: "Asymmetry", means: "The two sides can differ in swelling, projection or position.", ask: "Which differences are normal, and what is the plan if one persists?" },
      { risk: "Visible or palpable implant edge", means: "The edge of an implant can be seen or felt under thin skin.", ask: "How do you shape the edge, and what do you do if it shows?" },
      { risk: "Scarring", means: "A small scar under the chin can be wide or dark in some people.", ask: "What scar care do you advise, and where will the cut sit?" },
      { risk: "Outcome does not match what was hoped", means: "An implant that is too big or too small may be removed or exchanged.", ask: "How will you help me choose, and what do I pay if I want a change?" },
      { risk: "Anaesthesia risks", means: "Nausea, breathing and heart events, higher with some illnesses.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your surgeon at once for fever, spreading redness or heat, pus, a chin that swells fast or turns hard, severe pain, numbness that spreads or breathing difficulty. If your surgeon is unreachable, go to an emergency department at once.",
    wait: [
      "You are still growing, or your jaw is not fully developed",
      "Your bite or jaw has not been checked by a dentist",
      "You plan braces or dental surgery soon",
      "You smoke or use nicotine and have not stopped as advised",
      "You have an active infection of the mouth, teeth or gums",
      "Your weight is still changing a lot",
      "You expect the operation to change your jaw width or your whole face",
      "You cannot attend the follow-up visits an implant needs",
    ],
    tell: [
      "Past chin, jaw or facial surgery and any fillers",
      "Braces, dental plans and any jaw clenching or grinding",
      "All medicines, supplements and blood thinners",
      "Diabetes, bleeding conditions and allergies",
      "Smoking, nicotine, tobacco chewing and alcohol",
      "Scarring tendencies, including keloids",
    ],
  },

  patientQuestions: [
    { q: "Implant, bone or fat?", href: "#methods", linkText: "Read: how the methods compare" },
    { q: "Does my bite matter?", href: "#jaw-bite", linkText: "Read: chin, jaw and bite" },
    { q: "What follow-up does an implant need?", href: "#device-follow-up", linkText: "Read: implant follow-up" },
    { q: "How long off work?", href: "#diet-leave", linkText: "Read: leave and diet" },
    { q: "What are the risks?", href: "#risks", linkText: "Read: the risks table" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
  ],

  quoteProcess: [
    { title: "A coordinator picks up your first call", text: "Phone or WhatsApp, and you give your town and questions. No one should push a booking on this call." },
    { title: "A surgeon checks your face and your bite", text: "In person, from the front and the side. Photos give a first idea, and the method is chosen at the examination." },
    { title: "The written plan comes next", text: "It names the method, the implant material if one is used, the cut, the surgeon, the facility and the price." },
    { title: "Take as long as you need", text: "Set two plans next to each other for the same method and stay. Make no payment before the examination." },
    { title: "Follow-up after the operation", text: "A call after discharge, visits for stitches and dressings, and later reviews. Any implant record stays with you." },
  ],

  quoteChecks: [
    "name the method and, for an implant, the material and the shape?",
    "say whether a side X-ray or a scan is included?",
    "state whether the stay is day care or overnight?",
    "list anaesthesia, theatre and surgeon fees separately?",
    "say whether follow-up visits for the implant are included, and for how long?",
    "explain what is covered if the implant needs to be removed or changed?",
  ],

  extras: [
    "A side X-ray or jaw scan, if advised",
    "A dental review, if advised",
    "Fat collection, if fat grafting is chosen",
    "A second operation to change or remove an implant",
    "Blood tests and the anaesthesia fitness check",
    "Medicines and mouth care products after discharge",
    "GST, if shown separately",
    "An attendant's stay and your time off work",
  ],

  insurance:
    "Insurance. Cover for cosmetic chin work is uncommon. Jaw surgery needed for a bite or breathing problem may be treated differently, so read the policy wording and ask your insurer in writing before booking. Cashless approval is never promised here.",
  payment:
    "Payment. Each hospital and lender sets its own terms for payment and instalments. None appear on this page, and nothing should be paid before you have been examined. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "The medical review has not happened yet. A reviewing plastic surgeon will be named, with qualification and date, once they sign off.",
    "Timings, diet advice and the implant follow-up schedule are general and wait for the reviewer.",
    "We give no satisfaction or complication figures, because none has been checked.",
    "Insurance and payment notes are general and still to be confirmed.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all four cities): road times, station and airport names, metro status, dental and orthodontic referral routes and stays
// are general and must be checked against the partner facility and a dated public source before any page leaves noindex.

const caDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Chin Augmentation in Delhi: Cost, Recovery, Risks",
  h1: "Chin augmentation in Delhi",
  metaDescription: "Chin augmentation in Delhi: sample cost lines, implant, bone or fat, checking claims from many clinics, orthodontic referral and travel across the NCR.",
  intro: "The sample total for chin augmentation in Delhi depends on the method, whether a dental or jaw opinion is needed first and the facility. We have not yet confirmed a partner facility in Delhi, so there is no price here. Delhi has many clinics and many online claims, so the first job is to separate a plan you can check from an advertisement.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "We have not yet confirmed a partner facility in Delhi. A chin implant is a small operation, but it needs a sterile theatre and a plan for infection. Delhi has day-care rooms of every kind, so look at what each one is set up to do.",
    partners: [{ type: "Day-care unit or hospital with theatre in Delhi (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "A proper operating theatre", why: "An implant in the chin needs a clean field, and a procedure room is not the same as a theatre", ask: "Will my operation be in an operating theatre, and who looks after sterilisation?" },
      { check: "Imaging in the plan", why: "A side X-ray shows the bone and helps the plan", ask: "Is a side X-ray or a jaw scan part of the planning, and who reads it?" },
      { check: "Implant record", why: "A device needs a record for future doctors", ask: "Will I get a written note of the material, shape, size and date?" },
    ],
  },
  travel: {
    intro: "A patient in Delhi can live at the far end of the NCR, and the clock matters more than the kilometres. The questions are how to travel with a numb lip and a strap, and how to reach a dentist and a surgeon without losing a day each time.",
    airport: "Indira Gandhi International Airport is the usual arrival point (to be verified)",
    station: "Main stations are New Delhi and Old Delhi, with Nizamuddin and Anand Vihar for some trains (to be verified)",
    stayDays: "To be confirmed by the partner. Day care is common for a chin implant {pending}",
    metro: "The Delhi Metro network is wide and reaches Noida and Gurgaon (to be verified). Two days after the operation, a car is easier than a crowded coach for a swollen chin.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Book the review outside the evening rush" },
      { from: "East Delhi and Noida", time: "40 to 90 min", tip: "Ask whether stitches can be checked close to home" },
      { from: "West Delhi", time: "40 to 80 min", tip: "Ask a family member to drive for the first ride home" },
    ],
    privacyNote: "A small operation can be kept private with a few days of leave. Ask the hospital to keep the procedure name off messages and invoices that reach your office.",
    mapCaption: "Routes into the facility from across the NCR, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Delhi facility, if any, will do chin augmentation, and whether it keeps implant records", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: how orthodontic and dental referral works at the partner facility", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: how long a drive across Delhi to the facility takes at rush hour, dated", source: "", asOf: "" },
  ],
  usefulness: "For people in Delhi and the NCR who want to separate real planning from advertising, find out whether a dental or jaw opinion should come first, and keep a clear record of an implant.",
  localCopy: [
    "In Delhi, the chin is often sold as a quick fix, so a plan that talks about bite and imaging earns trust.",
    "A student in Delhi can fit a few days off around exams, and should keep the review visits on the same calendar.",
    "Delhi residents who move between NCR cities should carry their implant record with them.",
  ],
  localNotes: [
    { heading: "Claims you cannot check", text: "Delhi search results and social media carry many promises about chin change. Ask any clinic for the method, the material, the surgeon's registration and what happens if you want it removed. Plans that avoid these answers are a reason to look elsewhere." },
    { heading: "Dental and orthodontic opinions", text: "Delhi has many dentists and orthodontists, so a second opinion on your bite is within reach. Ask your surgeon whether your bite should be checked first, and bring any dental X-rays to the first visit." },
    { heading: "Exam and placement calendars", text: "Many Delhi patients are students or early in a job. Plan the operation after exams or after a probation period, and keep a week free for the swelling to ease. {pending}" },
    { heading: "Moving within the NCR", text: "People change address across Delhi, Noida, Gurgaon and Faridabad. Keep the implant record, the surgeon's letter and the review schedule in one folder, so a new doctor can follow them." },
  ],
  sections: [
    {
      heading: "Telling a plan from an advertisement",
      paragraphs: [
        "Delhi has more clinics that advertise facial procedures than most cities have surgeons. That helps you compare, and it also means more noise. A useful plan names the method, says what material an implant is made of, shows the cut, lists what follow-up is in the price and tells you what happens if you want a change.",
        "We do not rank clinics and nothing here recommends one. Treat any plan that talks only about before-and-after pictures, a package price or a limited-time slot as a sign to ask more questions.",
      ],
    },
    {
      heading: "Your bite before your chin",
      paragraphs: [
        "A small chin is sometimes one sign of a lower jaw that sits back. Delhi has many orthodontists and dental surgeons, and an examination of your bite costs little compared with an operation you may not need. Ask your surgeon whether a dental opinion should come first, and ask your dentist whether a chin operation fits their plan.",
        "If you have braces now or are about to start, tell the surgeon. Some people finish dental work first. Others plan the two together. Ask both professionals the same question and write down the answers.",
      ],
    },
    {
      heading: "A week that fits an exam or a job",
      paragraphs: [
        "Chin augmentation asks for a few days at home and about a week before most people are comfortable at a desk. The chin stays swollen for weeks and the lower lip may feel numb. For a Delhi student, the end of a semester is often a good choice. For someone in a new job, a long weekend plus a few days of leave can work. {pending}",
        "Avoid a date near a wedding, an interview or a photograph that matters to you. Swelling that has gone down in a month may still look different at three.",
      ],
    },
    {
      heading: "Keeping a record of a device",
      paragraphs: [
        "An implant stays in the chin for years. In Delhi it is common to change jobs, houses and hospitals. A written record of the implant material, shape, size and date helps any future doctor, and so does a letter from the surgeon about what was done.",
        "Ask the hospital whether it keeps your file for years, and whether you can get a copy. If the clinic closes or the surgeon moves, you will want that paper.",
      ],
    },
    {
      heading: "Getting to follow-up visits across the NCR",
      paragraphs: [
        "A review for an implant is short, and a long drive makes it feel long. Ask for the first visit within a week, then a few more over the next months. Choose slots outside the rush, and ask whether a simple photo update can replace one visit when there is no concern.",
        "If you live in Noida, Ghaziabad or Faridabad, ask whether a nearby doctor can check the stitches, using a written plan from the surgeon. {tbc}",
      ],
    },
  ],
};

const caGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Chin Augmentation in Gurgaon: Cost, Recovery, Risks",
  h1: "Chin augmentation in Gurgaon",
  metaDescription: "Chin augmentation in Gurgaon: sample cost lines, implant, bone or fat, keeping an implant record when you change jobs or city, and travel from Delhi and Faridabad.",
  intro: "The sample total for chin augmentation in Gurgaon depends on the method, the facility and any dental opinion you need first. We have not yet confirmed a partner facility in Gurgaon, so there is no price here. Many people here change employer or city every few years, so the plan should include what follow-up looks like if you move.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "We have not yet confirmed a partner facility in Gurgaon. Hospital campuses sit along the main roads, and some run day-care surgery wings. Check which one has a plastic surgery team for facial work.",
    partners: [{ type: "Hospital campus or day-care surgical unit in Gurgaon (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Records you can take with you", why: "People in Gurgaon often move for work", ask: "Will I get a copy of my operation notes and the implant record?" },
      { check: "Visit hours", why: "Working people need review slots outside office hours", ask: "Can reviews be at the start or end of the day?" },
      { check: "Escalation plan", why: "A swelling or infection needs a quick decision", ask: "Who do I phone after hours, and where would I be seen?" },
    ],
  },
  travel: {
    intro: "Gurgaon patients often travel in from Delhi, Faridabad and Noida, and the highway decides the schedule. The questions are how to get home with a numb lip and a strap, and how to fit short reviews into a working week.",
    airport: "Delhi's airport is the nearest, about 20 to 45 minutes away by road (to be verified)",
    station: "Gurugram station on the Delhi to Rewari line (to be verified)",
    stayDays: "To be confirmed by the partner. Day care is common for a chin implant {pending}",
    metro: "The Delhi Metro Yellow Line ends in Gurgaon, and Rapid Metro covers some roads (to be verified). For a first ride home a private car is easier.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Avoid the morning and evening rush on the highway" },
      { from: "Faridabad", time: "60 to 100 min", tip: "Pick a mid-morning review slot" },
      { from: "Noida", time: "70 to 130 min", tip: "Ask whether the stitch check can be done nearer home" },
    ],
    privacyNote: "A short absence is easy to explain in a busy office. Ask about a quiet exit and a discharge letter with a plain description.",
    mapCaption: "Routes into Gurgaon from the Delhi side, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Gurgaon facility, if any, will do chin augmentation, and whether it keeps implant records", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: how long the drive to the main Gurgaon hospital areas takes at rush hour, with a date", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: whether Rapid Metro or the Yellow Line has a stop near the partner facility", source: "", asOf: "" },
  ],
  usefulness: "For working people in Gurgaon who want a short, planned absence, a clear implant record that survives a change of job or city, and a plan for reviews that fits the working week.",
  localCopy: [
    "A Gurgaon plan starts with the work calendar and ends with a folder of implant records that can travel.",
    "The chin shows on camera, so ask when swelling will be mild enough for a video call.",
    "A relocation to another city is a reason to ask about follow-up before the operation.",
  ],
  localNotes: [
    { heading: "Relocation and the implant record", text: "Many Gurgaon professionals move to Bengaluru, Mumbai or abroad within a few years. Ask for the implant material, size, shape and date in writing, plus a surgeon's letter, and keep scanned copies." },
    { heading: "Video calls and swelling", text: "The chin is the part of the face a camera shows from the front and a little below. Ask when you can speak for an hour without discomfort and when swelling will be mild on camera. {pending}" },
    { heading: "Corporate health cover", text: "A company health policy usually excludes cosmetic surgery. Do not assume a claim will be paid. Ask the insurer in writing and keep the answer. {tbc}" },
    { heading: "Reviews around meetings", text: "A review at the end of the day on a weekday suits many people. Ask for a slot, and ask whether the surgeon is reachable on a weekend if swelling worries you." },
  ],
  sections: [
    {
      heading: "Moving cities with a device in your chin",
      paragraphs: [
        "In Gurgaon, a posting in another city is a common event. An implant that you got here will stay with you through the move, and a new doctor will need to know what it is. Ask for a record with the material, shape, size, date and the surgeon's contact details.",
        "Ask what the surgeon wants to see and when, and whether a review can happen by video with photos when you live elsewhere. Some changes need an examination in person, so also ask who to see in the city you move to.",
      ],
    },
    {
      heading: "The camera and the first fortnight",
      paragraphs: [
        "A chin changes how you look on a call. In the first days the lower face is swollen and the lip may feel slow, so speech can sound slightly different. Ask when you can speak for an hour, and plan leave for the days you cannot. A few days at home and a week before in-person meetings is a common plan. {pending}",
        "If your work includes presentations, put the operation after them. Your swelling will not follow your calendar.",
      ],
    },
    {
      heading: "Your bite and the corporate dentist",
      paragraphs: [
        "A small chin and a bite problem often go together. Many Gurgaon workplaces have a dental benefit or a dentist nearby, and a bite check is quick. Ask your surgeon whether a dental opinion should come first, and bring any earlier dental X-rays.",
        "If you wear braces or clear aligners, tell the surgeon. Some aligner plans move teeth that sit near the chin work, and the order matters.",
      ],
    },
    {
      heading: "Reviews that fit a working week",
      paragraphs: [
        "The first review usually comes within a week, and a few more follow over months. Ask for early morning or end-of-day slots. A short visit with a long highway trip is draining, and a plan that uses the same day for a dentist and a surgeon saves time.",
        "Ask whether the surgeon is reachable on a weekend or a holiday. Some facilities have a duty doctor and some do not. Find out before the operation date.",
      ],
    },
    {
      heading: "Privacy among colleagues",
      paragraphs: [
        "Offices in Gurgaon are close, and colleagues often share the same hospital areas. A few days away is easy to explain, and you do not have to say why. Ask the hospital about a quiet discharge and a letter that names the operation only as far as your employer needs.",
        "How much you share is your choice. The surgeon still needs your full health history.",
      ],
    },
    {
      heading: "The gym, the jaw and the first month",
      paragraphs: [
        "Gurgaon gyms are full of people who grind their teeth under load, and a clenched jaw puts strain on a healing chin. Ask the surgeon when you can lift again and whether a mouthguard helps at night.",
        "Protein shakes and chewing-heavy meal plans also need a rethink. Soft food is the rule for the first days, and a straw is awkward with a healing cut inside the lip.",
      ],
    },
  ],
};

const caLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Chin Augmentation in Lucknow: Cost, Recovery, Risks",
  h1: "Chin augmentation in Lucknow",
  metaDescription: "Chin augmentation in Lucknow: sample cost lines, implant, bone or fat, family involvement in the decision, exam calendars and travel from nearby districts.",
  intro: "The sample total for chin augmentation in Lucknow depends on the method, the facility and whether a dental opinion comes first. We have not yet confirmed a partner facility in Lucknow, so there is no price here. Many young adults here decide with their family, so the plan should work for both the patient and the people who are paying and travelling with them.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "We have not yet confirmed a partner facility in Lucknow. A chin implant is a small operation that still needs a clean theatre. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital or day-care unit with theatre in Lucknow (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "A written method and material", why: "Quotes use the word implant for many different things", ask: "Which material, shape and size is this, and do I get that in writing?" },
      { check: "Family counselling", why: "Parents and partners often come to the consultation", ask: "Can the surgeon explain the limits of the operation to my family as well as to me?" },
      { check: "Review plan for out-of-town patients", why: "Stitch and strap checks come soon after discharge", ask: "Can the reviews be fixed on a single day, and who answers calls after hours?" },
    ],
  },
  travel: {
    intro: "Families bring patients to Lucknow from Barabanki, Sitapur, Hardoi, Raebareli and Unnao, and a few from Kanpur. A day-care visit still raises two questions: who comes along, and where to sleep before the first review.",
    airport: "Lucknow's airport is Chaudhary Charan Singh International at Amausi (to be verified)",
    station: "Charbagh is the main station, with Lucknow Junction also in use (to be verified)",
    stayDays: "To be confirmed by the partner. Day care is common for a chin implant {pending}",
    metro: "The Lucknow Metro runs north to south (to be verified). A family car is easier for a person with a strap and a swollen chin.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "A day trip for the first review works for most" },
      { from: "Sitapur", time: "90 to 150 min", tip: "Plan an overnight stay near the facility for the first review" },
      { from: "Raebareli", time: "90 to 150 min", tip: "Ask for a written plan a local doctor can follow" },
    ],
    privacyNote: "A few nights with relatives in the city mean no explaining a strap at home. Ask the hospital to word its calls and messages with care.",
    mapCaption: "Routes into Lucknow from the surrounding districts, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Lucknow facility, if any, will do chin augmentation, and whether it keeps implant records", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: serviced stays close to the facility, their rates and walking distance", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Lucknow dental and orthodontic referral routes for the partner facility", source: "", asOf: "" },
  ],
  usefulness: "For patients in Lucknow and nearby districts who decide with family, want to plan around exams and weddings, and need to know where to stay and who can check a chin implant if a problem appears.",
  localCopy: [
    "A Lucknow plan begins with who in the family will come to the consultation, and what each person expects.",
    "A chin that looks small to one relative can look fine to another, so the surgeon's examination is the common ground.",
    "Board exams and wedding dates are the two fixed points around which a Lucknow family plans an operation.",
  ],
  localNotes: [
    { heading: "Family in the consultation room", text: "Parents, spouses and siblings often come along. A surgeon can explain the limits of the operation to everyone at once. The decision still belongs to the person having it, and the surgeon decides whether the operation suits them." },
    { heading: "Exams and weddings", text: "Lucknow families plan around board exams, university terms and weddings. A chin takes about a week to be comfortable and months to settle. Keep several months clear before a wedding. {pending}" },
    { heading: "Barabanki, Sitapur and Hardoi", text: "These towns send patients to Lucknow. Ask for the first review within the week and plan a night near the facility if the road is long. Ask what the stay costs. {tbc}" },
    { heading: "The district dentist", text: "A dentist in your town may know your teeth well. Share the surgeon's plan with them, and ask whether your bite should be checked in Lucknow before the operation." },
  ],
  sections: [
    {
      heading: "A decision made by a household",
      paragraphs: [
        "In many Lucknow families an operation on the face is a household decision. A parent may pay, a sibling may travel, and an elder may have views on how the face should look. A good consultation makes room for them, and the surgeon explains what the operation can do and what it cannot do.",
        "You are the person with the chin. Write down your own reasons before the visit, and check that the plan matches those reasons, whatever a relative thinks.",
      ],
    },
    {
      heading: "Board exams, college and weddings",
      paragraphs: [
        "Many patients who ask about a chin implant are students or young professionals. Plan the operation after exams, and keep the review visits clear of tests. A week at home is usually enough for swelling to be less obvious, though the chin may look full for longer. {pending}",
        "If a wedding is near, tell the surgeon at the first visit. Swelling and numbness can last for weeks, and a surgeon may advise waiting.",
      ],
    },
    {
      heading: "Where to stay after the operation",
      paragraphs: [
        "A person from Sitapur or Hardoi may face a long road home with a strap and a numb lip. Many arrange a night with a relative in Lucknow or a stay at a guest house near the hospital. Ask what a stay costs and whether a family member can sleep in your room on the first night.",
        "Write down the days of the first review and stitch check before the operation date is fixed.",
      ],
    },
    {
      heading: "Food and mouth care at home",
      paragraphs: [
        "After a chin operation, soft food is easier. Dal, khichdi, curd rice and soups suit the first days, and fried, spicy and hard food are better left until the surgeon agrees. Ask about mouth rinses and tooth brushing, particularly after a cut inside the lip.",
        "Chewing paan or tobacco irritates the mouth and slows healing. Tell the surgeon honestly about any habit.",
      ],
    },
    {
      heading: "Checking the bite in your own town",
      paragraphs: [
        "A dentist in a district town can often look at your bite and your teeth before you travel. Share any X-rays with the surgeon. A bite problem may change the plan, and it is better to learn that before booking.",
        "If you wear braces, tell both the dentist and the surgeon. The order of treatment matters, and each of them should know about the other.",
      ],
    },
    {
      heading: "Photographs, profiles and fair expectations",
      paragraphs: [
        "A profile photograph taken at a flattering angle can mislead a family about what a chin implant will change. Ask the surgeon to show a simulation on your own face, from the side, and discuss it with the relatives who will give opinions.",
        "The final profile is judged months later, after swelling goes. A family that expects to see it at the first review will be disappointed, and it helps to say so at the start.",
      ],
    },
  ],
};

const caKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Chin Augmentation in Kanpur: Cost, Recovery, Risks",
  h1: "Chin augmentation in Kanpur",
  metaDescription: "Chin augmentation in Kanpur: sample cost lines, implant, bone or fat, privacy in a close neighbourhood, mouth care and travel from Unnao and nearby towns.",
  intro: "The sample total for chin augmentation in Kanpur depends on the method, the facility and any dental opinion you need first. We have not yet confirmed a partner facility in Kanpur, so there is no price here. People here often weigh a local surgeon against a bigger city, and ask how an implant would be followed up if they travel.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "We have not yet confirmed a partner facility in Kanpur. A chin implant needs a clean theatre and a plan for infection. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital or day-care unit with theatre in Kanpur (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Experience with facial implants", why: "A chin implant is a small field inside plastic surgery", ask: "How often does your team place chin implants, and who handles a problem?" },
      { check: "A plan for infection", why: "The mouth and the chin carry bacteria, and an infected implant can be hard to treat", ask: "What antibiotic plan do you use, and what do you do if the chin gets red?" },
      { check: "Implant record", why: "A device needs a record for future doctors", ask: "Will I get a written note of the material, shape, size and date?" },
    ],
  },
  travel: {
    intro: "Patients at a Kanpur facility are largely from the city or from towns an hour or two away. A strap on the chin is awkward in heat and dust, and some people ask whether Lucknow or Delhi would give them a wider choice of surgeons.",
    airport: "Chakeri airport serves Kanpur on a limited schedule (to be verified). Lucknow airport is the usual choice",
    station: "Kanpur Central railway station",
    stayDays: "To be confirmed by the partner. Day care is common for a chin implant {pending}",
    metro: "Kanpur's metro serves only part of the city so far (to be verified). A cab or family car is easier for the first ride home.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Plan the first review in the morning to avoid the bridge queues" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "Ask whether stitches can be checked nearer home" },
      { from: "Lucknow", time: "90 to 150 min", tip: "A Lucknow surgeon is a real option, so compare plans" },
    ],
    privacyNote: "A strap on the chin starts conversation in a close neighbourhood. Ask the hospital to keep its calls and messages vague about the procedure.",
    mapCaption: "Routes into Kanpur from Unnao and Kanpur Dehat, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Kanpur facility, if any, will do chin augmentation, and whether it keeps implant records", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Kanpur summer temperatures and humidity by month (India Meteorological Department records)", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: how long the Kanpur to Lucknow road takes today, with the date checked", source: "", asOf: "" },
  ],
  usefulness: "For people in Kanpur and nearby towns who want to know how an implant is followed up when the surgeon is in another city, how to manage privacy in a close neighbourhood, and how food, heat and dust affect the first week.",
  localCopy: [
    "In Kanpur the first plan is who sees the strap, because a small city notices small changes.",
    "A surgeon in Lucknow or Delhi means an extra road trip for each review, and that belongs in the plan.",
    "The roadside food of Kanpur is not for the first fortnight of a healing mouth.",
  ],
  localNotes: [
    { heading: "A close neighbourhood", text: "In a mohalla a strap on the chin and a swollen face lead to questions. Decide in advance what you will say. A few days at a relative's home on the other side of the city may suit some people." },
    { heading: "Heat, dust and the strap", text: "Kanpur summers are hot and the roads are dusty. A strap traps sweat. Ask how long to wear it, how to keep the skin clean and what to do if the cut under the chin looks wet or red. {pending}" },
    { heading: "Surgeon in another city", text: "Some people choose a surgeon in Lucknow or Delhi. Ask how follow-up will work from Kanpur: which visits need you in person, who you can see locally and how photos can help." },
    { heading: "Local dental opinion", text: "A dentist in Kanpur can check your bite and teeth before the operation. Share the findings and any X-rays with your surgeon." },
  ],
  sections: [
    {
      heading: "Local surgeon or a bigger city",
      paragraphs: [
        "In Kanpur you can choose a local surgeon or travel to Lucknow or Delhi. A local surgeon is close for reviews. A larger city may give more choice. Count the full cost of each, including travel, a night's stay, an attendant and the reviews you will need.",
        "Whichever you pick, get a written plan, the implant record and a named person to call after discharge.",
      ],
    },
    {
      heading: "Follow-up when the device stays for years",
      paragraphs: [
        "A chin implant needs a few reviews in the first months and a check when something changes. If your surgeon is in another city, ask which visits need you in person and which can be done with photos. Ask for the implant details in writing, and give a copy to a trusted family member.",
        "Tell any dentist or doctor in Kanpur about the implant before treatment near the jaw.",
      ],
    },
    {
      heading: "Heat and a strap on the chin",
      paragraphs: [
        "Kanpur is hot from April to June, and the roads carry dust through the year. A strap or tape on the chin collects sweat. The surgeon will say how long to wear it, how to dry the skin and when to remove it for washing.",
        "A cut under the chin should stay clean and dry. Ask what to do if the monsoon makes it damp, and whom to call if it looks red.",
      ],
    },
    {
      heading: "Eating after a chin operation",
      paragraphs: [
        "Soft food helps for the first days. Dal, khichdi, curd rice and soups are easy on the mouth. Roadside chaat, fried snacks and spicy food are better left until the surgeon agrees, especially after a cut inside the lip.",
        "Brush gently and rinse as advised. Tell your surgeon if you chew paan or tobacco, because both slow healing.",
      ],
    },
    {
      heading: "Privacy in a city where people talk",
      paragraphs: [
        "Kanpur families live close together, and news travels. You do not have to explain a chin operation to neighbours. A few days at a relative's home or a quiet return to your own room is a choice you can make.",
        "Ask the hospital to keep the procedure name out of messages. The surgeon needs your full history, and nobody else does.",
      ],
    },
    {
      heading: "Mouth care, tobacco and healing",
      paragraphs: [
        "A cut inside the lip heals better with a clean mouth. Kanpur has a strong habit of paan, gutka and tobacco chewing, and all of these irritate the wound and raise the chance of infection. Tell the surgeon honestly, and plan to stop well before the date.",
        "Rinse as advised after every meal. A dentist near home can check your teeth before the operation, which costs little and spares you an infection that begins in a bad tooth.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ cost lines and cost page
const caCosts: CostLine[] = [
  line(T, 1, "Consultation and examination", "The surgeon and the facility"),
  line(T, 2, "Side X-ray or jaw scan, if advised", "Type of imaging and where it is done"),
  line(T, 3, "Chin implant, usual total", "Material, shape, cut and anaesthesia"),
  line(T, 4, "Sliding genioplasty, usual total", "Operating time, plates and stay"),
  line(T, 5, "Fat grafting to the chin, usual total", "Fat collection and number of sessions"),
  line(T, 6, "Add-on: another facial procedure in the same sitting", "Which procedure and how long it adds"),
  line(T, 7, "Dressings, strap and follow-up visits", "Ask in writing before you book"),
  line(T, 8, "Removal or exchange of an implant", "Ask whether the first quote covers it"),
];

export const chinCostPage: NationalCostPage = {
  seoTitle: "Chin Augmentation Cost in India: What Sets the Bill",
  metaDescription: "How chin augmentation cost is built: implant, bone slide or fat, imaging, anaesthesia, follow-up and a later change or removal. Sample ranges are labelled once real quotes exist.",
  h1: "Chin augmentation cost in India",
  answer: "The total depends on the method (implant, bone slide or fat), the imaging, the facility and the follow-up for an implant. No price is shown yet, and a dated range replaces this note only when real quotes exist.",
  unit: "total",
  rangeHeading: "Sample totals by method",
  rangeCaption: "Read each line as its own case. They do not sum to one price.",
  planner: {
    heading: "Build the quote you are given line by line",
    formula: "Total = surgeon + anaesthesia + theatre + implant or graft + imaging + dressings + follow-up",
    steps: [
      "Ask which method the quote covers, and which material if an implant.",
      "Ask whether a side X-ray or jaw scan is in the price.",
      "Ask whether it is day care or an overnight stay, and what an extra night costs.",
      "Ask how many follow-up visits are in the price and for how long.",
      "Ask what removal or exchange of the implant would cost.",
    ],
  },
  extraSections: [
    {
      id: "read-the-quote",
      heading: "Reading two chin augmentation quotes side by side",
      tocLabel: "Reading two quotes",
      lead: "Two quotes can both say chin augmentation and describe different operations. The table lists the lines that most often differ.",
      table: {
        caption: "What to look for in each line of a quote.",
        head: ["Line", "What may differ between quotes", "What to ask"],
        rows: [
          ["Method", "Implant in one quote, bone slide in another, fat in a third", "Which method does this price cover?"],
          ["Material", "Named in one quote and left blank in another", "What is the implant made of, and how is it recorded?"],
          ["Imaging", "A side X-ray in one price, none in another", "Is imaging part of the planning and the price?"],
          ["Anaesthesia", "Local with sedation in one, general in another", "Which anaesthesia, and what does it add?"],
          ["Follow-up", "Several visits in one quote, one in another", "How many visits, over how long, and what is an extra visit?"],
          ["Removal", "Covered in one quote, charged in full in another", "What do I pay to remove or exchange the implant?"],
        ],
      },
    },
  ],
  factors: [
    { factor: "Method", why: "A bone slide is a larger operation than an implant or fat grafting, and the time in theatre changes the fee." },
    { factor: "Material and shape", why: "An implant, its shape and its size change the cost of the device itself, and some quotes list it separately." },
    { factor: "Imaging", why: "A side X-ray or a scan adds a fee, and some surgeons plan without one." },
    { factor: "Anaesthesia", why: "Local with sedation and general anaesthesia are priced differently, and a longer operation costs more." },
    { factor: "Day care or stay", why: "Most implants go home the same day, while a bone slide may need a night." },
    { factor: "Surgeon and team", why: "Training, experience and the team that assists affect the fee, and we do not rank surgeons." },
    { factor: "Follow-up", why: "A quote may or may not include reviews, an implant record and later removal." },
    { factor: "City and facility", why: "Rents, wages and the kind of facility differ between cities, and so do fees." },
  ],
  notIncluded: [
    "A dental or orthodontic opinion",
    "Fat collection from another area, if fat grafting is chosen",
    "Extra nights in hospital",
    "Blood tests and the anaesthesia fitness check",
    "Medicines and mouth care products after discharge",
    "Review visits beyond the first few",
    "A second operation to change or remove the implant",
    "GST, if shown separately",
  ],
  compareQuotes: [
    "Ask each facility to state the method and, for an implant, the material and shape.",
    "Compare totals only for the same method and the same anaesthesia.",
    "Find out which surgeon will operate and look up their registration.",
    "Ask what a later change or removal would cost.",
    "Do not pay for a package before you have been examined.",
  ],
  insurance: "Cover for cosmetic chin work is uncommon. Jaw surgery for a bite or breathing problem may be treated differently, so read the policy wording and ask your insurer in writing.",
  payment: "Instalment terms belong to each hospital and lender, and this page lists none. GST wording is still to be confirmed. {tbc}",
  method: "There is no price here yet. When one is added, each line will say where it came from, how many data points support it and when they were collected, with three dated points from different sources as the minimum. We copy no figures from other websites, and a range from one city is never used for another.",
  faqs: [
    { q: "What is included in a chin augmentation price?", a: "Usually the surgeon, anaesthesia, theatre and a basic set of dressings. Imaging, the implant itself, medicines and extra visits can be separate. Ask for a written list." },
    { q: "Does fat grafting cost less than an implant?", a: "Not always. Fat collection and repeat sessions add up. Compare the full plan over a year, with every session counted." },
    { q: "Does insurance cover chin augmentation?", a: "Usually not for cosmetic reasons. Jaw surgery for a medical problem may be treated differently. Check the policy wording and ask in writing." },
    { q: "Why do two clinics quote different totals?", a: "The method, the material, the anaesthesia and the follow-up may differ. Ask for line items and compare like with like." },
    { q: "Is removal of an implant included?", a: "Only if the quote says so. Ask before you book." },
    { q: "Can I pay in instalments?", a: "Some hospitals and lenders allow it. Terms vary and are not shown here." },
  ],
  sources: [NMC_SOURCE],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 3 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "chinaug-what", 1, "What is the difference between a chin implant and genioplasty?", "An implant is a solid piece placed on the bone. Genioplasty cuts the chin bone and moves it, then fixes it with small plates and screws. The first is a shorter operation and can be reversed by removal. The second can change height as well as projection. A surgeon decides which fits your chin."),
  faqRow(T, null, "chinaug-fat", 2, "Can fat grafting be used for the chin?", "Yes, for small changes. Some of the fat is absorbed, so a second session is sometimes needed. Ask how many sessions your surgeon expects."),
  faqRow(T, null, "chinaug-bite", 3, "Does a small chin mean I have a bite problem?", "Not always. Some small chins sit on a normal jaw. Others go with a lower jaw that sits back, and a dentist or orthodontist may help. A surgeon will check your bite and may send you for a dental opinion."),
  faqRow(T, null, "chinaug-scar", 4, "Where is the cut and will it show?", "Under the chin in the skin fold, or inside the lower lip. A cut under the chin leaves a small scar that fades with time. A cut inside the mouth leaves the skin unmarked."),
  faqRow(T, null, "chinaug-remove", 5, "Can an implant be taken out later?", "Yes. It is a second operation under anaesthesia, and the bone may look slightly different afterwards. Ask what removal costs and whether the first quote covers it."),
  faqRow(T, null, "chinaug-follow", 6, "What follow-up does an implant need?", "A few visits in the first months and a check when something changes. Keep a written record of the material, shape, size and date. {pending}"),
  faqRow(T, null, "chinaug-numb", 7, "How long does a numb lip last?", "It often eases over weeks to a few months, and the surgeon sets your plan. Tell your surgeon if numbness spreads or does not improve. {pending}"),
  faqRow(T, null, "chinaug-hi-kharcha", 8, "Chin augmentation ka kharcha kis par depend karta hai?", "Method par (implant, bone slide ya fat), imaging par, anaesthesia par aur follow-up par. Quote mein har line likhwa lein. Dekhein [cost page](/cost/chin-augmentation)."),
  faqRow(T, null, "chinaug-hi-rest", 9, "Chin implant ke baad kitne din aaram karna padta hai?", "Aam taur par 4 se 7 din ghar par, phir desk work. Sujan kai hafte rehti hai. Surgeon aapka plan tay karta hai. {pending}"),
  faqRow(T, null, "chinaug-hi-daant", 10, "Kya chin ka operation karne se pehle daant dikhane chahiye?", "Haan, aksar surgeon dentist ya orthodontist ki raay lene ko kehte hain, kyunki chhoti thodi kabhi kabhi bite ya jabde ki samasya ka ek hissa hoti hai. Braces lage hon to surgeon ko pehle batayein."),

  // ---- Delhi
  faqRow(T, "delhi", "chinaug-del-claims", 20, "How do I judge claims from Delhi clinics?", "Ask for the method, the material, the surgeon's registration and what happens if you want a change. A plan that avoids these answers is a reason to ask elsewhere."),
  faqRow(T, "delhi", "chinaug-del-dentist", 21, "Should I see an orthodontist first?", "Often a surgeon will ask. A bite check is quick and may change the plan. Bring dental X-rays to the first visit."),
  faqRow(T, "delhi", "chinaug-del-record", 22, "I may move within the NCR. What should I keep?", "The implant record with material, shape, size and date, the surgeon's letter and the review schedule. Keep scanned copies."),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "chinaug-ggn-move", 20, "I may relocate for work. What happens to follow-up?", "Ask which reviews need you in person and which can be done by photo. Carry the implant record and a surgeon's letter, and ask who to see in your new city."),
  faqRow(T, "gurgaon", "chinaug-ggn-calls", 21, "When can I join video calls?", "Many surgeons advise a few days off, and the lip can feel slow when speaking. Ask when you can speak for an hour comfortably. {pending}"),
  faqRow(T, "gurgaon", "chinaug-ggn-cover", 22, "Will my company health cover pay?", "Usually not for cosmetic reasons. Ask your insurer in writing and keep the reply."),

  // ---- Lucknow
  faqRow(T, "lucknow", "chinaug-lko-family", 20, "Can my family come to the consultation?", "Yes, many do. The surgeon can explain the limits to everyone. The decision still belongs to you, and the surgeon decides whether the operation suits you."),
  faqRow(T, "lucknow", "chinaug-lko-exam", 21, "Can I have it around board exams or college terms?", "Plan it after exams, with a week or more at home. Keep review visits clear of tests."),
  faqRow(T, "lucknow", "chinaug-lko-district", 22, "I live in Sitapur or Hardoi. Do I need to stay in Lucknow?", "Many people stay a night near the facility. If you go home, ask for a written plan and a local doctor who can check the chin."),

  // ---- Kanpur
  faqRow(T, "kanpur", "chinaug-knp-city", 20, "Should I choose a Kanpur surgeon or travel to a bigger city?", "Count the whole cost of each: travel, a night's stay, an attendant and every review. Whichever you pick, get a written plan and the implant record."),
  faqRow(T, "kanpur", "chinaug-knp-food", 21, "What can I eat in the first week?", "Soft food such as dal, khichdi, curd rice and soups. Avoid fried, spicy and hard food until the surgeon agrees."),
  faqRow(T, "kanpur", "chinaug-knp-privacy", 22, "How do I manage questions from neighbours?", "Decide in advance what you will say. Some people stay a few days with a relative. You do not have to explain the operation."),
];

export const chinAugmentation: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Chin Augmentation: Implant, Bone or Fat, Recovery",
      description: "How chin augmentation works: implant vs sliding genioplasty vs fat, chin, jaw and bite, implant follow-up, a week-by-week recovery calendar and risks. Results vary.",
      cityTitle: "Chin Augmentation in {city}: Cost, Recovery, Risks",
    },
    content: chinContent,
    display: chinDisplay,
    deskWork: "About 1 week, to be confirmed by the reviewer",
    costPage: chinCostPage,
    costFactors: chinCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: caCosts,
  faqs,
  cityPages: [caDelhi, caGurgaon, caLucknow, caKanpur],
};
