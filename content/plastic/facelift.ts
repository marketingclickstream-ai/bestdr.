import type { CityTreatmentPage, CostLine, FaqRow, NationalCostPage, TreatmentContent, TreatmentDisplay } from "../types";
import { NMC_SOURCE, cityBase, faqRow, line, surgicalIncludes, type PlasticTopic } from "./shared";

// Facelift (rhytidectomy): hub, four city pages (Delhi, Gurgaon, Lucknow, Kanpur), cost lines, FAQs and the national cost page.
// Rules applied: no outcome promise, no counts, no named facility or doctor, no figure for price.
// TODO-VERIFY: every day and week range, the stay, the hair and swelling timings and the waiting periods are general
// descriptions for the plastic surgeon reviewer to confirm or replace. Marked {pending} where they are shown.

const T = "facelift";

export const faceliftDisplay: TreatmentDisplay = {
  noPlates: true,
  operationHeading: "What a facelift changes, and what it leaves alone",
  recoveryHeading: "Recovery calendar for a facelift, week by week",
  recoveryTocLabel: "Recovery",
  timelineCaption: "What most people notice and do, by time since the operation.",
  risksHeading: "Risks and complications",
  riskGuideHref: "/facelift#risks",
  priceLabel: "Facelift, usual total bill",
  priceLinkText: "Other types and add-ons",
  costMode: "options",
  costHeading: "What a facelift costs, by type",
  costCaption: "Each row is a separate case. Rows are not added together. Sample data / To be confirmed.",
  labels: {
    techniquesHeading: "Skin-only, SMAS and deep plane facelift",
    techniquesCaption: "Plain differences between the layers a surgeon can work on. A surgeon decides which fits your face.",
    tocTechniques: "Types of facelift",
  },
  tocLabels: { surgery: "What it changes", choices: "Types and situations" },
};

