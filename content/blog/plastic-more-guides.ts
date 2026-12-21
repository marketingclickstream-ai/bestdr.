// SAMPLE CONTENT, PENDING SURGEON REVIEW. Cross-topic planning posts for the plastic surgery pillars (release 5).
// reviewerId "reviewer-plastic-surgeon" is an unassigned slot: no surgeon has reviewed these posts yet.
// See content/blog/README.md for the body markup.
//
// TODO-VERIFY (reviewer): which procedures are commonly combined and which are kept apart, the leave ranges by procedure,
// the packing and fasting advice, the scar-care steps and the timing of silicone, massage and sun protection are general
// descriptions for the plastic surgeon reviewer to confirm or replace. Source lines name general patient-information
// publishers and need the exact pages opened and checked.
// NEEDS REAL DATA: choosing-a-city-for-surgery has no hospital counts, road times, air quality or stay costs yet. Each needs a dated public source or a partner quote.
import type { BlogPost } from "@/content/types";

const lines = (s: string): string[] =>
  s
    .trim()
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);

const base = {
  reviewerId: "reviewer-plastic-surgeon",
  published: true,
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
} as const;

export const plasticMoreGuidePosts: BlogPost[] = [
  {
    ...base,
    slug: "facelift-vs-neck-lift-vs-brow-lift",
    treatmentSlug: "facelift",
    title: "Facelift, neck lift or brow lift: find your problem first",
    excerpt: "Match what you see in the mirror to the operation: brow, mid-face, jowls or neck. A region-by-region comparison with notes on combining them.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
A brow lift treats the forehead and brow, a facelift treats the cheeks, jowls and jaw, and a neck lift treats the neck and the line under the chin. Many people need more than one, and a surgeon decides after an examination. See the [[link: /facelift | facelift guide]], the [[link: /neck-lift | neck lift guide]] and the [[link: /brow-lift | brow lift guide]].
## Start with the mirror, from the top down
Stand in front of a mirror in daylight. Look at four zones in order, and note which bother you most.
## Zone 1: forehead and brow
Signs: brows that sit low, a heavy look over the eyes, deep lines across the forehead, frowning lines between the brows. Relevant operation: a brow lift. If the upper eyelid skin droops as well, an eyelid operation may be needed too, and the two are often planned together. See [[link: /blepharoplasty | eyelid surgery]]. A facelift does not lift the brow.
## Zone 2: mid-face and cheeks
Signs: the cheek pad has slipped down, the fold from nose to mouth looks deeper, and the lower lid seems longer. Relevant operations: a facelift with mid-face work, cheek augmentation if the problem is lost volume, or both. A surgeon decides if the cheek has dropped, flattened or both. See [[link: /cheek-augmentation | cheek augmentation]].
## Zone 3: jowls and jawline
Signs: soft fullness along the jaw, a line that no longer runs clean from the chin to the ear, and marionette lines beside the mouth. Relevant operation: a facelift. Some people have a small chin that makes the jaw look weak, and a surgeon may suggest [[link: /chin-augmentation | chin augmentation]] alongside.
## Zone 4: neck
Signs: vertical bands when you tense the neck, loose skin, a fold under the chin and a lost angle between neck and jaw. Relevant operations: a neck lift, or a facelift that includes the neck, or liposuction under the chin if fat is the main problem and the skin is firm.
## A comparison in words
- Brow lift. Scar: in the hair, or along the hairline. Recovery: numb forehead and itch for weeks. Mostly used for: lifting low brows.
- Facelift. Scar: in front of and behind the ear and in the hairline. Recovery: a week or two of swelling and bruising. Mostly used for: jowls and cheeks.
- Neck lift. Scar: under the chin and behind the ears. Recovery: a garment and a head-up posture for days. Mostly used for: bands and loose neck skin.
Recovery timelines for each: [[link: /learn/brow-lift-recovery-timeline | brow lift]], [[link: /learn/facelift-recovery-timeline | facelift]] and [[link: /learn/neck-lift-recovery-timeline | neck lift]].
## Why people combine them
The face ages as a whole. A facelift with a neck lift is a common pairing because the neck and the lower face share skin and scar lines. A brow lift is often a separate decision. Combining parts means longer anaesthesia, a bigger swelling period and one recovery instead of two. Splitting them means two recoveries, two quotes and two leave periods. Read about the general principles in [[link: /learn/which-plastic-surgeries-can-be-combined | which plastic surgeries can be combined]].
## What does not belong in this list
- Eyelid operations and injectable treatments are different. They may be part of your plan but are separate decisions.
- A thread lift is a different product with its own limits. Ask your surgeon about it if you hear the term.
## Questions to take to a surgeon
- Which of my four zones needs surgery, and which can wait?
- If I do only one operation, which one makes the most difference to me?
- What scars will each leave, and where will they show with my hairstyle?
- What do you see that I did not mention?
- What is the order if we do them in stages?
## Cost
A quote depends on the parts, the nights and the surgeon. Read the [[link: /cost/facelift | facelift cost page]], the [[link: /cost/neck-lift | neck lift cost page]] and the [[link: /cost/brow-lift | brow lift cost page]] side by side. Combined plans are usually quoted as separate lines.
[[faq: Facelift aur neck lift mein kya farak hai? | Facelift gaal, jabda aur jawline par kaam karta hai, neck lift gardan ki dheeli skin aur bands par. Dono saath bhi hote hain.]]
[[faq: Brow lift facelift ke saath hota hai kya? | Alag faisla hota hai. Facelift se bhauhein nahi uthti. Surgeon aapka chehra dekhkar batate hain.]]
[[faq: Pehle kaun sa karwana chahiye? | Jo sabse zyada pareshan karta hai. Surgeon aapke chehre ke hisaab se kram batate hain.]]
[[faq: Saath karwane se kya badalta hai? | Anaesthesia lambi hoti hai aur ek hi recovery hoti hai. Alag karne par do recovery aur do leave.]]
[[sources: General patient information on facelift, neck lift and brow lift from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "which-plastic-surgeries-can-be-combined",
    treatmentSlug: null,
    title: "Which plastic surgeries can be combined, and when not",
    excerpt: "Six principles surgeons use to decide whether two operations can be done together, with examples of pairs often discussed and pairs often kept apart.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
Two operations can often be done in one sitting when they need the same position, a similar recovery and a short enough total time under anaesthesia. They are often kept apart when they pull in opposite ways or run too long. Your surgeon and anaesthetist decide. See our [[link: /plastic-surgery | plastic surgery hub]] for each operation.
## Principle 1: total time under anaesthesia
Longer anaesthesia raises the chance of clots, chills, fluid shifts and tiredness. Surgeons often set their own upper limit for one session, and anaesthetists have their own. A list of five operations in a day is a reason to ask why. Ask for the estimate in hours and for the surgeon's limit.
## Principle 2: your health and your risk of clots
Weight, past clots, smoking, a long flight before surgery and some medicines raise the chance of clots. A person with higher risk may be advised to do less at once, or to wait. Bring your history and your medicines to the visit.
## Principle 3: recovery positions that work together
A tummy tuck leaves you walking slightly bent and avoiding stretching. A breast operation means no raising of the arms and no heavy lifting. Thigh lift patients avoid wide leg positions. Some combinations make life hard: a tummy tuck with a breast lift asks you to bend and to avoid reaching, and some people find it hard to cope. A surgeon who understands this will describe your first week in detail.
## Principle 4: scars that meet or share a line
Some operations share scar lines. A tummy tuck and a lower body lift are one scar. A facelift and a neck lift share cuts behind the ear. When scars share a line, doing them together makes sense. When they do not, doing them together adds a second set of scars and another wound to heal.
## Principle 5: blood supply
Cutting the same area twice in a short time can harm the blood supply to the skin. For example, a tummy tuck and a belt-style body lift both lift the same skin, and surgeons choose one plan. Ask how your surgeon protects blood supply in a combined plan.
## Principle 6: help at home
A combined plan needs a longer period of help. If you cannot arrange two weeks of care, two smaller operations a few months apart may work better, even if it costs more leave.
## Pairs that are often discussed together
- A tummy tuck with liposuction of the flanks.
- A breast lift with an implant, in one or two steps.
- A facelift with a neck lift.
- A brow lift with an eyelid operation.
- A mommy makeover, which pairs a tummy tuck with a breast procedure after pregnancy. See [[link: /learn/mommy-makeover-questions-on-staging | questions on staging]].
## Pairs that are often kept apart
- Two large body operations on the same day, such as a body lift and a thigh lift.
- A nose operation and a breast operation, because the anaesthesia is long and the recoveries differ.
- Any operation in a person with a recent clot, an uncontrolled medical condition or an active infection.
- A breast implant with a tummy tuck, in some plans. Surgeons differ here, so ask yours for the reasoning.
For a worked example of a combined plan, read [[link: /learn/mini-vs-full-tummy-tuck | mini and full tummy tuck]] and [[link: /learn/tummy-tuck-and-hernia-repair | tummy tuck and hernia repair]].
## Staging is not a failure
Some people feel they should get it all done in one go to save time and money. A two-stage plan may cost more in leave and may add a second hospital stay. It may also give a smoother recovery and a surgeon who is less tired. The right choice depends on you.
## Questions for the surgeon
- Do you advise combining these, or splitting them, and why?
- How long will the total time under anaesthesia be?
- What are the added risks of the combined plan?
- What is my first week like?
- How does the quote change if we split them?
## Reading the quote
A combined quote is usually a set of lines, one for each procedure, plus nights, garments and follow-up. Compare it with the cost pages for each, such as the [[link: /cost/tummy-tuck | tummy tuck cost page]] and the [[link: /cost/breast-lift | breast lift cost page]].
[[faq: Kya do surgery ek saath ho sakti hain? | Kai baar haan, agar anaesthesia kam rahe aur recovery milti ho. Surgeon aur anaesthetist aapki sehat dekhkar tay karte hain.]]
[[faq: Ek baar mein kitne ghante ki anaesthesia theek hai? | Surgeon aur anaesthetist ki apni seema hoti hai. Unse apne case ka andaaza poochhein.]]
[[faq: Alag alag karne se kya fayda? | Recovery halki ho sakti hai, par do baar leave aur do baar kharcha lag sakta hai.]]
[[faq: Kya saath karne se kharcha kam hota hai? | Kabhi kuch lines kam hoti hain, par yeh pakka nahi. Har line ka likhit hisaab maangein.]]
[[sources: General patient information on combining cosmetic procedures from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "choosing-a-city-for-surgery",
    treatmentSlug: null,
    title: "Delhi, Gurgaon, Lucknow or Kanpur: where to have surgery",
    excerpt: "Five questions that decide where to have plastic surgery among Delhi, Gurgaon, Lucknow and Kanpur: distance, stay, air, language and family help.",
    minutes: 5,
    thumb: 3,
    body: lines(`
[[reviewer]]
The right city for surgery is the one where you can reach a surgeon you trust, stay close for the first review and have family help. Delhi and Gurgaon give more choice, Lucknow and Kanpur are closer for many families in Uttar Pradesh. A surgeon's registration and the written plan matter more than the postcode. See the [[link: /plastic-surgery | plastic surgery hub]].
## Question 1: how far is the first review?
Most operations have a check within about a week, and several in the first month. A trip that takes three hours each way can be tiring with drains or a garment. Count the visits in the plan and decide where you will sleep between discharge and the first review. A short stay near the hospital often beats two long road trips.
## Question 2: what is the choice of hospitals?
Delhi and Gurgaon have many hospitals of all sizes, which means more choice and more variation in what each does regularly. Lucknow and Kanpur have fewer, and some operations may be done by a small number of surgeons. More choice is not better by itself. Ask each hospital what it does routinely, and who is in the building at night.
## Question 3: air, heat and the season
Delhi and its neighbours have long stretches of poor air in winter and very hot summers. Lucknow and Kanpur share the north Indian climate, with winter fog and hot dry months, and Kanpur has an industrial dust problem in parts. We make no claim that air changes healing. Ask your surgeon about the season for your operation, since a garment in 45 degrees and a cough in smog are both real discomforts.
## Question 4: language and paperwork
English is used in hospital forms across all four cities, and Hindi is the working language of most clinics. Ask for the plan and the consent form in the language you read most easily. Ask for the written quote in English or Hindi and keep a copy.
## Question 5: where is your family?
Recovery goes better with a helper. If your family lives in Lucknow, a Lucknow surgeon may suit you better than a Delhi one you cannot easily reach. If you work in Gurgaon and live alone, ask how a home nurse can help. Add up the cost of a relative's travel.
## City by city
### Delhi
Many hospitals and many surgeons, long road times across the NCR, hot summers and poor winter air, and many homes without a lift. See the pages for [[link: /tummy-tuck-in-delhi | tummy tuck in Delhi]] and [[link: /otoplasty-in-delhi | otoplasty in Delhi]].
### Gurgaon
High-rise homes with lifts, corporate patients and fly-in visitors, traffic on NH48 and monsoon waterlogging. See [[link: /rhinoplasty-in-gurgaon | rhinoplasty in Gurgaon]].
### Lucknow
A regional centre that draws patients from the districts, with winter fog and a family-led decision culture. See [[link: /breast-reduction-in-lucknow | breast reduction in Lucknow]].
### Kanpur
Hot, dry summers, dust, a strong scooter culture and many patients coming from Unnao and Kanpur Dehat. See [[link: /blepharoplasty-in-kanpur | blepharoplasty in Kanpur]].
## Travelling from another state
If you fly in, ask the surgeon how long to stay before travelling home and when. Long sitting raises the chance of clots. Plan a stay of the length the surgeon names, and book a flexible return. Ask how follow-up works when you are back home, and who will care for a wound.
## Checks that apply in every city
- The surgeon's registration on the public register.
- The hospital's facilities for the operation, including a theatre, a recovery area and beds if needed.
- A written plan, a quote with line items and a clear statement of who operates.
- A way to reach the team at night.
- A plan if you need to go back to theatre, and its cost.
Price lines for a typical operation are on the [[link: /cost/tummy-tuck | tummy tuck cost page]]. Read about quotes in [[link: /learn/what-a-surgery-quote-includes | what a surgery quote includes]] and about registration in [[link: /learn/how-to-check-a-surgeons-registration | how to check a surgeon's registration]].
## A note on what we do not have yet
We have no partner price, no road time count and no air quality record for these cities that we can stand behind. Those fields are marked as needing real data on each city page, and we will fill them from dated public sources or partner quotes only.
[[faq: Surgery ke liye kaun sa sheher chunein? | Jahan aap bharosemand surgeon tak pahunch sakein, pehle review ke liye paas rah sakein aur parivar ki madad mile. Surgeon ki registration dekhein.]]
[[faq: Delhi mein zyada vikalp hote hain, to kya woh behtar hai? | Zyada vikalp ka matlab zyada fark hota hai. Har hospital se poochhein ki woh kya roz karta hai.]]
[[faq: Lucknow ya Kanpur ka surgeon theek rahega? | Agar aap wahan ke paas rehte hain aur surgeon ki registration aur yojna saaf hai, to haan sambhav hai. Doosri raay le sakte hain.]]
[[faq: Doosre rajya se aaye to kitne din rukna padega? | Surgeon operation ke hisaab se batate hain. Udaan ka din bhi unse poochhein.]]
[[sources: National Medical Commission public register of doctors, for the registration check. TODO-VERIFY: the reviewer confirms the register link and the general travel advice.]]
`),
  },
  {
    ...base,
    slug: "what-to-pack-for-a-hospital-stay",
    treatmentSlug: null,
    title: "What to pack and plan for a plastic surgery hospital stay",
    excerpt: "A packing and planning checklist for a hospital stay in India: papers, clothes, medicines, food and fasting, attendants, money and the discharge day.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
Pack loose front-opening clothes, your papers and medicine list, a phone charger, slip-on footwear and a bag for the garment and discharge papers. Plan for one attendant, pre-operative fasting and a ride home. Your hospital's list overrides this one. See the [[link: /plastic-surgery | plastic surgery hub]] for each operation.
## Papers in a clear folder
- Photo identity for you and for your attendant. Many hospitals ask for both.
- Insurance card, policy number and any pre-approval letter, if any part of the stay is covered. Cosmetic surgery is usually excluded, so ask.
- The written quote, the consent form and a list of what is included.
- Old reports: blood tests, scans, previous operation notes, vaccination records.
- A list of medicines with doses and a list of allergies.
Keep copies on your phone and with a relative.
## Clothes
- Loose, front-opening tops and a soft salwar or lungi with an elastic waist that does not press on a scar.
- A second set for day two and three. Hospital gowns are provided, but you may want your own for the walk to the car.
- Light socks and non-slip slippers. Bending is hard after many operations, so slip-ons are better than shoes with laces.
- A shawl or a thin blanket, since air conditioning in wards can be cold.
- Your garment, if the surgeon told you to bring it, and a spare.
## Before you go in: what to remove
Take off jewellery, including mangalsutra, rings, nose pins and bangles, and leave them at home with a relative. Remove nail polish and any make-up. Many hospitals ask you to remove contact lenses, dentures and hairpins. If a ring cannot be removed, tell the nurse.
## Fasting, food and medicines
Fasting rules before anaesthesia are strict, and the hospital will give you a time. Do not eat or drink after it. This includes tea, water, paan and chewing gum unless told otherwise. If you keep religious fasts, tell the team, since fasting before surgery is a medical matter. Ask which regular medicines to take on the morning of surgery and which to stop, including blood thinners and herbal products. Do not stop anything on your own.
After surgery, ask what you can eat. Hospital food may be vegetarian, Jain or without onion and garlic on request. Ask when you order.
## Your attendant
- One attendant is the usual limit in many wards. Decide who it will be.
- The attendant needs ID, a phone, a power bank and a small bed or a chair for the night.
- Ask what the attendant can do and cannot do, such as emptying a drain, which a nurse will teach.
- Ask about meals, visiting hours and where family can wait.
## Money and payments
Carry a card and a little cash. Keep UPI working on a phone with a charged battery. Ask how much advance is needed and what the billing steps are. Keep every receipt. If you pay in instalments, keep the terms in writing.
## Comfort items
A phone charger and a long cable, a power bank, earphones, a small book, a lip balm, a hand towel, tissues, a toothbrush and soft toothpaste, a comb and wet wipes. A neck pillow or a small cushion helps in a car. Leave valuables at home.
## Planning the ride home
A car with a high seat is easier than a low sedan. Bring a pillow to place between you and the seat belt. Ask about a wheelchair to the car, and plan for your attendant to carry the bag. Check the road for bumps and the time of day, and ask the driver to go slowly.
## At home before you leave
Make the bed, set the toilet seat, put the first week's food in the freezer and tell the neighbours only what you want them to know. Read the [[link: /learn/consultation-checklist | consultation checklist]] and the [[link: /learn/surgery-leave-planner | leave planner]] before you fix the date.
## The cost lines to ask about
Ask for the price of an extra night, the garment, the dressings and the discharge medicines. See the [[link: /cost/tummy-tuck | tummy tuck cost page]] for an example of how a surgical quote is built.
[[faq: Hospital mein kya kya le jaana chahiye? | Pehchaan patra, quote aur consent, purani reports, dawaiyon ki suchi, dheele front-opening kapde, chappal aur charger.]]
[[faq: Operation se pehle kab tak kuch nahi khana? | Hospital samay batayega. Chai, paani aur paan bhi usi mein aate hain, jab tak mana na ho.]]
[[faq: Kitne attendant ruk sakte hain? | Aksar ek. Ward ke niyam hospital se poochhein.]]
[[faq: Gehne kahan rakhein? | Mangalsutra, anguthi aur doosre gehne ghar par kisi sadasya ko dein. Hospital mein na le jayein.]]
[[sources: General patient information on preparing for surgery and hospital stays from the NHS and the American Society of Plastic Surgeons. TODO-VERIFY: the reviewer confirms the fasting and medicine advice.]]
`),
  },
  {
    ...base,
    slug: "how-long-to-take-leave-by-procedure",
    treatmentSlug: null,
    title: "How long to take leave, by plastic surgery procedure",
    excerpt: "Sample leave ranges for 18 plastic surgery procedures, grouped by desk work, standing work and heavy work, plus what to ask for in a leave letter.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
Most plastic surgery needs one to three weeks away from a desk, and four to eight weeks away from heavy lifting, with large body operations at the longer end. Ranges below are planning figures that your surgeon will replace. Our [[link: /learn/surgery-leave-planner | leave planner]] explains how to build a leave plan. See the [[link: /plastic-surgery | plastic surgery hub]] for each operation.
## How to use these ranges
The ranges give desk work first, then physical work. They assume an ordinary recovery. A procedure combined with another takes longer. A job with travel, standing or lifting takes more time than the desk figure. Your surgeon sets the dates.
## Short leave: a few days to a week
- Earlobe repair: often the next day, with care for the ear. See [[link: /earlobe-repair | earlobe repair]].
- Eyelid surgery: a week for most desk jobs, longer if bruising shows. See [[link: /blepharoplasty | blepharoplasty]].
- Chin augmentation: several days to a week. See [[link: /chin-augmentation | chin augmentation]].
- Otoplasty: a few days for an adult, and a school plan for a child. See [[link: /otoplasty | otoplasty]].
- Scar revision by injection or laser: one or two days per session, and surgery on a scar needs more.
## Medium leave: one to two weeks
- Rhinoplasty: about a week for the splint, a second week for bruising. See [[link: /rhinoplasty | rhinoplasty]].
- Cheek augmentation: one to two weeks. See [[link: /cheek-augmentation | cheek augmentation]].
- Breast augmentation: about a week for a desk job, two weeks if the arms are used a lot. See [[link: /breast-augmentation | breast augmentation]].
- Breast lift: one to two weeks. See [[link: /breast-lift | breast lift]].
- Arm lift: one to two weeks for a desk job. See [[link: /arm-lift | arm lift]].
- Brow lift: one to two weeks at home and a few weeks of numbness. See [[link: /brow-lift | brow lift]].
## Longer leave: two to four weeks
- Breast reduction: two to three weeks for a desk job. See [[link: /breast-reduction | breast reduction]].
- Tummy tuck: two to three weeks for a desk job. See [[link: /tummy-tuck | tummy tuck]].
- Thigh lift: two to three weeks. See [[link: /thigh-lift | thigh lift]].
- Neck lift: two to three weeks before social life. See [[link: /neck-lift | neck lift]].
- Facelift: two to three weeks before social life, with swelling for longer. See [[link: /facelift | facelift]].
## Longest leave: four weeks or more
- Body lift: four to six weeks or more for most jobs. See [[link: /body-lift | body lift]].
- Mommy makeover: three to six weeks, depending on the parts and on how much help you have. See [[link: /mommy-makeover | mommy makeover]].
## Your job decides the second figure
- Desk work: the figure above, often part-time at first.
- Standing or customer-facing work, such as retail, teaching or a bank counter: add one to two weeks.
- Lifting or manual work, such as a warehouse, kitchen or farm: add several weeks and ask for light duty.
- Driving for work: ask the surgeon when you may drive, and add that to your leave. A two-wheeler needs more time.
- Work with a mask or helmet: for face and ear operations, ask when these are allowed.
## Leave for the people who help you
A relative who looks after you may need leave too. Ask for the dates when you need a second adult in the house, and plan the leave of the helper along with your own.
## What to ask for in a leave letter
- Your name, the date of the operation and the hospital name on the letterhead.
- A line that says "planned surgery" without more detail, unless you choose to share.
- The start and end dates of rest, and the date you may return part-time.
- Any restriction by date, such as no lifting over a stated weight until a stated date.
- A line for a review and an updated letter if the dates change.
## Insurance and paperwork
For how a quote is built, see the [[link: /cost/body-lift | body lift cost page]] as an example of a long stay. Cosmetic surgery is usually excluded from health policies and from sick-leave schemes, so check your employer's policy. A reconstructive or medical reason may be treated differently. Keep every paper.
## Weddings, exams and travel
A fixed date such as an exam or a wedding needs a margin of several weeks. See [[link: /learn/plastic-surgery-before-a-wedding | plastic surgery before a wedding]].
[[faq: Plastic surgery ke baad kitni chhutti leni chahiye? | Surgery ke hisaab se. Desk job ke liye kuch din se kuch hafte. Bhaari operation mein 4 se 6 hafte ya zyada. Surgeon tay karte hain.]]
[[faq: Kya office ka kaam ghar se ho sakta hai? | Kai logon mein haan, shuru ke hafton mein aadha din. Employer se poochhein.]]
[[faq: Gaadi chalane ke liye kitna intezaar karein? | Jab aap mudte waqt takleef mahsoos na karein aur dard ki dawai band ho. Surgeon se tarikh lein.]]
[[faq: Chhutti ka letter kaise banta hai? | Hospital ya surgeon se likhit patra maangein, jisme tarikhein aur seema ho. Operation ka naam likhna aapki marzi hai.]]
[[sources: General patient information on recovery times from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: every range above is a planning figure that the reviewer confirms or replaces.]]
`),
  },
  {
    ...base,
    slug: "how-scars-are-planned-and-cared-for",
    treatmentSlug: null,
    title: "How scars are planned and cared for after surgery",
    excerpt: "Where surgeons place cuts, why scars widen or darken, and how to care for a new scar: wound care, silicone, massage, sun cover and when to call.",
    minutes: 5,
    thumb: 3,
    body: lines(`
[[reviewer]]
Surgeons place cuts along natural creases, hairlines and borders where they can, and a scar fades from red or dark over months to a year or more. You can help by keeping the wound clean, protecting it from sun and following the surgeon's plan. Every operation leaves a scar, and none disappears. See the [[link: /plastic-surgery | plastic surgery hub]].
## Where the cut goes, and why
A surgeon looks for places where a scar hides: the fold under the breast, the groin crease, the line of the lower eyelid, the hairline, the back of the ear, inside the mouth or nose, and the line of a bikini. The cut is planned along the direction in which the skin naturally lies. Cuts against that direction widen more. Tension across a wound makes a scar wider, so surgeons release tissue below the skin to reduce pull.
## Why two people scar differently
- Skin tone. Skin that darkens easily can leave a darker scar, and some skin types form raised scars more often.
- Where the scar is. Chest, shoulders, upper back and earlobes are more likely to form raised scars. Eyelids and inside the mouth usually scar less.
- Tension. Areas that move or stretch, such as joints and the lower abdomen, scar wider.
- Infection, smoking and wound opening raise the chance of a poor scar.
- Family history and past scars give clues.
Tell your surgeon how your past scars behaved, and about any keloid in your family.
## The first days: wound care
Follow the instructions you are given. Typically:
- Keep the dressing dry and clean until the surgeon says otherwise.
- Wash your hands before touching a dressing, and ask a helper to do the same.
- Do not pick at scabs or pull at tape.
- Do not apply oils, turmeric, ghee, aloe, toothpaste or pharmacy creams to a fresh wound unless the surgeon names them.
- Note redness that spreads, a bad smell, pus or fever, and call.
## Weeks 2 to 6: stitches and early scar care
Stitches come out or dissolve. The scar is red, firm and sometimes itchy. Ask when to start gentle massage and silicone products. Many surgeons recommend a silicone sheet or gel once the wound has closed fully, and wearing it for weeks to months. Ask which brand type and how long.
## Sun and the scar
Sun darkens a young scar and can make it more visible for a long time. Cover the scar with clothing, a hat or a plaster that the surgeon allows, and use sunscreen as advised once the wound is closed. In summer in north India the sun is strong and the glare is high, so a scar on the face, neck or arm needs more care. Face scars are hardest to shield on a scooter.
## Months 2 to 12: the scar matures
A scar softens, flattens and fades slowly, and it may feel tight or itch on and off. Some scars become raised, wide or dark and may need injections, silicone, laser or a second operation. Surgeons often wait until the scar has matured before revising it. Read the post on [[link: /learn/scar-revision-questions-to-ask | scar types and revision]] if you are worried.
## Smoking and healing
Tobacco in any form reduces blood supply and increases scar problems. If you smoke, chew tobacco or use paan with tobacco, ask the surgeon for advice well before the operation.
## What you cannot control
Some scars are wide or raised despite perfect care. Surgeons cannot predict this for each person. A good surgeon tells you this at the consultation, shows you a plan and does not promise a result.
## When to call the surgeon
- A wound opening, pus, a bad smell or fever.
- Redness that spreads, a scar that becomes hard and tender or that grows quickly.
- Numbness or colour change in a hand, foot or finger beyond a scar.
## What to ask before surgery
- Where will each scar be, and how long will it be?
- How will it look in my usual clothes?
- What do you do if it widens or becomes raised?
- Which products, massage and sun care do you advise, and from when?
The [[link: /cost/scar-revision | scar revision cost page]] explains how treatment is priced. Read more in [[link: /learn/keloid-surgery | keloid surgery]] and in the recovery posts for [[link: /learn/arm-lift-recovery-timeline | arm lift]] and [[link: /learn/breast-lift-recovery-timeline | breast lift]].
[[faq: Scar kitne mahine mein halka padta hai? | Aksar kai mahine se saal bhar, aur kabhi zyada. Shuru mein laal ya kaala aur phir dheere dheere halka.]]
[[faq: Zakhm par haldi ya ghee laga sakte hain? | Taaza zakhm par surgeon ki ijazat ke bina nahi. Infection ka khatra hota hai.]]
[[faq: Silicone sheet kab lagayein? | Zakhm poori tarah bharne ke baad, surgeon ki salah se. Kitne hafte, woh bhi poochhein.]]
[[faq: Kya scar bilkul gayab ho sakta hai? | Nahi. Har operation ka nishaan rehta hai, par halka ho sakta hai.]]
[[sources: General patient information on scars and scar care from the American Academy of Dermatology, the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
];
