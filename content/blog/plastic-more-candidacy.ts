// SAMPLE CONTENT, PENDING SURGEON REVIEW. Candidacy and questions-to-ask posts for the plastic surgery pillars added in release 5.
// reviewerId "reviewer-plastic-surgeon" is an unassigned slot: no surgeon has reviewed these posts yet.
// See content/blog/README.md for the body markup.
//
// TODO-VERIFY (reviewer): every statement about who is a suitable candidate, how long surgeons usually want weight to be stable,
// how long a scar is left to mature, when a procedure may be repeated or staged, and which nerve, sinus or tissue effects are
// common must be confirmed by the plastic surgeon reviewer before production. Source lines name general patient-information
// publishers and need the exact pages opened and checked.
// NEEDS REAL DATA: none of these posts carries a price, a count or an outcome figure.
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

export const plasticMoreCandidacyPosts: BlogPost[] = [
  {
    ...base,
    slug: "arm-lift-candidacy-questions",
    treatmentSlug: "arm-lift",
    title: "Arm lift: five checks before you book a consultation",
    excerpt: "Five practical checks to run before an arm lift consultation: skin versus fat, stable weight, scar tolerance, sleeve habits and the questions to ask.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
An arm lift suits people whose main problem is loose skin that hangs from the upper arm, often after weight loss or with age. If fat is the problem, liposuction may be discussed instead. A surgeon examines you and decides. Our [[link: /arm-lift | arm lift guide]] covers the operation, and these five checks prepare you for the visit.
## Check 1: is it skin, fat or both?
Hold your arm out with the palm up. If a fold of loose skin sways when you wave, the skin is the issue. If the arm is thick but firm, fat may be the issue. Many arms have both. Liposuction removes fat and little skin. An arm lift removes skin and leaves a scar. A surgeon may combine them. The surgeon judges how much your skin can tighten by itself.
## Check 2: is your weight steady?
Surgeons often ask that weight has been stable for several months before surgery, and some ask for longer after bariatric surgery. A large weight change afterward alters the arm again. Ask your surgeon what they need for your case.
## Check 3: can you live with the scar?
An arm lift scar runs along the inner side of the arm, sometimes from the armpit to the elbow, and sometimes only part of the way. It is red at first and fades over months to a year. It is visible in sleeveless clothes, and it is rarely seen when your arms hang at your sides. Decide whether a longer scar for a bigger skin removal suits you. Ask to see a drawing of where yours would run.
## Check 4: what do you wear?
Many Indian women wear sleeveless blouses with sarees, and many men wear half-sleeve shirts. If you plan to wear sleeveless clothes in public, a visible scar is part of the decision. If you wear full sleeves, the scar is mostly private. Neither is a wrong answer. Think about weddings, the summer months and how you feel about the scar in photographs.
## Check 5: can you step back from lifting?
For weeks after surgery you cannot lift pans, buckets or children. If you work in a kitchen, carry stock or lift patients, ask what work you can do and what leave you need. Read the [[link: /learn/arm-lift-recovery-timeline | arm lift recovery timeline]] for the daily jobs.
## Questions to put to the surgeon
- How much skin will you remove, and where will the scar lie?
- Will you advise liposuction with it, and how does that change the plan?
- Which nerves are near the cut, and what numbness is common?
- Do I need drains, and for how many days?
- What happens if a scar widens or the wound opens?
- Can I see a drawing of the incision before I decide?
## Who may need to wait
- People whose weight is still changing.
- People who smoke or chew tobacco, since healing can suffer.
- People with certain medical conditions that the surgeon needs to assess, such as unstable blood pressure or diabetes that is not under control.
- People who are planning a pregnancy soon.
## What to bring
Bring a list of medicines, past operations and any lymph or arm swelling problems. Bring photographs of your weight history if you can. Note allergies, especially to tape, latex or antibiotics.
## The price
A quote depends on how much skin is removed, whether liposuction is added, the nights of stay and the facility. See the [[link: /cost/arm-lift | arm lift cost page]] to learn how the lines add up, and the [[link: /learn/body-contouring-after-weight-loss | body contouring after weight loss]] post if you have lost a lot of weight.
## Where to have the consultation
Book a visit with a plastic surgeon and ask who will perform the operation. Check the surgeon's registration on the public register before you pay anything. Ask whether the clinic has a hospital tie-up with overnight beds and what happens if you need to stay. Bring a family member who can hear the answers with you.
[[faq: Arm lift kin logon ke liye theek hota hai? | Un logon ke liye jinke upper arm ki dheeli skin latakti hai. Surgeon jaanch ke baad batate hain. Sirf charbi ho to liposuction par baat ho sakti hai.]]
[[faq: Wazan kitne time sthir hona chahiye? | Aksar kai mahine, bariatric surgery ke baad kabhi zyada. Surgeon aapke case ke hisaab se batate hain.]]
[[faq: Scar kitna dikhega? | Andar ki taraf lambi line hoti hai, shuru mein laal aur mahino mein halki. Sleeveless kapdon mein dikh sakti hai.]]
[[faq: Kya liposuction kaafi nahi hota? | Jab skin latakti ho to aksar nahi. Liposuction charbi hatata hai, skin kam. Surgeon jaanch karke batate hain.]]
[[sources: General patient information on arm lift (brachioplasty) from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "thigh-lift-who-is-a-candidate",
    treatmentSlug: "thigh-lift",
    title: "Thigh lift: four thigh problems and four answers",
    excerpt: "Who needs a thigh lift, who needs liposuction and who needs neither: four common thigh problems, the options for each and what a surgeon will check.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
A thigh lift removes loose skin, mostly from the inner thigh, and leaves a scar in the groin crease or down the inner leg. It is not a treatment for fat alone. A surgeon examines you and decides which of four common situations fits you. Our [[link: /thigh-lift | thigh lift guide]] explains the operation.
## Problem 1: loose skin after big weight loss
This is the classic case. Skin hangs in folds, often from the groin to the knee, and clothes rub it. Chafing, rash and the sweat in the fold are everyday problems in an Indian summer. A thigh lift removes the extra skin and tightens the thigh. The scar is long when the skin is loose, and some plans run down the inner thigh and some stay in the crease. The surgeon explains the options and their trade-offs.
## Problem 2: thick thighs with firm skin
If the skin is firm and the thigh is thick with fat, liposuction may be the first option. It leaves small scars and no long scar. A thigh lift does not suit this thigh, since the skin has nothing extra to remove. A surgeon may check whether the skin will tighten after liposuction.
## Problem 3: a mix of fat and loose skin
Many people have both. A surgeon may suggest liposuction with a limited lift, or two stages. The stages cost more time and leave more scars. Ask which one the plan favours and why. Ask also how the two parts of the quote add up, and compare with the [[link: /cost/thigh-lift | thigh lift cost page]].
## Problem 4: soft thighs after pregnancy or ageing
Mild looseness may not justify a long scar. Exercise, weight management and time are the first steps. A surgeon will tell you honestly if the benefit is small compared with the scar. A second opinion is reasonable.
## What the surgeon examines
- Skin quality: how much it springs back when pinched.
- Distribution of fat and the amount of loose skin.
- Your weight history and whether it is stable.
- Skin infections or rashes in the groin.
- Circulation, leg swelling and clots in the past.
## Questions to ask
- Where will the scar sit, and how far will it run?
- Will the scar be visible in a salwar, shorts or a swimsuit?
- What if the wound edge opens in the groin?
- How long will I need to avoid squatting and wide leg positions?
- Do you advise liposuction before, during or instead?
- What is the plan if my weight changes again?
## When to wait
Surgeons often wait for stable weight, healed skin and a period without a chest or skin infection. They often ask smokers to stop. Anyone with a history of blood clots, leg swelling or heart disease needs a full check.
## Indian daily life and the decision
Think about how you sit, the toilet you use and the clothes you wear. Squatting and cross-legged sitting are part of daily life, and a thigh lift limits them for weeks. Read the [[link: /learn/thigh-lift-recovery-timeline | thigh lift recovery timeline]] before you book, and note the leave you need from the [[link: /learn/how-long-to-take-leave-by-procedure | leave guide]].
## What a good consultation looks like
The surgeon examines you standing, shows you the scar plan on your body and explains what may go wrong. They do not promise a particular look. They give you time to ask. A clinic that pushes you to book the same day deserves a second opinion.
## Heat, skin folds and daily comfort
People with loose thigh skin often describe chafing when they walk in summer, rashes in the monsoon and difficulty finding trousers that fit at the waist and the thigh together. Write these problems down for the surgeon, because they show that the concern is more than appearance. A doctor can also treat the rash before surgery, and an infected skin fold is a reason to wait.
[[faq: Thigh lift kin logon ko chahiye? | Jin logon ki jaangh ki skin zyada dheeli ho, aksar wazan ghatne ke baad. Surgeon jaanch karke tay karta hai.]]
[[faq: Mota thigh ho to kya thigh lift hota hai? | Agar skin kasi hui ho to aksar liposuction par baat hoti hai. Thigh lift dheeli skin ke liye hota hai.]]
[[faq: Scar kahan banta hai? | Groin ki fold mein ya jaangh ke andar ki taraf neeche tak. Plan surgeon batate hain.]]
[[faq: Kitne din baithna aur jhukna mana hai? | Gehri baithak aur chaudi taangon wali position kai hafte mana. Surgeon se tarikh poochhein.]]
[[sources: General patient information on thigh lift from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "neck-lift-questions-to-ask",
    treatmentSlug: "neck-lift",
    title: "Neck lift: twelve questions for the consultation",
    excerpt: "Twelve questions for a neck lift consultation, grouped by diagnosis, plan, risk and aftercare, with a note on who is and is not a likely candidate.",
    minutes: 5,
    thumb: 3,
    body: lines(`
[[reviewer]]
A neck lift tightens loose neck skin and muscle bands and sharpens the line under the chin. It suits people with visible bands, sagging skin or a fold under the jaw, and a surgeon judges whether you do. Take these twelve questions to the visit. Our [[link: /neck-lift | neck lift guide]] covers the operation.
## Group A: what is wrong
1. Which part of my neck is the problem: fat under the chin, loose skin or visible muscle bands?
2. Is it mainly the neck, or does the jawline also need work?
3. Is my skin quality good enough for a neck lift to hold, or will it loosen again?
A surgeon pinches the skin, checks how the bands tighten when you tense the neck and looks at the jaw from the side. Fat alone may be treated with liposuction under the chin. Bands need muscle work. Loose skin needs skin removal.
## Group B: the plan
4. Which method are you suggesting: a limited cut under the chin, cuts behind the ears, or both?
5. Will you combine it with a facelift, and why or why not?
6. Will liposuction be part of the plan, and what does it add?
The cut usually sits under the chin and behind the ear. A neck lift alone often leaves a short scar, and a larger combined operation leaves longer ones. Compare the plans in the post on [[link: /learn/facelift-vs-neck-lift-vs-brow-lift | facelift, neck lift and brow lift]].
## Group C: risks and limits
7. What is the chance of numbness, and how long can it last?
8. Which nerve is near the cut, and what happens if it is weak for a while?
9. What do you do if blood collects under the skin?
Ask for the common risks in plain words. A collection of blood in the first day or two is the one that needs quick action. Nerve weakness to the lower lip is usually temporary, and the surgeon should explain the plan if it happens.
## Group D: aftercare and cost
10. How many nights, how many weeks of garment and how many days off?
11. Who answers if I have a problem at night?
12. What is in the quote, and what is extra?
The recovery is described in the [[link: /learn/neck-lift-recovery-timeline | neck lift recovery timeline]], and price lines on the [[link: /cost/neck-lift | neck lift cost page]].
## Who is a likely candidate
- Adults with visible bands, loose skin or a soft jawline.
- People who are in good general health and do not smoke.
- People whose goals match what the surgery can do.
## Who may be advised against or to wait
- People whose main problem is fat and whose skin is firm, who may do better with liposuction.
- People with uncontrolled blood pressure, bleeding disorders or heavy tobacco use.
- People with unrealistic goals, such as a teenage neck, or those who expect to match a photograph.
## Men and women, beards and hair
In men, the cuts may lie in places where facial hair grows, and the surgeon plans for this. Women with long hair can often hide the scar behind the ear. Ask where yours will sit, and what the hair does after surgery. If you have a beard or thinning hair, say so at the first visit.
## Consider a second opinion
A neck lift decision is not urgent. Visit two surgeons, and ask the same twelve questions at both. Compare the plan and the quote line by line. If one surgeon gives a clear drawing and a plain answer on risks, that is a good sign.
## What to bring
Bring a few photographs of your neck and jawline from earlier years, a list of medicines and any past facial or neck surgery notes. If you have had thread lifts, fillers or botulinum toxin, say when. Bring a relative who can listen with you, and write the answers down as you go.
[[faq: Neck lift kin logon ke liye hota hai? | Jinki gardan ki skin dheeli ho ya bands dikhte hon. Sirf charbi ho to liposuction par baat ho sakti hai.]]
[[faq: Cut kahan lagta hai? | Aksar thodi ke neeche aur kaan ke peeche. Surgeon plan dikhate hain.]]
[[faq: Kya neck lift facelift ke saath hota hai? | Kai baar haan, surgeon aapke chehre aur gardan dekhkar batate hain.]]
[[faq: Sunnpan kitne din rehta hai? | Kai hafte se mahine tak, dheere dheere kam hota hai. Surgeon se apne case ke baare mein poochhein.]]
[[sources: General patient information on neck lift from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "brow-lift-candidacy-and-methods",
    treatmentSlug: "brow-lift",
    title: "Brow lift methods compared, and who each one suits",
    excerpt: "Endoscopic, temporal, hairline and open brow lift compared in plain terms: where the cuts sit, who each suits and what to ask about hair and numbness.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
A brow lift raises sagging brows and smooths the forehead, and the method depends on your hairline, forehead height and how much lift you need. Four methods are common, and your surgeon picks among them after an examination. Our [[link: /brow-lift | brow lift guide]] covers the operation, and this post compares the methods.
## First, is a brow lift the right question?
Heavy upper eyelids may come from low brows, from loose eyelid skin or from both. If you fix the lids and leave the brows low, the lid can still look heavy, and if you lift brows that are already high, you may look surprised. Ask the surgeon to show you how your face changes when a finger lifts the brow. Many people need eyelid surgery and a brow lift, and a surgeon may stage them. See [[link: /blepharoplasty | eyelid surgery]] for the other side of this question.
## Method 1: endoscopic brow lift
Small cuts sit behind the hairline, and a camera and thin instruments release and move the brow. It often leaves several small scars hidden in hair and suits people with a normal or low hairline and a moderate lift. People with a very high forehead may need a different method. Recovery is often quicker than with an open lift.
## Method 2: temporal or lateral brow lift
Cuts above the temples lift mainly the outer brow. It suits people whose outer brow droops and whose forehead is fine. The lift is limited to the outer part, and it may not help a flat or heavy centre.
## Method 3: hairline or pretrichial brow lift
A cut along the front hairline allows the surgeon to lift the brow and to shorten a high forehead. It leaves a scar at the hairline, which can be hidden by hair for many people but is visible with a short style or a pulled-back hairstyle. People with a high forehead often consider it. People who want a very low scar line may not.
## Method 4: open or coronal brow lift
A cut runs from ear to ear across the top of the scalp, and the skin is lifted and trimmed. It gives a strong lift and is used less often now. It may leave numbness of the scalp and some hair loss along the scar. Men with thinning hair often avoid it because the scar shows.
## What a surgeon looks at
- Forehead height and hairline shape.
- Brow position, and whether one is lower than the other.
- Skin thickness and lines in the forehead.
- Hair density and any hair loss pattern, in men especially.
- Past facial surgery, botulinum toxin use and facial nerve function.
## Questions to ask
- Which method do you recommend for my face, and why not the others?
- Where will the scar sit, and will it show with my usual hairstyle?
- How much hair loss near the scar is possible, and how is it treated?
- How long will the forehead feel numb?
- Will you also advise eyelid surgery, and in what order?
- Can I see a drawing of the cuts on a photograph of me?
## Who may need to wait or reconsider
Surgeons ask patients to stop smoking, and to tell them about medicines that thin the blood. People with active scalp conditions or very thin hair may need another plan. A person who has a very low hairline may find a lift raises it further.
## Cost and recovery
A quote depends on the method, whether it is combined with another procedure, the stay and the surgeon. Read the [[link: /cost/brow-lift | brow lift cost page]] and the [[link: /learn/brow-lift-recovery-timeline | brow lift recovery timeline]] before you decide. The comparison in [[link: /learn/facelift-vs-neck-lift-vs-brow-lift | facelift, neck lift and brow lift]] shows where a brow lift sits among face procedures.
## Photographs and the mirror test
Stand in front of a mirror with your face relaxed and look straight ahead. Note where the brow sits compared with the bony ridge above the eye. Then look at an old photograph from some years ago. The surgeon will do something similar, with a gentle lift of the brow by hand, and may take photographs for planning.
[[faq: Brow lift ke kitne tareeke hote hain? | Mukhya taur par endoscopic, temple wala, hairline wala aur poora khula tareeka. Surgeon aapke maathe aur hairline dekhkar batate hain.]]
[[faq: Kya scar dikhai deta hai? | Aksar baalon mein chhup jaata hai, par hairline wale tareeke mein baal peeche karne par dikh sakta hai.]]
[[faq: Baal jhad sakte hain kya? | Cut ke paas kuch logon mein ho sakta hai. Surgeon se apne case ke baare mein poochhein.]]
[[faq: Brow lift aur eyelid surgery saath ho sakte hain? | Kai baar haan. Surgeon aapki jaanch ke baad tay karte hain aur kabhi alag alag karte hain.]]
[[sources: General patient information on brow lift from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "body-lift-candidacy-after-weight-loss",
    treatmentSlug: "body-lift",
    title: "Body lift readiness: weight, food, skin, mind and money",
    excerpt: "A readiness checklist for a body lift after major weight loss: stable weight, nutrition, skin, mental preparation, home help and the money questions.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
A body lift suits people with a lot of loose skin around the waist, buttocks and thighs after major weight loss, and who are healthy enough for a long operation. Surgeons look at weight, nutrition, skin, health and support before they agree. Our [[link: /body-lift | body lift guide]] describes the operation, and this checklist helps you prepare.
## Weight: steady for how long?
Surgeons often want weight to have been stable for some months, and after bariatric surgery they often wait until the weight loss has levelled. A body lift on a body that is still losing leaves new loose skin. If you are gaining weight, the result changes too. Ask your surgeon what steadiness they need for your case, and how it will be measured.
## Nutrition: what your blood tests say
Weight loss, especially after bariatric surgery, can leave you low in protein, iron, vitamin B12 and other nutrients. Low levels slow healing. Surgeons often ask for blood tests and may advise supplements before the operation. Do not start any on your own. A dietitian can help you plan meals, including vegetarian ones, with enough protein.
## Skin: how much and where
The surgeon examines how much skin hangs, where it sits and how loose it is. A lower body lift removes a band around the lower trunk, and an upper body lift treats the back and bra line. Some people need two stages. Ask which parts your plan treats and which it leaves. Ask also about scars: a body lift leaves a long scar around the body, and its position is planned to sit under underwear where possible.
## Health: the long anaesthetic
A body lift takes many hours. The anaesthetist assesses your heart, lungs, blood pressure, sugar and any bleeding risk. Past clots, sleep apnoea, thyroid disease and anaemia are all relevant. Bring every medicine and report. People with uncontrolled diabetes or high blood pressure may need treatment first.
## Habits: tobacco and alcohol
Smoking and chewing tobacco reduce healing and increase wound problems. Surgeons ask patients to stop well before surgery. Be honest about what you use, and ask for help to stop.
## Mind: what weight loss left behind
Many people feel proud and uneasy after major weight loss, and loose skin can bring a mixed response. A body lift will change the shape and will leave scars, and it will not erase the history. Think about what you expect. Some people find it helpful to speak with a counsellor, and some surgeons ask.
## Home: who will help
Plan for a longer stay, for drains and for weeks of help. Read the [[link: /learn/body-lift-recovery-timeline | body lift recovery timeline]], then write down who will do what for the first fortnight.
## Money: what to ask
- How many nights are in the quote, and what is an extra night?
- Are drains, garments, dressings and medicines included?
- Will a second stage be needed, and is it quoted separately?
- Is any part covered by insurance, and what do you need in writing?
Read the [[link: /cost/body-lift | body lift cost page]] and the post on [[link: /learn/body-contouring-after-weight-loss | body contouring after weight loss]].
## A checklist to take to the visit
- Weight history with dates, from the highest figure to the smallest.
- Blood tests, including haemoglobin, B12, ferritin and sugar, if done.
- A list of medicines and supplements.
- Past operations, including any weight-loss surgery notes.
- Photographs of how loose skin looks when you stand and bend.
## Bring a family member
A long operation changes family routines. Bring the person who will be your main helper to the consultation, so that the surgeon can explain drains, garments and limits to both of you. Ask them to note the answers, since a nervous patient forgets half of what is said.
[[faq: Body lift se pehle wazan kitne time sthir hona chahiye? | Aksar kai mahine. Bariatric surgery ke baad surgeon kabhi zyada intezaar karne ko kehte hain.]]
[[faq: Kaun si jaanch zaroori hoti hai? | Khoon ki jaanch jaise haemoglobin, B12 aur sugar, aur dil aur phephdon ki jaanch. Anaesthetist batate hain.]]
[[faq: Kya insurance kharcha deta hai? | Aksar sundarta ke liye nahi. Kuch medical wajah ho to policy padhkar likhit poochhein.]]
[[faq: Kya do operation lagte hain? | Kuch logon ko. Surgeon jaanch ke baad batate hain aur dono ka kharcha alag ho sakta hai.]]
[[sources: General patient information on body lift and body contouring after weight loss from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "scar-revision-questions-to-ask",
    treatmentSlug: "scar-revision",
    title: "Scar revision: what your scar type tells you",
    excerpt: "Raised, wide, pitted, tight and dark scars need different answers. A guide to scar types, the methods that fit each and the questions to ask a surgeon.",
    minutes: 5,
    thumb: 3,
    body: lines(`
[[reviewer]]
Scar revision begins with naming your scar, because a raised scar, a wide scar, a pitted scar and a tight scar need different methods. A surgeon examines the scar, asks how old it is and decides whether to wait, treat without cutting or operate. Our [[link: /scar-revision | scar revision guide]] explains the choices.
## Type 1: raised and thick, within the line of the wound
A hypertrophic scar rises above the skin but stays inside the original wound. It may soften with time, with silicone products, with steroid injections or with surgery. It often improves on its own over a year or more, and treatment may start earlier if it itches or tightens.
## Type 2: raised and spreading beyond the wound
A keloid grows past the original wound and can return after surgery, and it is common on the earlobe, chest, shoulders and upper back. It often needs a combination of treatments, and a surgeon will discuss the chance of return. Read our post on [[link: /learn/keloid-surgery | keloid surgery]]. Skin of colour is more likely to form keloids, and your family history matters.
## Type 3: wide and flat
A scar that spreads wide, such as after a C-section or a knee operation, is flat but stretched. Re-excision and a fresh closure may narrow it, though the new scar can also widen. Surgeons often wait until the old scar is mature.
## Type 4: pitted or sunken
Acne scars and chickenpox marks are depressions. Needling, laser or light treatment, small surgical lifts of the scar and fillers are possible options, and each has its own recovery. Often a mix works better than a single method.
## Type 5: tight scars that limit movement
A burn or a deep wound can leave a scar that pulls the skin, and it can limit the neck, elbow, hand or knee. Surgery may release the scar and add skin or rearrange tissue. Physiotherapy and splints may follow. These cases need a surgeon's plan and a long time frame.
## Type 6: dark or pale scars
A scar can become darker than the surrounding skin or paler. Dark marks from acne or a cut may fade with sun care and time. A surgeon or dermatologist can treat some, and others remain. In skin that darkens easily, treatments that injure the skin can add to the dark mark, so the plan is chosen with care.
## Questions to ask the surgeon
- What type of scar is this, and how old is it?
- Should I wait, and for how long, before treating it?
- Which methods suit my skin tone and my scar, and which do you avoid?
- What is the chance that the scar returns or turns darker?
- How many sessions or stages will it take?
- What will I do for sun cover and care?
- What improvement is realistic, and what will remain?
## Costs and time
A quote depends on the number of scars, the method and the number of sessions. Ask whether a price covers the whole course. See the [[link: /cost/scar-revision | scar revision cost page]], and read the [[link: /learn/scar-revision-recovery-timeline | scar revision recovery timeline]] for the aftercare.
## What to bring
Bring photographs of the scar at different dates, the operation or injury notes if you have them and a list of creams and treatments you have already used. Mention any scars that behaved differently, such as a past keloid.
## A note on expectations
Revision makes a scar less noticeable or less tight, and it does not remove it. Some people need more than one method over many months. A surgeon who says that plainly is worth your time.
## Scars from the body and from the face
A facial scar draws more attention and is often treated sooner. A scar on the back or shoulder is easier to cover, and may be left alone. A scar in a joint needs movement checks. Tell the surgeon which scars bother you most, and which you accept, so that the plan is built around your priorities.
[[faq: Scar revision kab karwana chahiye? | Aksar scar ke pakne ke baad, kai mahine se saal bhar. Surgeon scar dekhkar batate hain.]]
[[faq: Keloid aur hypertrophic scar mein kya farak hai? | Keloid zakhm ki seema se bahar badhta hai, hypertrophic seema ke andar rehta hai. Surgeon jaanch se batate hain.]]
[[faq: Kya dhoop se scar kaala hota hai? | Haan, nayi scar par dhoop se rang gehra ho sakta hai. Kapda aur surgeon ka bataya sunscreen.]]
[[faq: Kitni sittings lagti hain? | Scar aur method par nirbhar. Kuch ek mein, kuch kai mahino mein. Surgeon batate hain.]]
[[sources: General patient information on scar types and revision from the American Academy of Dermatology, the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "facelift-candidacy-questions",
    treatmentSlug: "facelift",
    title: "Facelift myths about age, skin and who qualifies",
    excerpt: "Seven common beliefs about facelift age, skin type, smoking, men and combined surgery checked against what a surgeon actually assesses.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
A facelift suits adults whose jowls, cheeks and neck have started to sag and who are healthy enough for surgery. There is no single age. A surgeon looks at skin, bone, fat, habits and goals, and decides. Our [[link: /facelift | facelift guide]] explains the operation, and these seven beliefs are worth checking first.
## Belief 1: there is a right age
Faces age at different rates, and sun, smoking, genes and weight all play a part. Someone in their forties may have loose skin, and someone in their sixties may have good tone. A surgeon assesses the face in front of them. Ask what they see and how it compares with their usual patient.
## Belief 2: a facelift changes how you look overall
A facelift mostly addresses the lower face and neck: jowls, cheek drop and loose neck skin. It does not usually change the forehead, the eyelids or the lines around the mouth. Those may need a brow lift, eyelid surgery or other treatment. See the comparison in [[link: /learn/facelift-vs-neck-lift-vs-brow-lift | facelift, neck lift and brow lift]].
## Belief 3: darker skin cannot have a facelift
Skin of colour can have a facelift, and the surgeon plans scars with care, since scars in darker skin may turn darker or raised. Ask the surgeon about their experience with your skin type and which scar care they use.
## Belief 4: smoking is a minor issue
Nicotine from cigarettes, bidis, gutkha, paan with tobacco and nicotine patches narrows blood vessels, and the skin edge can die after a facelift. Surgeons often ask people to stop for weeks before and after surgery, and some test for it. If you cannot stop, say so.
## Belief 5: men do not have facelifts
Men have them, and the plan differs. A beard grows on skin that is moved, and the surgeon has to place the cuts to keep the hair in a natural direction. Men bleed more in this area, and blood pressure control matters. Ask about shaving after surgery.
## Belief 6: surgery stops ageing
A facelift moves the clock back in appearance, though the face continues to age afterwards. Some changes last for years, and the time varies with skin, sun and weight. A surgeon should avoid promises about how long it lasts.
## Belief 7: one operation covers everything
A facelift is one part of a plan that may include a neck lift, a brow lift, eyelid surgery, fat transfer or skin treatments. A surgeon may stage them over months. Ask which parts you need, and which are optional.
## What a surgeon will assess
- Skin thickness, elasticity and sun damage.
- Where the fat has dropped and which structures sag.
- Your general health, medicines and past surgery.
- Your tobacco and alcohol use.
- Your goals, and how they fit the possible outcome.
## Questions to ask
- Which type of facelift do you advise for me, and why?
- What will be done to the neck, and will I need a neck lift too?
- Where will the cuts lie, and how will my hair and beard be placed?
- What are the main risks in my case?
- What leave should I plan, and what help at home?
Read the [[link: /learn/facelift-recovery-timeline | facelift recovery timeline]] to see the first weeks, and the [[link: /cost/facelift | facelift cost page]] to see how a quote is built.
## When to wait
Surgeons often ask people to wait if blood pressure is uncontrolled, if they use tobacco, if they are about to travel or if they have a big life event within weeks. Waiting a few months for a better time is common.
## Bring a relative and a list
Bring a family member who can hear the answers, and write your questions down. Ask the surgeon for a drawing of the cuts and a list of the main risks. Ask how many days you should plan to be indoors, and who should stay with you in the first week. Do not agree to a date on the first visit.
[[faq: Facelift ke liye koi sahi umar hoti hai? | Nahi. Surgeon aapke chehre ki skin aur dheelapan dekhkar tay karte hain.]]
[[faq: Kya saanwli ya gehri skin par facelift hota hai? | Haan, par scar ki dekhbhaal alag tarah se plan hoti hai. Surgeon se apne experience ke baare mein poochhein.]]
[[faq: Tambaku se kya dikkat hoti hai? | Skin ka khoon ka bahav kam hota hai aur kinare ki skin kharab ho sakti hai. Surgeon operation se pehle chhodne ko kehte hain.]]
[[faq: Kya purush bhi facelift karwa sakte hain? | Haan. Daadhi ke baalon ki disha ke hisaab se plan alag hota hai.]]
[[sources: General patient information on facelift from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "chin-augmentation-questions-to-ask",
    treatmentSlug: "chin-augmentation",
    title: "Chin augmentation: implant, bone or fat, and what to ask",
    excerpt: "Three ways to build a chin compared through the questions to ask about each, with notes on the dentist, the bite and the profile in India.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
A small or receding chin can be built with an implant, by moving the chin bone forward or by fat transfer. A surgeon examines your profile and bite and advises which suits you. Our [[link: /chin-augmentation | chin augmentation guide]] sets out the methods, and the questions below are for each of the three.
## Before the methods: a dentist's view
A weak-looking chin can come from the jaw, the bite or the teeth as well as from the chin bone. A dentist or an orthodontist can say whether a bite problem is the cause. A chin operation will not fix the bite. Many surgeons ask for dental records or an X-ray. Ask whether you should see an orthodontist first.
## Option 1: implant
A solid implant is placed in front of the chin bone through a cut under the chin or inside the lip. It can be a good fit for a mild to moderate lack of projection.
Ask:
- What is the implant made of, and how is it fixed in place?
- Which cut will you use, and where will the scar be?
- What happens if the implant shifts or becomes infected?
- Is an implant removable, and how?
- What follow-up do I need over the years?
A solid implant needs a record. Keep the type, size and date in a folder, and take a copy when you change cities.
## Option 2: bone movement (genioplasty)
The surgeon cuts the chin bone, slides it forward and fixes it with small plates or screws. It uses your own bone, and it can change the length of the chin as well as the projection. It is a bigger operation, with more swelling and a longer recovery.
Ask:
- Why do you advise a bone movement and not an implant?
- Which nerve is near the cut, and what numbness is common?
- Will plates or screws stay, and how will they be tracked?
- How long is the recovery, and what should I eat?
## Option 3: fat transfer
Fat is taken from another body area and placed in the chin. It adds a small amount of volume and is less precise, and some of the fat is absorbed. It suits people who want a small change.
Ask:
- How much of the fat do you expect to last?
- Will I need more than one session?
- Where will fat be taken from, and what are the scars?
## Questions about the face as a whole
- Is the chin the problem, or is it the nose, the jaw or the neck?
- Will a change in the chin make my nose look bigger or smaller?
- Do I need a second opinion on the plan as a whole?
Surgeons often look at the face in profile and in photographs, and they may suggest a computer image. These are conversations, not promises. Do not use a picture of another person as the goal.
## Habits and mouth care
If the cut is inside the mouth, tobacco, gutkha and paan slow healing and raise the chance of infection. Say what you use. Ask how to keep the mouth clean after surgery. Read the [[link: /learn/chin-augmentation-recovery-timeline | chin augmentation recovery timeline]] for the food and brushing plan.
## What about a V-line or a sharper jaw?
That is a different kind of surgery. This guide covers chin augmentation only. Ask your surgeon to describe each step of any procedure in full.
## Cost
A quote depends on the method, the material, the anaesthesia and the facility. See the [[link: /cost/chin-augmentation | chin augmentation cost page]], and the [[link: /learn/revision-rhinoplasty | revision rhinoplasty post]] if you also have nose questions.
## Profile photographs help
Take a side-on photograph of your face with the head level, in plain light, and one from the front. A surgeon studies the profile line from the forehead to the chin. A short, simple photograph from the side often says more than a long description, and it helps you see what the surgeon sees.
[[faq: Chin implant, bone ya fat, kaun sa chunein? | Surgeon aapki profile aur bite dekhkar batate hain. Teeno ke apne fayde aur sambhavit dikkatein hain.]]
[[faq: Kya dentist se milna zaroori hai? | Aksar madadgar. Bite ki samasya chin ke operation se theek nahi hoti. Surgeon dentist ki salah le sakte hain.]]
[[faq: Implant nikal sakte hain kya? | Aksar haan, par yeh ek chhota operation hota hai. Surgeon se pehle poochhein.]]
[[faq: Munh ke andar cut aur bahar cut mein kya farak hai? | Andar cut se chehre par nishaan nahi hota par munh ki safai zaroori hai. Bahar cut ka chhota nishaan dikhta hai.]]
[[sources: General patient information on chin augmentation and genioplasty from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "cheek-augmentation-questions-to-ask",
    treatmentSlug: "cheek-augmentation",
    title: "Cheek augmentation: questions before you bring a photo",
    excerpt: "What a surgeon looks at in your cheekbones, how implants and fat transfer differ, and the questions to ask before you bring a photo of someone else.",
    minutes: 5,
    thumb: 3,
    body: lines(`
[[reviewer]]
Cheek augmentation adds volume or projection to flat or hollow cheeks, with an implant or with fat transfer. A surgeon judges your bone, fat and skin and tells you what is realistic. Our [[link: /cheek-augmentation | cheek augmentation guide]] sets out the methods. These questions help you before you show a photograph.
## Start with your own face
Look at yourself in a mirror in natural light, with a plain face. Which area do you want to change: the cheekbone, the hollow under it or the area beside the nose? Note where the face looks flat from the front and from the side. Take a few pictures at the same angle. The surgeon uses them to see what you see.
## Why a photograph of someone else is a poor guide
Cheekbones are part of the skeleton. A shape on another face comes with that person's bone, skin thickness and smile. Show the surgeon the look in general terms and ask what is possible on your face. Be wary of a clinic that promises an exact copy of someone else's face.
## Implant or fat: the main questions
For an implant:
- What material, size and shape will you use, and why?
- Where will the cut be, inside the mouth or near the lower eyelid?
- What if it moves or one side sits higher?
- Is it removable, and what does removal involve?
For fat transfer:
- Where will the fat come from?
- How much fat will you place, and how much will remain?
- Will I need more than one session?
- Will the area feel lumpy, and for how long?
Fat transfer is a gentler change, and an implant is more defined and may need a more complex plan. Ask the surgeon to compare them for your face.
## Questions about risks and fixes
- Which nerves are near the cut, and what numbness is common?
- What are the risks of infection and of a collection of blood?
- What do you do if I am unhappy with the result, and when can a correction be done?
- Who sees me at night if there is a problem?
## Questions about the rest of the face
- Does my face need a different step first, such as a brow lift or a facelift?
- If my cheeks are hollow from weight loss, will weight regain change the plan?
- Is the issue in my cheeks or under my eyes?
Cheek volume is linked with the lower eyelid and the mid-face, and a surgeon may advise a combined plan. Read the post on [[link: /learn/facelift-vs-neck-lift-vs-brow-lift | facelift, neck lift and brow lift]] if you are weighing broader options.
## Who may need to wait
People with active sinus infections, dental infections or skin disease near the cut need treatment first. People who smoke or use tobacco in any form are asked to stop. Anyone with a history of keloids should say so, since it affects scar planning.
## Recovery and cost
Read the [[link: /learn/cheek-augmentation-recovery-timeline | cheek augmentation recovery timeline]] for the first weeks, and the [[link: /cost/cheek-augmentation | cheek augmentation cost page]] for how a quote is built.
## A note on non-surgical options
Some clinics sell injectable fillers for cheeks. They are a different treatment with different risks, and they are not covered here. A surgeon should be able to explain the difference.
## Fix the order of the questions
Bring your list and ask them in order: diagnosis, plan, risks, recovery, cost. If the surgeon moves straight to a price before explaining the plan, ask them to go back. A written plan with the method, the cuts, the material and the follow-up is worth asking for before any advance payment.
Ask also how long the surgeon has done this operation, and how many of your kind of face they plan for in a month. Do not ask for a number to compare clinics. Ask how they plan, and how they decide when to stop.
[[faq: Cheek augmentation mein kya hota hai? | Gaalon mein implant ya apni charbi se volume badhaya jaata hai. Surgeon aapki haddi aur skin dekhkar tay karte hain.]]
[[faq: Kisi aur ki tasveer dikhana theek hai kya? | Aam taur par nahi. Chehra apna hota hai. Surgeon se poochhein ki aapke chehre par kya sambhav hai.]]
[[faq: Implant aur fat transfer mein kaun sa theek hai? | Surgeon batate hain. Implant zyada tay shape deta hai, fat halka badlav deta hai aur kuch hissa jaa sakta hai.]]
[[faq: Kya sinus ki dikkat ho to ho sakta hai? | Pehle sinus ka ilaj hona chahiye. Surgeon aur ENT doctor tay karte hain.]]
[[sources: General patient information on cheek implants and fat transfer from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "breast-lift-or-implant-questions",
    treatmentSlug: "breast-lift",
    title: "Breast lift or implant: start with what bothers you",
    excerpt: "Sagging position and lost volume are different problems. A guide to deciding between a breast lift, an implant or both, with questions for the surgeon.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
A breast lift moves the breast and nipple higher and removes extra skin, and an implant adds volume. Which you need depends on what bothers you: position, size or both. A surgeon examines you standing and decides. Our [[link: /breast-lift | breast lift guide]] explains the lift, and the [[link: /breast-augmentation | breast augmentation guide]] explains implants.
## Position problem, volume fine
The breast hangs low, and the nipple points down. Size feels right. A lift is the usual answer. The surgeon measures where the nipple sits against the breast fold and how much skin there is.
## Volume problem, position fine
The breast has lost fullness but sits high. An implant or fat transfer may be discussed. A lift is not the first choice, since it would add scars for no benefit.
## Both problems
After pregnancy or weight loss, breasts often lose volume and drop. A lift with an implant is common to discuss. It is a bigger operation, and some surgeons divide it into two steps. Ask why they advise one step or two.
## Questions about the lift
- Where will the scars sit: around the areola, down the breast, along the fold, or all three?
- How high will the nipple move, and how is its blood supply kept?
- How much feeling in the nipple may be lost?
- Will breastfeeding be possible later?
- How long does the shape last, and what changes it?
## Questions about the implant, if one is advised
- What type, size and position of implant do you advise for my frame?
- Will the implant make my breast look top-heavy?
- What are the check-ups and the long-term plan?
- Which records will I be given?
We do not name any implant maker here. Ask the surgeon to give you the details in writing.
## What the surgeon examines
- Breast size, shape and skin quality.
- Nipple position relative to the fold.
- Any lumps, past breast surgery and family history of breast disease.
- Your weight history and plans for pregnancy.
- Tobacco use, medicines and general health.
Some surgeons advise a breast examination or a scan before surgery, and they may ask about breast cancer risk. Follow their advice.
## Pregnancy and weight: the timing
A future pregnancy can stretch the breast again and alter the result. Surgeons often advise finishing childbearing first, and having stable weight for a while. If you plan more children soon, ask what the surgeon recommends. If you are breastfeeding, most surgeons wait until it is over and the breast has returned to its usual size.
## Daily life and the calendar
A breast lift needs a surgical bra for weeks, no heavy lifting and no underwire for months. Read the [[link: /learn/breast-lift-recovery-timeline | breast lift recovery timeline]] and plan around weddings and festivals. Ask what blouse and saree plans are realistic.
## Cost
A lift alone, a lift with an implant and a lift with other surgery are priced differently. See the [[link: /cost/breast-lift | breast lift cost page]] for the lines to compare, and read [[link: /learn/breast-implant-vs-fat-transfer | breast implant or fat transfer]] if volume is part of your question.
## A good consultation
The surgeon shows you scar drawings, explains risks and gives you time. They do not promise a size or a shape. A visit that ends in a hard sell is a reason to get a second opinion.
## Photographs, bras and what you wear
Bring a photograph of yourself standing, front and side, and tell the surgeon which bra size you wear and which clothes you want to wear after surgery. Say whether you wear sarees, kurtas, western clothes or all three. A surgeon who knows your day-to-day clothes can plan the scars and the size to suit you.
If you have a family history of breast disease, tell the surgeon at the first visit, and ask whether an imaging check is advised before surgery. Keep the report in your folder with the operation notes, since you will want it again at later check-ups.
[[faq: Breast lift aur implant mein kya farak hai? | Lift breast ki jagah oopar karta hai aur skin hatata hai. Implant volume badhata hai. Dono saath bhi ho sakte hain.]]
[[faq: Kya breast lift ke baad doodh pila sakti hoon? | Kai baar sambhav hai, par surgeon se apne plan ke baare mein poochhein.]]
[[faq: Scar kahan banta hai? | Areola ke chaaron taraf, neeche seedhi line mein ya fold mein. Surgeon batate hain kaun sa aapke liye hai.]]
[[faq: Pregnancy se pehle ya baad mein karwana chahiye? | Aksar parivar poora hone ke baad. Surgeon se apne plan ke baare mein baat karein.]]
[[sources: General patient information on breast lift and implants from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "mommy-makeover-questions-on-staging",
    treatmentSlug: "mommy-makeover",
    title: "Mommy makeover: which parts, what order, where to stop",
    excerpt: "A numbered list of questions about which operations to combine, in what order, how long the anaesthetic may run and when two stages are wiser than one.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
A mommy makeover is a plan that may combine a tummy tuck, a breast procedure and sometimes liposuction, and the main question is how much to do at once. A surgeon decides on your health, your goals and the time in theatre. Our [[link: /mommy-makeover | mommy makeover guide]] describes the usual parts, and this post is a list of questions on staging.
## 1. Which parts do I actually want?
Write the list yourself before the visit: tummy, breasts, waist, thighs, scars from caesarean section. Mark each as a must, a want or a maybe. The surgeon often suggests a few things you had not thought of, and some you can leave out. A long list makes a long operation.
## 2. Which parts belong together?
Some procedures share a recovery position, such as a tummy tuck and liposuction of the flanks, and others pull in opposite ways, such as a breast operation that needs arm movement and a tummy tuck that needs you to stay bent. Ask the surgeon how they decide which parts to combine. The post on [[link: /learn/which-plastic-surgeries-can-be-combined | which plastic surgeries can be combined]] gives general principles.
## 3. How long will I be under anaesthesia?
Long operations raise the chance of blood clots, fluid loss and fatigue. Ask for an estimate in hours for your plan, and ask where the surgeon draws a line. Some surgeons set an upper limit for one session. Ask what that limit is in your case and why.
## 4. Who is the anaesthetist, and what do they assess?
Ask for a fitness check that covers your heart, your haemoglobin, thyroid and sugar. A woman who had a C-section or a complicated delivery should bring the records. Ask who stays with you after surgery, and where you are monitored.
## 5. Is one stage or two stages better for me?
Two stages mean two leave periods, two anaesthetics and often two quotes, but each recovery is easier. One stage means one recovery and a longer operation. A surgeon may prefer two stages if your health, weight or the number of procedures calls for it.
## 6. When is the right time after my last delivery?
Many surgeons ask for several months after delivery and after breastfeeding ends, and for weight to be stable. Bring your delivery summary, and read our post on [[link: /learn/tummy-tuck-after-c-section | tummy tuck after a C-section]].
## 7. Do I plan more children?
A later pregnancy can stretch the tummy and breasts again. Surgeons often advise finishing childbearing first. If you want more children, ask what they recommend.
## 8. What are the main risks of a combined operation?
The usual risks of each part apply, and combining parts adds to the total time and the chance of some problems. Ask for each in plain words, and ask what you can do to lower them, such as stopping tobacco and walking early.
## 9. What will recovery with children look like?
Read the [[link: /learn/mommy-makeover-recovery-with-children | mommy makeover recovery with children at home]] and put names against the roster for each part of the day.
## 10. What does the quote cover?
Ask for a line for each procedure, for the nights, the garments, the drains and the follow-up. Ask what happens to the price if a second stage is needed, and whether a revision is included. See the [[link: /cost/mommy-makeover | mommy makeover cost page]].
## 11. What would make you postpone?
A good surgeon names conditions: uncontrolled blood pressure, anaemia, recent weight change, a cold or fever, tobacco use. Ask which of them applies to you.
## 12. Can I have a second opinion?
Yes. Ask two surgeons the same questions and compare the answers.
## A note on honesty with yourself
A mommy makeover is easy to want and hard to schedule. Use the questions above to decide with the facts on the table. If you cannot answer questions three to five yet, wait for the second consultation.
Take a relative with you to the second visit, and ask the surgeon to explain the order of the operations in plain words and on a drawing.
[[faq: Mommy makeover mein kya kya shamil hota hai? | Aksar tummy tuck, breast ka koi operation aur kabhi liposuction. Aap aur surgeon milkar tay karte hain.]]
[[faq: Kya sab ek saath karwana zaroori hai? | Nahi. Kai baar do charan behtar hote hain. Surgeon aapki sehat dekhkar tay karte hain.]]
[[faq: Anaesthesia kitni der chalegi? | Plan par nirbhar. Surgeon se ghanton ka andaaza aur apni seema poochhein.]]
[[faq: Delivery ke kitne baad? | Aksar kai mahine, breastfeeding khatam hone aur wazan sthir hone ke baad. Surgeon batate hain.]]
[[sources: General patient information on combined body and breast surgery from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "earlobe-repair-questions-to-ask",
    treatmentSlug: "earlobe-repair",
    title: "Earlobe repair: torn, stretched or keloid, and what to ask",
    excerpt: "Torn, stretched and keloid earlobes need different plans. Questions for the surgeon, notes on heavy earrings and when re-piercing may be considered.",
    minutes: 4,
    thumb: 3,
    body: lines(`
[[reviewer]]
Earlobe repair treats a torn lobe, a stretched hole or a scarred lobe, and the plan depends on which you have. A surgeon examines the ear and advises on the repair and on whether re-piercing is wise. Our [[link: /earlobe-repair | earlobe repair guide]] explains the operation, and this post lists the questions to ask.
## Case 1: a torn lobe
A heavy earring, a sharp pull or a baby's grab can split the lobe through the hole. The repair trims the edges and stitches the lobe in layers. It is often done under local anaesthesia. Ask:
- Can the repair be done in one visit, and with which anaesthesia?
- Where will the scar be, and will it show when I tie my hair?
- How long before I can wear an earring in that ear?
- If I want to pierce again, where and when?
## Case 2: a stretched hole
Years of heavy earrings, large jhumkas or gauges can enlarge the hole until it hangs as a loop. The surgeon can reduce the opening and close the slit. Ask:
- How much of the stretching can be repaired?
- Will the lobe look smaller or shorter afterward?
- Are there limits if I wear heavy earrings again?
## Case 3: a keloid or a thick scar on the lobe
A piercing can leave a firm, raised scar that grows beyond the hole. It is common in people with a tendency to keloids. A repair for a torn lobe is simple, and a keloid needs a different plan, with injections, pressure, silicone or surgery and sometimes a combination. The chance of return is real. Read our post on [[link: /learn/keloid-surgery | keloid surgery]]. Ask:
- Is this a keloid, and how do you know?
- What is the chance of it returning, and what do you do to lower it?
- Will I need injections after surgery, and how many?
- Is it wise to pierce again?
## Questions for any lobe
- Who will operate, and where is the repair done?
- What are the risks, such as infection, notching, a lumpy scar or a lobe that heals unevenly?
- What follow-up do I need?
- What is the cost, and is a second repair included if the first one needs a touch-up?
## Heavy earrings and family customs
Gold earrings and jhumkas are part of weddings, festivals and daily wear in many families. A torn lobe can be the loss of a family habit as well as an earring. Ask the surgeon how to wear earrings in future. Light studs, clip-ons and ear cuffs spread the weight. A jhumka with a hook on the ear is easier on the lobe than a weight hung from the hole. Do not wear heavy earrings to sleep.
## Children
A child may tear a lobe when an earring catches on hair, a towel or a toy. The surgeon decides how to handle consent and anaesthesia, with the parents. Ask about options for the child and about the right age to pierce again, if at all. Ask the family doctor about studs with secure backs.
## Timing
A torn lobe is often repaired once it has healed over and is no longer tender. A fresh tear may be treated first with a short-term plan. Ask the surgeon when to come in and whether you should keep any earring out.
## Recovery and cost
The first weeks are easy, but the scar and the wait for re-piercing take months. Read the [[link: /learn/earlobe-repair-recovery-timeline | earlobe repair recovery timeline]] for the steps. See the [[link: /cost/earlobe-repair | earlobe repair cost page]] to see how a quote is built.
## What to bring
Bring the earrings you usually wear, so the surgeon can see their weight. Bring any past reports on keloids or scar treatment, and tell the surgeon about any metal allergy. A photograph of the lobe before it tore helps the surgeon plan the shape.
[[faq: Fati hui earlobe kaise theek hoti hai? | Kinare kaatkar parton mein tanke lagaye jaate hain, aksar local anaesthesia mein. Surgeon batate hain.]]
[[faq: Keloid wali earlobe ka operation kaisa hota hai? | Alag yojna hoti hai, jisme injection, dabav ya operation shamil ho sakte hain. Keloid dobara aa sakta hai.]]
[[faq: Dobara kaan chhidwa sakte hain kya? | Kai surgeon kuch mahine rukne aur kabhi nayi jagah chhidwane ko kehte hain. Surgeon se poochhein.]]
[[faq: Bhaari jhumka pehen sakte hain kya? | Bhaari earring phir se fatne ka khatra badhate hain. Halke ya clip-on earring behtar rehte hain.]]
[[sources: General patient information on torn and stretched earlobe repair from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
];