export const faceliftContent: TreatmentContent = {
  dek: "A facelift (rhytidectomy) lifts and repositions sagging tissue in the lower face and neck and removes extra skin. It does not stop ageing and it does not change the forehead or the eyelids. The [cost](/cost/facelift) depends on the layer worked on, the add-ons and the facility. A plastic surgeon decides who it suits, and most people plan about two to three weeks before they are happy to be seen {pending}.",

  shortAnswers: [
    { q: "What does it change?", a: "Sagging cheeks, jowls and loose neck tissue. The forehead, brow and eyelids need their own operations.", href: "#surgery", linkText: "What it changes" },
    { q: "Where are the cuts?", a: "Usually in front of and behind the ear, often running into the hairline, and sometimes under the chin.", href: "#incisions", linkText: "Incisions and hairline" },
    { q: "Can it be combined?", a: "A neck lift, brow lift or eyelid surgery is sometimes done in the same sitting. A surgeon weighs operating time against each add-on.", href: "#combine", linkText: "Timing with other operations" },
    { q: "How long is recovery?", a: "Bruising and swelling for about two weeks, stitches out in the first fortnight, and a gradual return to normal activity over about six weeks {pending}.", href: "#recovery", linkText: "The weekly calendar" },
  ],

  operation: {
    lead: "A facelift is an operation, usually under general anaesthesia or deep sedation. The surgeon makes cuts near the ear, lifts the skin, works on the layer beneath it, pulls the deeper tissue into a higher position, trims extra skin and closes the wounds. A surgeon decides whether it suits you.",
    body: "The scars sit in and around the ear and often run into the hairline. They stay for life and fade over many months, and how far they fade varies. A facelift moves tissue upward and back. It does not change skin texture, brown patches or fine lines, and the face keeps ageing afterwards. Read how it relates to a [neck lift](/cost/neck-lift), a [brow lift](/cost/brow-lift) and [eyelid surgery](/blepharoplasty).",
    caption: "The cheek, jowl and neck tissue a surgeon lifts, and the cut lines in front of and behind the ear.",
    ask: "Which layer will you work on in my face, where will the cuts sit, and what will you leave for a second operation?",
    how: [
      "Consultation: the surgeon examines the face at rest and in movement, checks skin quality and fat, and asks about past facial surgery, fillers and scars.",
      "Fitness check: blood tests, an ECG where needed and an anaesthesia assessment. Blood pressure, smoking, diabetes and blood thinners are reviewed before a date is fixed.",
      "Marking: while you sit upright, the surgeon draws the cut lines and the direction of the lift.",
      "Anaesthesia: general anaesthesia or deep sedation with local anaesthetic. The anaesthetist explains the plan and the risks.",
      "Operation: the skin is raised, the deeper layer is tightened or repositioned, fat may be adjusted, extra skin is trimmed and the wound is closed with fine stitches. Drains are used by some surgeons.",
      "Dressing: a light head wrap or a soft garment is fitted, and you wake in recovery with your head raised.",
      "Stay: some units keep you one night and others discharge the same day. Ask which applies to you {pending}.",
    ],
    whoItSuits: [
      { term: "Sagging in the lower face", text: "Adults whose jowls, cheeks or neck have dropped, and whom creams, fillers and skin treatments no longer help." },
      { term: "Skin that still springs back", text: "People whose skin keeps some elasticity, because the lift holds better where the skin is not very thin or very loose." },
      { term: "Health in order", text: "People who do not smoke, whose blood pressure and diabetes are controlled and who can rest for a couple of weeks with help at home." },
      { term: "Realistic goals", text: "People who want a rested version of their own face and accept that scars, swelling and slow change come with the operation." },
    ],
  },

  techniques: {
    lead: "Surgeons use these names loosely, and some clinics use them as price tiers. Ask exactly which layer is cut, lifted and tightened in the quote you are given.",
    rows: [
      { name: "Skin-only lift", how: "The skin is raised and pulled back, and the layer beneath is left alone", often: "Mild laxity, where an operation limited to the skin is judged enough", ask: "Why is a skin-only lift enough for my face, and how long do you expect it to hold?" },
      { name: "SMAS lift", how: "The surgeon works on the layer under the skin that covers the cheek muscles, by tucking it, folding it or trimming it, then pulls it up and fixes it with stitches", often: "Jowls and cheek sag with some neck laxity, a common plan for many adults", ask: "Which SMAS method do you use, and why for me?" },
      { name: "Deep plane lift", how: "The skin and the deeper layer are lifted together as one unit, with release of the retaining ligaments, so the cheek fat pad moves with them", often: "More advanced sagging, in people whose surgeon prefers moving the cheek and jowl together", ask: "How close will you work to the facial nerve branches, and how often do you do this in your own practice?" },
      { name: "Mini or short-scar lift", how: "Shorter cuts, usually in front of the ear, with limited undermining", often: "Early jowls with little neck loose skin", ask: "Will a shorter scar give less lift for my face, and could I need a second operation sooner?" },
    ],
    note: "No method is better for every face. Surgeons train in different ones, so ask which they use most and why they advise it for you.",
  },

  extraSections: [
    {
      id: "incisions",
      heading: "Incisions, hairline and ears",
      tocLabel: "Incisions and hairline",
      lead: "Where the cut sits matters more to many patients than the type of lift. A surgeon plans it around your hairline, your ear shape and whether you wear your hair short, long or covered.",
      table: {
        caption: "Common cut positions and what to ask. A surgeon decides for you.",
        head: ["Where", "What a surgeon usually considers", "Ask"],
        rows: [
          ["In front of the ear", "Sits in the natural fold, or just inside the ear edge in some plans", "Will this scar show when I tie my hair back or wear a short style?"],
          ["Into the temple hairline", "Can raise the sideburn or move it back if the cut is placed wrongly", "How will you protect my temple hair and my sideburn?"],
          ["Behind the ear", "Runs in the fold behind the ear, then into the scalp or the hair behind it", "Will the scar sit in hair, and for how long will it be numb?"],
          ["Under the chin", "A short cut that helps with the neck muscle bands when a neck lift is included", "Do I need this cut, and where will it sit?"],
          ["In the scalp", "Hair near the cut can thin for a while in some people", "What is your plan if hair thins, and who treats it?"],
          ["Around the earlobe", "The lobe can look pulled downward if the skin is tight", "How do you avoid a pulled lobe?"],
        ],
      },
      note: { label: "Ask this", text: "Can you draw the cut lines on my face, and show me how I can cover them in my usual hairstyle?" },
    },
    {
      id: "combine",
      heading: "Timing with a neck lift, a brow lift and eyelid surgery",
      tocLabel: "Timing with other operations",
      lead: "A facelift works on the lower two thirds of the face. Many people ask whether to fix everything in one sitting. A surgeon decides, and the table shows what usually matters. Timings are general and for the reviewer to confirm. {pending}",
      table: {
        caption: "Add-ons and the usual trade-offs. A surgeon decides for you.",
        head: ["Add-on", "Why people ask for it", "What to ask"],
        rows: [
          ["Neck lift", "The jawline and neck sag together, and a facelift alone leaves bands under the chin", "Is the neck work in this quote, and is it a separate line?"],
          ["Brow lift", "Heavy brows pull the eyes down, and a facelift does not lift them", "Can I add it later, and what will change if I wait?"],
          ["Eyelid surgery", "Loose upper or lower lids that a facelift leaves behind", "Do you do it in the same sitting, or after a few months?"],
          ["Fat grafting", "Hollow cheeks or temples that a lift does not fill", "Where will the fat come from, and how much do you expect to last?"],
          ["Skin treatments", "Texture and brown patches stay after a lift", "When can I start skin care after the operation?"],
        ],
      },
      paragraphs: [
        "Each extra part lengthens the operation under anaesthesia and widens the area that swells. Some surgeons keep the sittings separate for that reason, with a gap of several months. Others combine them for people who are fit and want one recovery. Ask which approach your surgeon uses and why.",
      ],
    },
    {
      id: "home-leave",
      heading: "Leave from work, hair and home life",
      tocLabel: "Leave planner",
      table: {
        caption: "General planning ranges for the reviewer to confirm. Your surgeon sets yours. {pending}",
        head: ["Your day", "Usual planning", "Ask your surgeon"],
        rows: [
          ["Desk job at home", "Often one to two weeks off, with video calls kept off", "Can I work from home in week two, and can I be on camera?"],
          ["Office or client meetings", "Often two to three weeks off, because bruising lasts that long", "When will bruising be mild enough for a meeting?"],
          ["Washing and styling hair", "Dressings and stitches limit it for the first days", "When can I wash my hair, and who may do it?"],
          ["Sleeping", "Head raised on pillows for the first week or so", "How many pillows, and for how long?"],
          ["Sun and heat", "Healing scars need cover from the sun for months", "What sun protection do you advise on the scars?"],
        ],
      },
    },
    {
      id: "questions",
      heading: "Questions to put to your surgeon before you pay",
      tocLabel: "Questions to ask",
      bullets: [
        "Which type of facelift do you advise for me, and why not a smaller or a deeper one?",
        "Where exactly will the cuts sit in my hairline and around my ears?",
        "Will I need a neck lift as well, and is it priced separately?",
        "What do you do about blood pressure during and after the operation?",
        "How many nights do I stay, and what does an extra night cost?",
        "When do the stitches come out, and who removes them?",
        "How often do you do this operation, and what do you do if a nerve branch is slow to recover?",
        "If I need a touch-up, what do I pay?",
      ],
    },
  ],

  recovery: {
    lead: "Most people follow the pattern below, but your surgeon sets your own plan. The days and weeks are general figures that the plastic surgeon reviewer will confirm or replace. {pending}",
    body: "Expect a tight, swollen face with bruising that moves down the neck, numb patches near the ears and a head wrap for the first days. Swelling and tightness peak in the first fortnight and ease over months. Sleep with your head raised and keep to the activity limits you are given.",
    highlights: [
      { pre: "about", big: "2 to 3 weeks", text: "Before many people are comfortable being seen at work" },
      { pre: "about", big: "6 weeks", text: "Before strenuous exercise and lifting are usually allowed" },
      { pre: "months", big: "3 to 6", text: "Swelling settles and the scars begin to mature" },
    ],
    timeline: [
      { when: "Day 0 to 2", notice: "Drowsiness, a head wrap, tightness, numb skin and swelling that grows", doThis: "Rest with your head raised. Take medicines as prescribed. Do not bend, strain or turn sharply." },
      { when: "Day 3 to 7", notice: "Peak swelling, yellow and purple bruising, tight neck, itch near the stitches", doThis: "Short walks indoors. Keep dressings clean. Attend the first review and any drain removal." },
      { when: "Week 2", notice: "Stitches mostly out. Bruising fades. Face still feels tight and uneven", doThis: "Light tasks. No heavy lifting, no hot steam. Work from home only if the surgeon agrees." },
      { when: "Week 3 to 4", notice: "Bruising mostly gone. Swelling and numbness remain", doThis: "Return to desk work if the surgeon agrees. Cover scars from the sun." },
      { when: "Week 6", notice: "Most people feel close to usual, with a firm face and some swelling in the morning", doThis: "Ask about exercise, travel by air and hair colouring. Review visit." },
      { when: "Month 3 to 6", notice: "Swelling mostly down. Scars are pink and firm. Numbness eases", doThis: "Gradual return to all activity. Scar care as advised." },
      { when: "Month 6 to 12", notice: "Scars fade slowly and the face settles into its shape", doThis: "Final review. Discuss any touch-up only after the scars have matured." },
    ],
    grid: {
      cols: ["Wk 1", "Wk 2", "Wk 4", "Wk 6"],
      rows: [
        { label: "Desk work", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Washing hair", cells: [{ state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }, { state: "y", text: "Yes" }] },
        { label: "Meetings in person", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "y", text: "Yes" }] },
        { label: "Driving or riding", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }, { state: "m", text: "Ask" }] },
        { label: "Gym or strenuous work", cells: [{ state: "n", text: "No" }, { state: "n", text: "No" }, { state: "n", text: "No" }, { state: "m", text: "Ask" }] },
      ],
    },
    closing: "Do not plan around a fixed recovery. Bruising, swelling and numbness vary with the type of facelift, the add-ons and your health. Plan weddings, interviews and travel months ahead.",
  },

  risks: {
    lead: "All surgery carries risk. These ten are the ones raised most often, each with a plain description and a question to put to your surgeon, who will explain the complete list.",
    rows: [
      { risk: "Bleeding under the skin (haematoma)", means: "A collection of blood that makes one side swell fast. It is the most common early problem and may need a return to theatre. High blood pressure raises the chance.", ask: "How do you control my blood pressure, and where would I be treated at night?" },
      { risk: "Nerve injury", means: "A branch that moves the face can be bruised or cut. Weakness is usually temporary and rarely lasts.", ask: "How often do you see this, and what do you do if it happens?" },
      { risk: "Numbness and altered feeling", means: "Skin near the ears and cheeks can feel numb or tingle for months.", ask: "How long does it usually last?" },
      { risk: "Skin healing problems", means: "Parts of the skin edge can darken or break down, much more often in smokers.", ask: "What do you advise about nicotine, and how is a slow wound managed?" },
      { risk: "Infection", means: "Redness, heat, pus or fever at the wounds.", ask: "Which signs should I report, and who do I call at night?" },
      { risk: "Hair loss near the cuts", means: "Hair at the temple and behind the ear can thin for a while, and sometimes does not return fully.", ask: "What will you do to protect the hairline?" },
      { risk: "Scarring", means: "Scars near the ear can be wide, raised or dark in some people.", ask: "What scar care do you advise, and what if a scar spreads?" },
      { risk: "Asymmetry", means: "The two sides can differ in swelling, lift or scar position.", ask: "Which differences are normal, and what is the plan if one persists?" },
      { risk: "Visible signs of surgery", means: "A pulled look, a lifted earlobe or an altered hairline can show in some people.", ask: "How do you avoid a pulled look, and what do you do if I have one?" },
      { risk: "Anaesthesia risks", means: "Nausea, breathing and heart events, higher with some illnesses.", ask: "Who gives my anaesthesia, and what did my fitness check show?" },
    ],
    alert: "Phone your surgeon at once for one side of the face swelling fast, a tight painful lump, fever, spreading redness, pus, chest pain, breathlessness or severe pain that medicines do not ease. If your surgeon is unreachable, go to an emergency department at once.",
    wait: [
      "You smoke or use nicotine and have not stopped as advised",
      "Your blood pressure is not controlled",
      "Your diabetes is not controlled",
      "You take blood thinners or supplements and have not told your surgeon",
      "You expect the operation to change your skin texture or stop further ageing",
      "You cannot arrange two or more weeks of rest and help at home",
      "You have an important event within a few weeks",
      "You have an active skin infection on the face or scalp",
    ],
    tell: [
      "Past facial surgery, fillers, threads and any skin laser treatment",
      "All medicines, supplements and blood thinners",
      "Blood pressure, diabetes, thyroid, heart and bleeding conditions",
      "Smoking, nicotine, tobacco chewing and alcohol",
      "Scarring tendencies, including keloids",
      "Hair loss or a scalp condition",
    ],
  },

  patientQuestions: [
    { q: "Which type suits me?", href: "#surgery", linkText: "Read: the types" },
    { q: "Where will the scars sit?", href: "#incisions", linkText: "Read: incisions and hairline" },
    { q: "Should I add a neck lift?", href: "#combine", linkText: "Read: timing with other operations" },
    { q: "How many weeks off work?", href: "#home-leave", linkText: "Read: the leave planner" },
    { q: "What are the risks?", href: "#risks", linkText: "Read: the risks table" },
    { q: "What will it cost?", href: "#cost", linkText: "Read: the cost lines" },
  ],

  quoteProcess: [
    { title: "A coordinator answers your first call", text: "Phone or WhatsApp, with your town and your questions. Nobody should press you to book at this stage." },
    { title: "A surgeon examines your face", text: "Seated and in movement, in person. Photos help a little, and the type of lift is settled at the examination." },
    { title: "You receive the plan in writing", text: "It lists the type, the cut positions, any added operations, the surgeon, the facility, the nights and the price." },
    { title: "You decide in your own time", text: "Compare two plans for the same type and the same stay. Pay nothing before the examination." },
    { title: "Care continues after the operation", text: "A phone call after discharge, visits for dressings and stitches, and reviews over the months that follow." },
  ],

  quoteChecks: [
    "name the type of facelift and the layer worked on?",
    "say whether a neck lift, brow lift or eyelid surgery is included?",
    "state the nights in hospital and the room type?",
    "list anaesthesia, theatre and surgeon fees separately?",
    "say who removes stitches and drains, and whether visits are included?",
    "explain what is covered if a return to theatre or a touch-up is needed?",
  ],

  extras: [
    "Neck lift, brow lift or eyelid surgery, if added",
    "Fat grafting, if planned",
    "Extra nights in hospital",
    "Blood tests, ECG and the anaesthesia fitness check",
    "Medicines after discharge",
    "Scar care products and sun protection",
    "GST, if shown separately",
    "An attendant's stay and your time off work",
  ],

  insurance:
    "Insurance. Health policies seldom pay for a facelift done for cosmetic reasons. Check your policy wording and ask your insurer in writing before you book. Cashless approval is never promised here.",
  payment:
    "Payment. Hospitals and lenders decide their own payment methods and instalment terms, and none are listed here. Hold back your money until a surgeon has examined you. {tbc}",

  // TODO-VERIFY: the reviewer opens each source and confirms the URL and the facts used.
  sources: [NMC_SOURCE],

  footnotes: [
    "Medical review is pending. The name, qualification and date of a registered plastic surgeon will appear after sign-off.",
    "Day and week ranges, hospital stay and the timing of combined operations are general and await the reviewer.",
    "No satisfaction or complication figure is shown, since none has been verified.",
    "Insurance and payment wording is general and awaits confirmation.",
  ],
};

// ------------------------------------------------------------------ city pages
// TODO-VERIFY (all four cities): road times, station and airport names, metro status, stays and follow-up arrangements are general
// and must be checked against the partner facility and a dated public source before any page leaves noindex.

const flDelhi: CityTreatmentPage = {
  ...cityBase(T, "delhi"),
  seoTitle: "Facelift in Delhi: Cost, Recovery, Risks",
  h1: "Facelift in Delhi",
  metaDescription: "Facelift in Delhi: sample cost lines, how the type of lift and add-ons change the bill, winter air and recovery, and getting around the NCR with bruising.",
  intro: "The sample total for a facelift in Delhi depends on the layer worked on, whether a neck lift or eyelid surgery is added, and the nights you stay. No partner facility is confirmed in Delhi yet, so no price is shown. Delhi patients often choose among many surgeons, so the first job is to compare plans on the same scope.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "No partner facility is confirmed in Delhi yet. Delhi has a very wide range of hospitals and day units, so the facility check matters more here than in a smaller city.",
    partners: [{ type: "Hospital or surgical centre with theatre and recovery beds in Delhi (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Blood pressure plan on the day", why: "A sudden rise in pressure after a facelift raises the chance of a blood collection", ask: "Who monitors my pressure in recovery, and what do you give if it rises?" },
      { check: "Night cover after discharge", why: "A swelling on one side needs a quick decision", ask: "If I swell on one side at midnight, who do I phone and where do I go?" },
      { check: "Surgeon in the theatre", why: "Large units may use several surgeons and assistants", ask: "Which parts of my operation will the surgeon I met perform personally?" },
    ],
  },
  travel: {
    intro: "A patient in Delhi can live thirty or forty kilometres from the facility, and traffic decides the day more than distance. The questions are how to get home with a swollen face, and how to reach a review visit without a long drive.",
    airport: "Delhi's main airport is Indira Gandhi International, which has several terminals (to be verified)",
    station: "New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar railway stations (to be verified)",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a facelift {pending}",
    metro: "Delhi Metro covers much of the city and the NCR (to be verified). In the first week a private car is gentler on a swollen face than a crowded coach, and the coach interior can be hard on a head wrap.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Book the review visit away from the evening rush" },
      { from: "East Delhi and Noida", time: "40 to 90 min", tip: "Ask whether the stitch removal can be done close to home" },
      { from: "West Delhi", time: "40 to 80 min", tip: "A family driver is easier than a cab for the ride home" },
      { from: "Faridabad", time: "45 to 90 min", tip: "Plan the first review for a mid-morning slot" },
    ],
    privacyNote: "Delhi's size makes it easy to stay out of sight for two weeks. Ask the hospital to keep the procedure name off messages and invoices that go to your office.",
    mapCaption: "Travel across Delhi and the NCR to a facility, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Delhi facility, if any, will do facelifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi winter air quality by month (public CPCB station data, with the station and the date)", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Delhi summer temperatures by month (India Meteorological Department records)", source: "", asOf: "" },
  ],
  usefulness: "For patients in Delhi and the NCR who want to compare many surgeons, plan around winter air and long drives, keep the weeks of bruising private, and know what to ask before they pay a package.",
  localCopy: [
    "With so many surgeons to see in Delhi, the main risk is comparing plans that cover different amounts of work.",
    "A November facelift in Delhi means healing scars through the worst air of the year, and that deserves a conversation.",
    "A face that bruises for two weeks needs a diary free of office dinners and family functions.",
  ],
  localNotes: [
    { heading: "Many surgeons, different scope", text: "Delhi has a large number of plastic surgeons, and quotes for a facelift can describe very different operations. Ask each one to name the layer worked on, the cut positions and whether the neck is included." },
    { heading: "Winter air and fresh wounds", text: "Delhi's winter air is poor on many days, and a swollen face with fresh dressings is sensitive to smoke and dust. We make no claim about what the air does to healing. Ask your surgeon about mask use, outdoor trips and the right month. {pending}" },
    { heading: "Staying out of sight", text: "Two weeks of bruising is hard to explain at a South Delhi building society or a large office. Decide in advance what you will say and to whom. How much you share is your choice." },
    { heading: "Review visits and traffic", text: "A stitch review in the first fortnight can mean a ride across the city. Ask for early or late slots, and ask whether a nurse visit at home is possible. {tbc}" },
  ],
  sections: [
    {
      heading: "Choosing among many surgeons in Delhi",
      paragraphs: [
        "In a city with so many plastic surgeons, the choice itself becomes a task. Look for the registration of the surgeon in the public medical register, and ask what training and what share of their practice is face surgery. We do not rank surgeons and nothing here is a recommendation of one.",
        "Ask for the same written plan from three surgeons. A plan should name the type of facelift, the cuts, the add-ons and the nights, so that you compare like with like. A plan that only says full facelift package does not tell you enough.",
      ],
    },
    {
      heading: "The winter air problem",
      paragraphs: [
        "From about November, Delhi air carries smoke and fine dust on many days. A person with a head wrap, fresh scars and a swollen face has good reason to ask how to go out. Ask your surgeon whether a mask is fine over the dressing, how often to clean the skin near the ear and what to do if your eyes or nose are irritated.",
        "Some patients prefer to plan the operation in another month so the first two weeks fall outside the worst air. The surgeon and the diary decide this together. Keep a spare week in hand if a date moves.",
      ],
    },
    {
      heading: "Concealing two weeks in a big city",
      paragraphs: [
        "Delhi is big enough that many people can disappear for two weeks. Even so, news of an operation travels quickly through an office, a building and a family. Bruising on the neck may be hidden by a scarf or a collar in week two, and the surgeon can tell you when it is reasonable to go out.",
        "If you have a role that needs you on camera, plan video calls with the same care as meetings. Ask when the face looks calm enough for the screen. A date of a few weeks is a common figure, and it is the surgeon who decides yours. {pending}",
      ],
    },
    {
      heading: "Getting home and getting back",
      paragraphs: [
        "A person going home after a facelift sits upright with a head wrap. Ask the hospital whether the car can come right to the entrance, and whether a nurse can help you up the steps at home. A long drive on a jolting flyover is tiring when your face is swollen.",
        "Plan the first review for a time of day when the roads are clear. Mid-morning slots on weekdays often work better than evening ones. If you live across the river or in Noida, ask whether the stitches can be removed closer to home.",
      ],
    },
    {
      heading: "Who looks after you at home",
      paragraphs: [
        "Delhi homes vary from large joint families to a flat with one adult. A facelift needs someone to stay for the first night and day, because sleeping upright, eating soft food and reading the early signs of a problem all need a second person. Decide who that is before the date is fixed.",
        "If you live alone, ask the hospital about a nurse for the first nights, or about a stay near the facility. {tbc}",
      ],
    },
  ],
};

const flGurgaon: CityTreatmentPage = {
  ...cityBase(T, "gurgaon"),
  seoTitle: "Facelift in Gurgaon: Cost, Recovery, Risks",
  h1: "Facelift in Gurgaon",
  metaDescription: "Facelift in Gurgaon: sample cost lines, how the type of lift and add-ons change the bill, planning leave around work calls, and travel from Delhi and Faridabad.",
  intro: "The sample total for a facelift in Gurgaon depends on the layer worked on, the add-ons and the nights you stay. No partner facility is confirmed in Gurgaon yet, so no price is shown. Many people here work in offices and on calls, so the real planning question is how to manage two to three weeks away from a screen.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "No partner facility is confirmed in Gurgaon yet. Several large hospital campuses sit on the main roads, so check which one has a plastic surgery team and theatre time for a facelift.",
    partners: [{ type: "Hospital campus with theatre and overnight beds in Gurgaon (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Corporate or insurance billing", why: "Offices may ask for paperwork that mentions the operation", ask: "What will the invoice and the discharge letter say, and who sees them?" },
      { check: "Weekend and evening reviews", why: "Working people need visits outside office hours", ask: "Can stitches be removed on a Saturday, and who is on call after hours?" },
      { check: "Pressure control and monitoring", why: "High-stress work can come with raised blood pressure", ask: "How is my pressure managed before and after, and what do you do if it rises?" },
    ],
  },
  travel: {
    intro: "Gurgaon sits on the Delhi border and many patients cross it daily for work. The questions are how to travel with a swollen face, and how to time a review on a day that works with a job.",
    airport: "Indira Gandhi International Airport is close, usually 20 to 45 minutes by road (to be verified)",
    station: "Gurugram railway station (to be verified)",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a facelift {pending}",
    metro: "Gurgaon is linked by the Delhi Metro Yellow Line and by Rapid Metro on some routes (to be verified). A private car is easier for a swollen face than a crowded coach.",
    roadTimes: [
      { from: "South Delhi", time: "30 to 70 min", tip: "Pick reviews outside the morning and evening rush on the highway" },
      { from: "Faridabad", time: "60 to 100 min", tip: "Ask for a review slot that avoids the peak hours" },
      { from: "Noida", time: "70 to 130 min", tip: "Ask whether stitch removal can be done closer to home" },
      { from: "Manesar and Sohna road", time: "30 to 70 min", tip: "Plan the first ride home with a driver" },
    ],
    privacyNote: "You may not want a colleague to see you in the hospital or a lobby. Ask about a side entrance and a quiet discharge, and ask that messages do not carry the procedure name.",
    mapCaption: "Travel into Gurgaon from Delhi and nearby towns, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Gurgaon facility, if any, will do facelifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: peak-hour driving times from Gurgaon roads to the hospital areas, dated", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: which stations of Rapid Metro and the Yellow Line are near the partner facility", source: "", asOf: "" },
  ],
  usefulness: "For working people in Gurgaon who want to plan two to three weeks away from calls and meetings, keep the procedure private from colleagues, and know which questions about billing and follow-up to put to a surgeon.",
  localCopy: [
    "A Gurgaon plan starts with the work calendar, because a swollen face on camera can be as hard as a long meeting.",
    "Some Gurgaon employers ask for a medical certificate that names the procedure, so ask what the certificate will say.",
    "Reviews close to the office on a weekday evening work for people who cannot spare a whole morning.",
  ],
  localNotes: [
    { heading: "Cameras and calls", text: "Many Gurgaon jobs run on video calls. Bruising is yellow and purple for roughly two weeks, and swelling lasts longer. Ask when your face will be calm enough for a call, and plan leave that covers it and do not count on an early return. {pending}" },
    { heading: "The medical certificate", text: "An employer may ask for a certificate or a reason for leave. Ask the hospital what wording it uses and whether a plain description such as a minor facial procedure is acceptable. The wording is for you and your doctor to agree." },
    { heading: "Nuclear households", text: "Many Gurgaon homes have two working adults and no elder at home. A facelift needs a person for the first nights. Ask whether a partner, friend or hired nurse can stay, and what a nurse costs per night. {tbc}" },
    { heading: "Commuting to reviews", text: "Stitches and dressings need visits in the first fortnight. A visit on a workday morning can eat several hours on the highway. Ask for a time at the edge of the working day." },
  ],
  sections: [
    {
      heading: "Planning leave around a corporate calendar",
      paragraphs: [
        "A facelift asks for about two to three weeks before most people are comfortable in a meeting. In Gurgaon that often means planning around quarter-end, a launch or a performance cycle. Pick the weeks first and the date after, and keep a spare week in case the surgeon asks you to rest longer.",
        "Leave policies differ. Check whether sick leave, annual leave or unpaid leave applies, and whether you need a certificate. Do this before you pay a booking amount.",
      ],
    },
    {
      heading: "Video calls in the first month",
      paragraphs: [
        "Many people think they can work from home in the first week. A tight, swollen face with drains or a wrap makes that hard, and speech may feel odd with numb lips and cheeks. Ask the surgeon when you can speak for an hour without discomfort.",
        "If you must join a call, ask about a plain background, soft lighting and a reasonable camera angle. Make the decision with your surgeon and your manager in advance, not on the day.",
      ],
    },
    {
      heading: "Privacy among colleagues",
      paragraphs: [
        "Gurgaon offices are close, and colleagues often share hospitals, gyms and building lifts. You may prefer to travel to the hospital at a quiet hour and to avoid a crowded waiting area. Ask the facility about a private discharge and a separate way out.",
        "How much you share about a facelift is your choice. The surgeon needs your full health history, but nobody else does.",
      ],
    },
    {
      heading: "Highway traffic and review days",
      paragraphs: [
        "Gurgaon traffic is heavy on the highway, Golf Course Road and the roads to the hospital areas. A review at an unlucky hour can take much longer than the visit itself. Ask for a slot before the morning rush or after the evening one.",
        "If you live in South Delhi, Faridabad or Noida, ask whether the stitches can be removed by a doctor closer to home, using a written plan from your surgeon.",
      ],
    },
    {
      heading: "Weekend recovery and long weekends",
      paragraphs: [
        "A Friday operation followed by a weekend looks neat on a calendar and rarely works. The days with the most swelling are the third to the fifth, and they land on the working week. Plan the date so that the first week of recovery sits inside the leave and covers more than the weekend.",
        "A long weekend around a public holiday can help, but check that the surgeon is reachable on those days. Ask who answers the phone on a holiday.",
      ],
    },
  ],
};

const flLucknow: CityTreatmentPage = {
  ...cityBase(T, "lucknow"),
  seoTitle: "Facelift in Lucknow: Cost, Recovery, Risks",
  h1: "Facelift in Lucknow",
  metaDescription: "Facelift in Lucknow: sample cost lines, how the type of lift and add-ons change the bill, family and wedding calendars, and travel from nearby districts.",
  intro: "The sample total for a facelift in Lucknow depends on the layer worked on, the add-ons and the nights you stay. No partner facility is confirmed in Lucknow yet, so no price is shown. Lucknow draws patients from districts around the city, and that shapes where you stay and who can check your stitches.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "No partner facility is confirmed in Lucknow yet. A facelift needs a theatre with proper recovery monitoring and a team that can manage a blood collection quickly. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital with theatre and overnight beds in Lucknow (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Written scope of the plan", why: "Quotes call different operations by the same name", ask: "Does this quote say which layer, which cuts and whether the neck is included?" },
      { check: "Rooms and visitors", why: "Families from other districts arrive in groups", ask: "How many attendants can stay in my room, and what is the visiting rule?" },
      { check: "Out-of-town follow-up plan", why: "Stitches and dressings need visits in the first fortnight", ask: "Can the stitch visit be fixed on a single day, and who answers calls after hours?" },
    ],
  },
  travel: {
    intro: "Lucknow is a regional centre for patients from Barabanki, Sitapur, Hardoi, Raebareli and Unnao, and some from Kanpur. The questions are where to sleep between discharge and the first review, and who can see the face if a problem appears.",
    airport: "Chaudhary Charan Singh International Airport, Amausi (to be verified)",
    station: "Lucknow Charbagh, and Lucknow Junction (to be verified)",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a facelift {pending}",
    metro: "Lucknow has a metro line on a north to south route (to be verified). It is not suited to a person with a head wrap and a swollen face, so plan a family car or a cab.",
    roadTimes: [
      { from: "Barabanki", time: "40 to 80 min", tip: "Same-day travel to the first review is realistic" },
      { from: "Sitapur", time: "90 to 150 min", tip: "Plan a short stay in Lucknow for the first review week" },
      { from: "Raebareli", time: "90 to 150 min", tip: "Ask about a night near the facility" },
      { from: "Hardoi", time: "100 to 160 min", tip: "Ask for a written plan that a local doctor can follow" },
    ],
    privacyNote: "Staying with relatives or in a guest house in the city spares you questions about a bandaged face. Tell the hospital to leave the procedure name out of calls and texts.",
    mapCaption: "Travel into Lucknow from nearby districts, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Lucknow facility, if any, will do facelifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: nearby guest houses, with nightly rates and distance from the facility", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: Lucknow winter air quality (public CPCB station data, with the station and the date)", source: "", asOf: "" },
  ],
  usefulness: "For patients from Lucknow and the districts around it who want to know where to stay after discharge, how a family and a wedding calendar fit with weeks of bruising, and which questions to put to a surgeon.",
  localCopy: [
    "A Lucknow plan begins with a question about the wedding in the family, because facelift swelling and a wedding date rarely agree.",
    "District patients should ask for a stitch review on a day when the road is not crowded.",
    "In Lucknow the family doctor often knows the household, so give them the surgeon's written plan.",
  ],
  localNotes: [
    { heading: "Barabanki, Sitapur and Hardoi", text: "These towns send many patients to Lucknow. A short stay near the facility for the first week avoids long drives with a swollen face. Ask what a stay costs and whether it is in the quote. {tbc}" },
    { heading: "The family doctor's role", text: "A doctor who knows you can check a wound, blood pressure and medicines if you cannot travel. Give them a written plan from the surgeon: the cuts, the stitch dates and the signs of a problem." },
    { heading: "Weddings and festivals", text: "Lucknow's calendar is full of weddings and festivals. A facelift needs weeks to settle, and some swelling lasts for months. Do not book a date close to an event. Many surgeons suggest several months. {pending}" },
    { heading: "Language in the clinic", text: "Hindi and Urdu-influenced Hindi are common in Lucknow, and English is used in the paperwork. Ask for the written plan in the language you read most easily and check that the quoted type matches the one described." },
  ],
  sections: [
    {
      heading: "Weddings, festivals and a swollen face",
      paragraphs: [
        "A Lucknow family calendar runs on weddings and festivals. A facelift leaves bruising for about two weeks and a tight, uneven face for longer, and the scars need months to settle. A date a few weeks before an event often feels too close once the swelling arrives. Several months between the operation and a big event is common advice. {pending}",
        "If a family event is already fixed, say so at your first visit. It may change the type of lift you choose, or the month.",
      ],
    },
    {
      heading: "Staying in the city after discharge",
      paragraphs: [
        "Patients from Sitapur, Hardoi or Raebareli face a long drive home with a swollen face. Many arrange a stay with a relative in the city, or a guest house near the facility for the first week. Ask the hospital what a stay costs, and whether a family member can sleep in your room for the first night.",
        "Write down the dates of the first review and the stitch removal before the operation date is fixed.",
      ],
    },
    {
      heading: "Using a local doctor between visits",
      paragraphs: [
        "A family doctor in your own town can help if you cannot reach Lucknow in time. Bring them the surgeon's written plan. It should list the cuts, the date for stitches, the warning signs and a phone number to call.",
        "A swelling that grows quickly on one side is an emergency. Ask the surgeon where the nearest emergency department is, and what a local doctor should do while you travel to Lucknow.",
      ],
    },
    {
      heading: "Heat, humidity and the head wrap",
      paragraphs: [
        "Lucknow summers are hot, and the monsoon is humid. A head wrap and dressings can feel stifling, and sweat near the stitches is a concern. Ask how to keep the area dry, how to sleep in a cooler room and when the wrap can come off.",
        "If your operation falls in the monsoon, ask what to do about wet dressings and flooded roads on a review day.",
      ],
    },
    {
      heading: "Comparing Lucknow with Kanpur and Delhi",
      paragraphs: [
        "Lucknow is an hour and a half or two from Kanpur, and many patients compare surgeons in several cities. Ask each for the same written plan: the type of lift, the add-ons, the nights and the follow-up. A lower total in one place may reflect a smaller scope.",
        "Travel costs for several visits, plus your attendant's time, add up. Count them when you compare.",
      ],
    },
    {
      heading: "Questions for the first consultation",
      paragraphs: [
        "Bring a list to the first visit: your blood pressure readings from the past month, every medicine you take, any earlier facial treatment and a recent photograph of yourself at the age you would like to resemble. A surgeon can tell you quickly whether that picture is a fair guide.",
        "Take a relative who will manage your aftercare, and let them hear the answers. Lucknow families often split the work between several people, and everyone who helps should know the stitch dates and the warning signs.",
      ],
    },
  ],
};

const flKanpur: CityTreatmentPage = {
  ...cityBase(T, "kanpur"),
  seoTitle: "Facelift in Kanpur: Cost, Recovery, Risks",
  h1: "Facelift in Kanpur",
  metaDescription: "Facelift in Kanpur: sample cost lines, how the type of lift and add-ons change the bill, heat and dust with fresh scars, and travel from Unnao and nearby towns.",
  intro: "The sample total for a facelift in Kanpur depends on the layer worked on, the add-ons and the nights you stay. No partner facility is confirmed in Kanpur yet, so no price is shown. People here often plan around the hot months, dusty roads and the choice between staying in Kanpur and travelling to a larger centre.",
  includes: { ...surgicalIncludes },
  facilities: {
    intro: "No partner facility is confirmed in Kanpur yet. A facelift needs a theatre with proper recovery monitoring, so check what each hospital can do before you commit. This page will name the facility type once one exists.",
    partners: [{ type: "Hospital with theatre and overnight beds in Kanpur (to be confirmed)", count: null }],
    accreditation: null,
    checks: [
      { check: "Experience with face surgery", why: "A facelift is a narrow field within plastic surgery", ask: "How often does your team do facelifts, and who manages a blood collection?" },
      { check: "Beds and cooling", why: "A swollen face is uncomfortable in summer heat", ask: "Is the recovery room air conditioned, and what is my room like at night?" },
      { check: "Escalation plan", why: "A problem needs a fast decision", ask: "If I need to return to theatre, who does it and where?" },
    ],
  },
  travel: {
    intro: "A Kanpur hospital draws mostly city residents and people within an hour or two of it. A swollen face in dust and heat makes every ride harder, so the plan has to fit the stitch visit around work or a family event.",
    airport: "Kanpur Airport at Chakeri has limited services (to be verified). Many travellers use Lucknow airport",
    station: "Kanpur Central",
    stayDays: "To be confirmed by the partner. Day care or one night is common for a facelift {pending}",
    metro: "Kanpur has a metro line that covers part of the city (to be verified). With a swollen face, a cab or family car is easier than any public transport.",
    roadTimes: [
      { from: "Unnao", time: "40 to 80 min", tip: "Plan the stitch review for mid-morning to avoid the bridge queues" },
      { from: "Kanpur Dehat", time: "60 to 120 min", tip: "Ask whether a dressing check can be done nearer home" },
      { from: "Fatehpur", time: "90 to 150 min", tip: "A night in Kanpur after discharge may be easier than a long ride" },
      { from: "Lucknow", time: "90 to 150 min", tip: "Compare Lucknow options before you commit" },
    ],
    privacyNote: "A bandaged face in a lane where every household knows the next invites questions. Ask the hospital to word calls and messages plainly.",
    mapCaption: "Travel into Kanpur from Unnao and nearby towns, no building shown.",
  },
  localContext: [
    { text: "NEEDS REAL DATA: which Kanpur facility, if any, will do facelifts, and the nights it plans", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: monthly maximum temperatures for Kanpur from the India Meteorological Department", source: "", asOf: "" },
    { text: "NEEDS REAL DATA: current Kanpur to Lucknow driving time and road status, dated", source: "", asOf: "" },
  ],
  usefulness: "For patients in Kanpur and nearby towns who want to know how heat, dust and a close-knit neighbourhood affect weeks of bruising, whether to travel to a larger city, and which questions to put to a surgeon.",
  localCopy: [
    "In Kanpur a facelift plan starts with heat, because swollen skin under a wrap is hard in May.",
    "A bandaged face in a Kanpur mohalla draws questions, so decide your answer before the date.",
    "Stitch visits need a doctor you can reach in the city on the day.",
  ],
  localNotes: [
    { heading: "Heat and a head wrap", text: "April to June is the hottest stretch in Kanpur. A head wrap and dressings trap sweat. Ask when you can take them off, how to keep the scars dry and whether a cool room is available at home. {pending}" },
    { heading: "Dust and dressings", text: "Roads are dusty and the city is industrial. We make no claim about what local air does to healing. Ask how often dressings are changed, who changes them and how to keep dust off a healing scar." },
    { heading: "Unnao and Kanpur Dehat", text: "If you live outside the city, ask for the stitch review to be set on a day you can travel. A written plan lets a local doctor check you if you cannot return in time." },
    { heading: "A Lucknow second opinion", text: "Lucknow is the closest other city on this site. Many Kanpur patients collect two written plans and set them side by side, with the type of lift and the nights, before they talk about totals." },
  ],
  sections: [
    {
      heading: "Planning around a Kanpur year",
      paragraphs: [
        "Kanpur sweats through April to June, floods its lanes in the monsoon and wraps itself in fog in December. A head wrap and fresh scars behind the ears feel each season differently: sticky in May, damp in July, slow to reach in a December fog. The surgeon sets the date on medical grounds, and the season is one of the things you can ask about.",
        "Whatever the month, keep a spare week free.",
      ],
    },
    {
      heading: "A face that the whole mohalla notices",
      paragraphs: [
        "In a neighbourhood where families know each other, a person with bruising and a bandage becomes a conversation. Decide before the operation what you will say, and to whom. You are not obliged to explain the operation, and the surgeon only needs your history.",
        "If you prefer privacy, ask whether a few days in a relative's home on the other side of the city is possible.",
      ],
    },
    {
      heading: "Dust, industry and scar care",
      paragraphs: [
        "A healing scar near the ear needs clean dressings and a clean room. Kanpur roads are dusty through the year. Ask the surgeon how to cover the scars on a ride, when sun and dust matter most and what to do if the area looks wet or red.",
        "Keep a clean cloth and the surgeon's number with you on the way to each review.",
      ],
    },
    {
      heading: "Staying in Kanpur or travelling for care",
      paragraphs: [
        "Some people prefer a surgeon in Lucknow or Delhi, because the field is wider there. Others like to stay close to home and family. Count the costs of both, including travel, nights, an attendant and the stitch visit. Ask a distant surgeon how follow-up will work from Kanpur.",
        "Whichever you choose, get a written plan, a named person to call and a local doctor who can see you if something goes wrong.",
      ],
    },
    {
      heading: "Family help in the first week",
      paragraphs: [
        "Many Kanpur households have several adults at home in the day. A facelift needs someone who can stay in the first nights, sleep near you, help you eat soft food and notice a swelling on one side. Decide who that is and who covers their work.",
        "A person from a joint family may find the house too busy for rest. Ask about a quiet room, and ask family to limit visitors for the first days.",
      ],
    },
    {
      heading: "Stitches, hair washing and the barber",
      paragraphs: [
        "Hair near the ears is part of the surgical field, and washing it is a real question. Ask when you may wash, who may do it and what to use. A family member is the better choice than a salon visit in the first weeks, and a roadside barber should be avoided until the surgeon agrees.",
        "Men should ask about shaving near the scars. The skin in front of the ear can be numb for months, and a razor passes over it without any warning from the nerve.",
      ],
    },
  ],
};

// ------------------------------------------------------------------ cost lines and cost page
const flCosts: CostLine[] = [
  line(T, 1, "Consultation and examination", "The surgeon and the hospital"),
  line(T, 2, "Mini or short-scar facelift, usual total", "Scope, anaesthesia and stay"),
  line(T, 3, "SMAS facelift, usual total", "Method, operating time and nights"),
  line(T, 4, "Deep plane facelift, usual total", "Operating time, assistant and nights"),
  line(T, 5, "Add-on: neck lift", "Muscle work and fat removal"),
  line(T, 6, "Add-on: brow lift or eyelid surgery", "Which parts are done in the same sitting"),
  line(T, 7, "Add-on: fat grafting", "Areas treated and the amount of fat moved"),
  line(T, 8, "Dressings, wrap and follow-up visits", "Ask in writing before you book"),
];

export const faceliftCostPage: NationalCostPage = {
  seoTitle: "Facelift Cost in India: What Sets the Total Bill",
  metaDescription: "How facelift cost is built: layer worked on, neck and brow add-ons, nights in hospital, anaesthesia and follow-up. Sample ranges are labelled and dated once real quotes exist.",
  h1: "Facelift cost in India",
  answer: "The total depends on the type of facelift, whether a neck lift, brow lift or eyelid surgery is added, and the nights you stay. No price is shown yet, and a dated range replaces this note only when real quotes exist.",
  unit: "total",
  rangeHeading: "Sample totals by type of facelift",
  rangeCaption: "Read each line as its own case. They do not sum to one price.",
  planner: {
    heading: "Build the quote you are given line by line",
    formula: "Total = surgeon + anaesthesia + theatre + nights x room rate + add-ons + dressings + follow-up",
    steps: [
      "Ask which type of facelift the quote covers and which layer is worked on.",
      "Ask whether a neck lift, brow lift or eyelid surgery is inside the total or is a separate line.",
      "Ask how many nights it assumes, and the price of one more night in your room type.",
      "Ask who removes stitches, and how many follow-up visits are in the price.",
      "Add the lines the quote leaves out: GST, discharge medicines, blood tests and scar care products.",
    ],
  },
  extraSections: [
    {
      id: "read-the-quote",
      heading: "Reading two facelift quotes side by side",
      tocLabel: "Reading two quotes",
      lead: "Two quotes can both say facelift and describe different operations. The table lists the lines that most often differ.",
      table: {
        caption: "What to look for in each line of a quote.",
        head: ["Line", "What may differ between quotes", "What to ask"],
        rows: [
          ["Type of lift", "Skin-only in one quote, SMAS or deep plane in another, under one name", "Which layer does this price cover?"],
          ["Neck", "Included in one quote, a separate line in another, missing from a third", "Is the neck work in this price, and which cut does it use?"],
          ["Eyes and brow", "Sold as a package in one place and priced alone in another", "Which operations are in the total, and which are extra?"],
          ["Nights", "Day care in one quote and two nights in another", "What is the price of an extra night, and in which room?"],
          ["Fat grafting", "Included in one and listed separately in another", "Is grafting in this price, and from where is the fat taken?"],
          ["Touch-up", "A review allowance in one quote, none in another", "What do I pay if a scar or a small area needs correcting?"],
        ],
      },
    },
  ],
  factors: [
    { factor: "Type of operation", why: "A mini lift is a smaller operation than a deep plane lift, and operating time changes the fee." },
    { factor: "Neck, brow and eyelid work", why: "Each added part lengthens the operation and may need extra skills or an assistant." },
    { factor: "Fat grafting", why: "Taking, preparing and placing fat adds time and consumables." },
    { factor: "Nights in hospital", why: "Day care and an overnight stay price differently, and room type sets a large part of the bill." },
    { factor: "Anaesthesia", why: "A longer operation and a more complex health history change the anaesthesia fee." },
    { factor: "Surgeon and team", why: "Training, experience and the team that assists affect the fee, and we do not rank surgeons." },
    { factor: "Dressings and follow-up", why: "A quote may or may not include dressings, a wrap, stitch removal and review visits." },
    { factor: "City and facility", why: "Rents, wages and the kind of hospital differ between cities, and so do fees." },
  ],
  notIncluded: [
    "Neck lift, brow lift or eyelid surgery, if added",
    "Fat grafting, if planned",
    "Extra nights in hospital",
    "Blood tests, ECG and the anaesthesia fitness check",
    "Medicines after discharge",
    "Scar care and sun protection products",
    "GST, if shown separately",
    "An attendant's stay, your travel and your time off work",
  ],
  compareQuotes: [
    "Ask each hospital to name the type of operation and the layer worked on.",
    "Compare totals only for the same type, the same add-ons and the same number of nights.",
    "Ask which surgeon will operate, and check their registration in the public register.",
    "Ask what you would pay if a return to theatre were needed.",
    "Wait for a physical examination before paying any package.",
  ],
  insurance: "Health policies seldom pay for a facelift done for cosmetic reasons. Read your policy wording and put the question to your insurer in writing.",
  payment: "Hospitals and lenders decide their own instalment terms, and none are shown here. GST wording is to be confirmed. {tbc}",
  method: "No price appears on this page yet. A future line will state its source type, the number of data points behind it and the date it was collected. Three dated points from separate sources are the minimum before the pending label goes. Figures from other websites are not used, and the range for one city never stands in for another.",
  faqs: [
    { q: "What is included in a facelift price?", a: "Usually the surgeon, anaesthesia, theatre, the facility stay and a basic set of dressings. Neck work, brow work, fat grafting, medicines and extra visits can be separate. Ask for a written list." },
    { q: "Does a mini facelift cost less than a deep plane one?", a: "Usually it is a smaller operation, so the fee is often lower, but the surgeon's time and the stay also count. Compare quotes for the same scope." },
    { q: "Does insurance cover a facelift?", a: "Usually not for cosmetic reasons. Check the policy wording and ask in writing." },
    { q: "Why do two hospitals quote different totals?", a: "The layer worked on, the add-ons, the nights and the room may differ. Ask for line items and compare like with like." },
    { q: "Is a neck lift included?", a: "Only if the quote says so. It is often a separate line when added to a facelift." },
    { q: "Can I pay in instalments?", a: "Some hospitals and lenders allow it. Terms vary and are not shown here." },
  ],
  sources: [NMC_SOURCE],
};

// ------------------------------------------------------------------ FAQs (10 on the hub, 3 per city)
const faqs: FaqRow[] = [
  faqRow(T, null, "facelift-what", 1, "What is the difference between a facelift and a neck lift?", "A facelift lifts the cheeks and jowls. A neck lift tightens the neck muscle bands and skin under the chin. Many people need both, and they are often planned together. See the [neck lift cost page](/cost/neck-lift)."),
  faqRow(T, null, "facelift-layers", 2, "What is the difference between SMAS and deep plane?", "Both work on the layer under the skin. A SMAS lift tucks or trims that layer and pulls it up. A deep plane lift frees the skin and the deeper layer together so they move as one. A surgeon chooses by your face and by the method they have trained in."),
  faqRow(T, null, "facelift-scars", 3, "Where are the scars and will they show?", "Usually in front of and behind the ear, often running into the hairline, and sometimes under the chin. They fade over many months, and how much varies. A surgeon can draw them on your face before you decide."),
  faqRow(T, null, "facelift-age", 4, "At what age should I have a facelift?", "There is no set age. A surgeon looks at skin, sagging and health. Many people who ask are in their fifties and sixties, though some come earlier and some later."),
  faqRow(T, null, "facelift-last", 5, "How long does a facelift last?", "The face keeps ageing after the operation, so there is no fixed answer. Many surgeons say people look rested for years compared with how they would have looked without it. Ask what your surgeon expects for you. {pending}"),
  faqRow(T, null, "facelift-bruise", 6, "How long do bruising and swelling last?", "Bruising often fades over about two weeks and swelling takes weeks to months to settle. The surgeon sets your plan. {pending}"),
  faqRow(T, null, "facelift-fillers", 7, "Can fillers or threads replace a facelift?", "They can change some features for a while. They do not remove loose skin or reposition deep tissue the way an operation does. A doctor can explain what each can and cannot do for your face."),
  faqRow(T, null, "facelift-hi-kharcha", 8, "Facelift ka kharcha kis par depend karta hai?", "Facelift ke type par, neck lift ya eyelid surgery jaise add-ons par, hospital mein kitni raat rukna hai us par, aur anaesthesia par. Quote mein har line likhwa lein. Dekhein [cost page](/cost/facelift)."),
  faqRow(T, null, "facelift-hi-rest", 9, "Facelift ke baad kitne din ghar par rehna padta hai?", "Aam taur par 2 se 3 hafte tak sujan aur neel rehte hain, aur log tab tak bahar jaana pasand nahi karte. Surgeon aapka plan tay karta hai. {pending}"),
  faqRow(T, null, "facelift-hi-nishan", 10, "Facelift ke nishan kahan rehte hain?", "Aam taur par kaan ke aage aur peeche, aur kabhi baalon ki line mein. Nishan dheere dheere halke hote hain, par kitna halke honge yeh alag alag hota hai. Surgeon se pehle hi chehre par dikhwa lein."),

  // ---- Delhi
  faqRow(T, "delhi", "facelift-del-air", 20, "Is winter a bad time for a facelift in Delhi?", "The air is poor on many winter days, and fresh scars are sensitive. Ask your surgeon about masks, outdoor trips and the right month for you."),
  faqRow(T, "delhi", "facelift-del-compare", 21, "How do I compare facelift plans from several Delhi surgeons?", "Ask each for the same written plan: the type of lift, the cuts, whether the neck is included, the nights and the follow-up. Compare totals only after the scope matches."),
  faqRow(T, "delhi", "facelift-del-private", 22, "Can I keep a facelift private from my office?", "Many people take leave and share little. Ask the hospital what the invoice and discharge letter say, and decide in advance what you will tell colleagues."),

  // ---- Gurgaon
  faqRow(T, "gurgaon", "facelift-ggn-calls", 20, "Can I join video calls in the first week after a facelift?", "Most surgeons advise against it. The face is swollen and speech may feel odd. Ask when you can speak for an hour comfortably, and plan leave for that period. {pending}"),
  faqRow(T, "gurgaon", "facelift-ggn-cert", 21, "What will the medical certificate say?", "Ask the hospital before the date is fixed. A plain description of a facial procedure is often acceptable, and the wording is for you and your doctor to agree."),
  faqRow(T, "gurgaon", "facelift-ggn-review", 22, "Can I get stitches removed after office hours?", "Ask when you book. Some facilities keep late or Saturday slots. Find out before the operation."),

  // ---- Lucknow
  faqRow(T, "lucknow", "facelift-lko-wedding", 20, "How far ahead of a wedding should I plan a facelift?", "Several months is often advised, because swelling and scars take time to settle. The surgeon advises for you. {pending}"),
  faqRow(T, "lucknow", "facelift-lko-district", 21, "I live in Sitapur or Hardoi. Do I need to stay in Lucknow?", "Many people stay near the facility for the first week. If you go home, ask for a written plan and a local doctor who can check the wound and phone the surgeon."),
  faqRow(T, "lucknow", "facelift-lko-visitors", 22, "How many family members can stay with me?", "It depends on the hospital and the ward. Ask for the attendant and visiting rules in advance, and decide who handles phone calls."),

  // ---- Kanpur
  faqRow(T, "kanpur", "facelift-knp-heat", 20, "Is a head wrap manageable in a Kanpur summer?", "It is hot, and sweat near the stitches is a concern. Ask how to keep the area dry and whether a cooler room helps. The date can also be chosen with the season in mind."),
  faqRow(T, "kanpur", "facelift-knp-mohalla", 21, "How do I manage questions from neighbours?", "Decide in advance what you will say. Some people stay a few days with a relative in another part of the city. You do not have to explain the operation."),
  faqRow(T, "kanpur", "facelift-knp-lko", 22, "Should I compare Kanpur with Lucknow?", "Many people do. Compare the same type of operation, the same nights and the same follow-up, with line items in writing."),
];

export const facelift: PlasticTopic = {
  kind: "pillar",
  treatment: {
    slug: T,
    seo: {
      title: "Facelift: Types, Recovery by Week, Risks",
      description: "How a facelift works, SMAS vs deep plane, where the scars sit, timing with a neck or brow lift, a week-by-week recovery calendar and risks. Results vary.",
      cityTitle: "Facelift in {city}: Cost, Recovery, Risks",
    },
    content: faceliftContent,
    display: faceliftDisplay,
    deskWork: "About 2 to 3 weeks, to be confirmed by the reviewer",
    costPage: faceliftCostPage,
    costFactors: faceliftCostPage.factors,
    images: { hero: {}, operation: {}, recovery: {}, card: {} },
  },
  costLines: flCosts,
  faqs,
  cityPages: [flDelhi, flGurgaon, flLucknow, flKanpur],
};
