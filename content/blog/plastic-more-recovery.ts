// SAMPLE CONTENT, PENDING SURGEON REVIEW. Recovery timeline posts for the plastic surgery pillars added in release 5.
// reviewerId "reviewer-plastic-surgeon" is an unassigned slot: no surgeon has reviewed these posts yet.
// See content/blog/README.md for the body markup.
//
// TODO-VERIFY (reviewer): every day and week range, lifting limit, garment period, drain day, driving date, desk-work date and
// time-to-re-piercing or time-to-implant-position statement below is a general planning range, not a promise. The plastic
// surgeon reviewer must confirm or change each one before production. Source lines name general patient-information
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

export const plasticMoreRecoveryPosts: BlogPost[] = [
  {
    ...base,
    slug: "arm-lift-recovery-timeline",
    treatmentSlug: "arm-lift",
    title: "Arm lift recovery: what you can do and when",
    excerpt: "An arm lift recovery guide built around daily jobs: bathing, cooking, hair, driving, laundry and sleeves, with sample week ranges for India.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
Most people rest for about a week after an arm lift, wear a sleeve for several weeks and avoid lifting or reaching overhead until the surgeon allows it. Desk work often returns in one to two weeks. Your surgeon sets the dates. The operation is explained in our [[link: /arm-lift | arm lift guide]].
## Why arms are slow to recover
The arm is used for almost every task, and the scar runs along the inner side where skin rubs against the body. Swelling collects in the forearm and hand in the first weeks, and movement at the shoulder pulls on the wound. That is why the plan below follows daily jobs and not calendar weeks alone.
## Bathing and dressing
- In the first days, expect help with a bath, a front-opening top and a bra that does not need raised arms.
- A sponge wash is common until the surgeon allows a shower. Ask how to keep a sleeve and dressings dry.
- Choose loose kurtas with wide sleeves or shirts that open at the front. A tight blouse with a back hook is a problem for weeks.
## Cooking, laundry and the kitchen
Lifting a pressure cooker, a full kadhai or a bucket of wet clothes pulls on the wound. Most surgeons set a weight limit in kilos for the first month, and you should ask for yours. In a joint family, one person can take over the heavy work. If you live alone, ask a helper to come for a few weeks and set the pay in advance.
- Stirring on a gas stove at waist height is usually easier than reaching to a high shelf.
- Keep dal, oil and spices at counter height before the date.
## Hair care and the head
Raising both arms to tie or oil hair is hard in week one. Plan a simple hairstyle, ask for a family member to help with oiling and washing, and ask when overhead movement is allowed.
## Sleeping and swelling
Sleep on your back with the arms on pillows slightly above heart level, for several nights or longer. Squeezing a soft ball or moving the fingers helps some people with swelling. Ask the nurse which exercises are allowed.
## Driving, scooters and the commute
A car needs both arms on the wheel. Surgeons often advise waiting until you can turn the wheel fully without pain and have stopped strong painkillers. A scooter handle needs steady arm strength and a sudden brake pulls on the wound, so ask for a later date.
## Week ranges
- Days 1 to 3: hospital or day-care discharge, a sleeve, possibly a drain.
- Week 1: rest, short walks, no lifting.
- Weeks 2 to 3: stitches may be removed or dissolve, desk work often resumes.
- Weeks 4 to 6: light daily tasks, lifting limit still in place.
- Weeks 6 to 12: exercise returns in steps, and the scar stays red or dark for months.
## Sleeves, blouses and what to tell the tailor
Plan new sleeve widths after the swelling settles, usually after a few months, and not before. A blouse stitched to the swollen arm will not fit later. If a wedding or festival is close, order the outfit with extra seam allowance and ask the tailor to wait for the final fitting. Bangles slide over a swollen hand with difficulty, so ask when you may wear them again, and remove rings and bangles before the operation.
## When to call the surgeon
- Fever, spreading redness or a bad smell from a wound.
- A hand that becomes cold, pale or very swollen, or numbness that is getting worse.
- Bleeding that soaks the dressing or one arm that swells much more than the other.
Read the [[link: /cost/arm-lift | arm lift cost page]] for how the quote is built. For leave planning see the [[link: /learn/surgery-leave-planner | leave planner]], and for scar care the [[link: /learn/how-scars-are-planned-and-cared-for | scar planning guide]].
[[faq: Arm lift ke baad kitne din aaram karna padta hai? | Aam taur par ek hafte ghar par aaram, aur office ka kaam 1 se 2 hafte mein. Yeh surgeon tay karta hai.]]
[[faq: Arm lift ke baad sleeve kitne din pehenni hoti hai? | Aksar kai hafte, din raat. Surgeon batate hain kitne hafte aur kab utaarni hai.]]
[[faq: Kya main khana bana sakti hoon? | Halka kaam jaise kam samaan hilana kuch dino mein ho sakta hai. Bhaari bartan aur kadhai uthana kai hafte baad.]]
[[faq: Gaadi kab chala sakti hoon? | Jab aap steering ko poora ghuma sakein aur tez dard ki dawai band ho. Surgeon se tarikh poochhein.]]
[[sources: General patient information on brachioplasty from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "thigh-lift-recovery-timeline",
    treatmentSlug: "thigh-lift",
    title: "Thigh lift recovery: sitting, squatting and walking",
    excerpt: "How recovery after a thigh lift works for Indian homes: floor sitting, squat toilets, stairs, heat and groin wound care, with sample week ranges.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
After a thigh lift, expect to walk short distances within a day, to avoid deep bending and wide leg positions for weeks, and to wear a compression garment. Desk work often returns in two to three weeks. A squat toilet and floor sitting are the usual obstacles in India. See the [[link: /thigh-lift | thigh lift guide]] for the operation.
## The three positions that matter
Surgeons judge a thigh lift recovery by how you sit, squat and walk. The scar lies in the groin crease or along the inner thigh, and every wide step or deep bend pulls on it. Plan around these three positions before you plan around dates.
## Walking and stairs
- Take short, narrow steps for the first days. A long stride pulls on the wound.
- Walk every few hours at home, with a helper nearby on the first day.
- Count the stairs at home. A walk-up flat needs a plan for discharge day and for each review.
## The squat toilet and floor sitting
An Indian-style toilet needs a deep squat with wide knees, which is the position to avoid. Many patients use a commode seat or a raised toilet seat for several weeks. Ask the nurse which type is acceptable. A plastic stool placed over the squat pan is an option some families use, but ask your surgeon first.
Floor sitting for meals, puja or family functions has the same problem. A low chair or a cushioned sofa is easier for the first weeks. Cross-legged sitting returns in steps.
## Heat, sweat and the groin crease
The groin is warm and damp, and moisture on a wound slows healing and can lead to a small opening of the scar. In summer, ask about a cotton layer under the garment, how to dry the skin after bathing and what powder or cream, if any, is allowed. A dressing that gets wet in a monsoon needs a call to the ward.
## Clothes
Loose salwars, kurtas and lungis are easier than tight jeans. A drawstring or a waistband that presses on the groin can irritate a wound. Women who wear a saree should ask how to tuck the petticoat so that the cord does not press.
## Sleeping
Many people sleep on their back with a pillow under the knees. Side sleeping with a pillow between the knees may be allowed later. Ask for your plan.
## Week ranges
- Days 1 to 3: discharge with drains or a garment, help for the first walk.
- Week 1: rest, short walks, swelling and bruising.
- Weeks 2 to 3: desk work, drain removal if one was used, stitch checks.
- Weeks 4 to 6: longer walks, limited bending, no deep squat.
- Weeks 6 to 12: exercise returns in steps. Swelling can last for months.
## Vehicles, travel and the first review
A car seat is low, and getting in and out needs a wide leg swing. Choose a higher seat, such as an SUV or a van, for the first review if you can. A two-wheeler needs a wide leg to mount and is not suitable for weeks. If you must take a train, ask for a lower berth and a seat with leg room, and ask your surgeon how long you can sit without a break. Long sitting raises the chance of leg clots.
## When to call the surgeon
- A wound that opens, leaks or smells.
- One leg that swells much more than the other, or calf pain.
- Fever or redness that spreads.
Compare quotes using the [[link: /cost/thigh-lift | thigh lift cost page]]. For the home setup that suits most surgeries, read [[link: /learn/what-to-pack-for-a-hospital-stay | what to pack for a hospital stay]], and for leave dates see [[link: /learn/surgery-leave-planner | the leave planner]].
[[faq: Thigh lift ke baad Indian toilet kab use kar sakte hain? | Gehri baithak kai hafte tak mana hoti hai. Tab tak commode seat ya raised seat. Surgeon se tarikh poochhein.]]
[[faq: Zameen par baithkar khana kab shuru kar sakte hain? | Pehle kuch hafte kursi ya sofa par. Phir dheere dheere, surgeon ki ijazat se.]]
[[faq: Garmi mein groin ka zakhm kaise sookha rakhein? | Cotton ki parat, saaf dhulai ke baad poora sookhna, aur nurse ki di hui salah. Geela dressing ho to ward ko phone karein.]]
[[faq: Kitne din baad kaam par ja sakte hain? | Desk ka kaam aksar 2 se 3 hafte mein. Surgeon tay karta hai.]]
[[sources: General patient information on thigh lift from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "neck-lift-recovery-timeline",
    treatmentSlug: "neck-lift",
    title: "Neck lift recovery: the first two weeks, hour by hour",
    excerpt: "A neck lift recovery guide written as a day: morning, afternoon and night routines in the first fortnight, with garment, sleep and hair advice for India.",
    minutes: 5,
    thumb: 3,
    body: lines(`
[[reviewer]]
After a neck lift you usually wear a chin strap garment day and night at first, sleep with your head raised and avoid turning sharply for a few weeks. Social life often resumes in two to three weeks. Your surgeon sets the dates. See the [[link: /neck-lift | neck lift guide]] for the operation itself.
## The first morning
You wake with a tight, numb neck and a garment around the chin and ears. A nurse checks the dressing, any drain and the colour of the skin. Ask when you can look at the area. Many people feel worse when they first see swelling and bruising, and it helps to know that this is the usual picture on day one.
## Mornings at home
- Sit up slowly. Roll to your side and push up with your arms, since lifting the head from the pillow pulls the neck.
- Brush your teeth with the head level. Ask whether you may wash the face and how to keep the dressing dry.
- Eat soft food at first. Chewing is usually fine, but a large bite stretches the area under the chin.
Men should ask when a razor can go near the chin and neck, since numb skin cuts easily.
## Afternoons: walking and rest
Short walks inside the house help circulation. Avoid bending to pick things from the floor, because a bent neck and a head below heart level increase swelling. Keep your head high when you sit. A reclining chair or a pile of pillows makes the afternoon rest easier.
## Evenings and screens
Looking down at a phone strains the neck and bunches the skin under the chin. Hold the phone at eye level. Television in the evening is easier than reading in bed.
## Nights
Sleep on your back with two or three pillows, or in a recliner, for the first week or more. Turning in your sleep is the problem, so a travel pillow around the back of the neck helps some people. The garment stays on at night unless the surgeon says otherwise.
## Hair, hairdressers and collars
- Incisions often sit behind the ears and into the hairline. Ask when you can wash your hair and who can do it.
- Hair dye, henna and oiling near the wound wait until the surgeon allows.
- A high collar, a tight dupatta or a scarf presses on the area. Choose soft open necklines for the first weeks.
## Two-week ranges
- Days 1 to 3: garment, drain in some plans, help with washing.
- Days 4 to 7: drain out, stitches checked, walks.
- Week 2: bruising fades to yellow, desk work may resume from home.
- Weeks 3 to 6: swelling gradually settles, turning the head is easier.
- Months 2 to 6: numbness and tightness ease at different rates.
## Planning the calendar
A neck lift swelling can last for weeks, and some tightness for months, so a wedding, an interview or a family photograph a few weeks later is a risk. Many surgeons advise a gap of several months before an important event. Plan the date with an eye on your calendar, and keep a spare week in case your recovery is slower than the average. A relative who stays for the first three nights is often more useful than a nurse you meet on discharge day.
## When to call the surgeon
- One side of the neck swelling quickly, becoming tense or very painful.
- Difficulty breathing or swallowing (go to emergency care straight away).
- Fever, spreading redness or a wound that opens.
For price lines read the [[link: /cost/neck-lift | neck lift cost page]]. If you are weighing it against other face procedures, see [[link: /learn/facelift-vs-neck-lift-vs-brow-lift | facelift, neck lift and brow lift compared]], and for general scar care see [[link: /learn/how-scars-are-planned-and-cared-for | scar planning]].
[[faq: Neck lift ke baad sar ko kitna oopar rakhna padta hai? | Aksar pehle hafte ya usse zyada, 2 se 3 takiye lagakar ya recliner par. Surgeon batate hain.]]
[[faq: Garment raat ko bhi pehenna hota hai? | Haan, shuru mein din raat. Kitne din, yeh surgeon tay karte hain.]]
[[faq: Baal kab dho sakte hain? | Surgeon ki ijazat ke baad, aksar pehle review ke baad. Kisi se madad lein.]]
[[faq: Gardan sunn kyun lagti hai? | Chhote nerves ko chot lagti hai aur sunnpan kai mahine rah sakta hai. Dheere dheere kam hota hai.]]
[[sources: General patient information on neck lift from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "brow-lift-recovery-timeline",
    treatmentSlug: "brow-lift",
    title: "Brow lift recovery: numbness, itch, hair and turbans",
    excerpt: "What brow lift recovery feels like: forehead numbness, itching, hair washing, headwear such as turbans and caps, and the bindi question, with ranges.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
After a brow lift the forehead is swollen and numb for weeks, the scalp itches, and bruising often drifts down to the eyelids. Most people rest at home for about a week and return to social life in two to three weeks. Your surgeon sets the dates. The operation is described in our [[link: /brow-lift | brow lift guide]].
## Numbness comes first, then itch
A brow lift moves tissue near the nerves of the forehead and scalp. The skin behind the hairline often feels numb or tight, and as feeling returns it can itch or tingle. This phase can last for months. It is a common part of recovery, and scratching a healing wound is not allowed, so ask the nurse what you may use for itch.
## What the bruises do
Bruising may spread to the upper eyelids and the sides of the face, and swelling can make the eyes look puffy. It tends to peak in the first days and then fade over two weeks or more. Cold packs in the first days help some people, and your surgeon will say whether and how long.
## Washing your hair
- The first wash is often allowed after the first review. Ask who will do it, and with what water temperature.
- Use a mild shampoo only if the surgeon allows. Pat the head dry and avoid rubbing.
- Oiling, dye, henna and hair spa wait until the wound is healed.
- Keep the hair off the wound with clean clips, and ask whether the stitches or staples show.
## Headwear, turbans and caps
People who wear a turban, a patka, a cap or a headscarf for faith or work should ask for a written date when each can go back on. A tight wrap presses on the incision and the numb skin. Some patients wear a loose, clean cloth at first, and some stay uncovered at home. Surgeons understand this question. Ask early, so that the plan fits your daily life.
## Bindi, tilak and cosmetics
Adhesive bindis and chandan on the forehead rub the healing area. Ask when they can return, and which products are allowed. A bindi on skin that has no feeling can leave a mark you do not notice.
## Sleep and activity
Sleep with your head raised for several nights. Avoid bending forward for a few days, since it increases swelling. Gentle walking is fine. Heavy exercise waits for the weeks the surgeon names.
## Week ranges
- Days 1 to 3: head dressing or light bandage, rest, cold packs as advised.
- Week 1: stitches or staples may stay, swelling and bruising, first review.
- Weeks 2 to 3: social life resumes for many, in a cap or with hair styled over the incision.
- Weeks 4 to 8: tightness and itch continue, exercise returns in steps.
- Months 3 to 6: feeling returns, and the scalp scar settles.
## Eyes, glasses and screens
Swelling can make the eyelids heavy and the eyes feel dry. Ask which drops are allowed and how often to use them. Spectacles rest on the brow and nose, and a frame that presses on the forehead can bother the incisions. Phone and laptop screens tire the eyes, so take breaks and avoid reading for long stretches in the first days. If you wear contact lenses, ask when to restart.
Keep follow-up dates in your phone calendar. The first review is usually within a week, and a second one follows in a few weeks. Ask what to do if you cannot reach the clinic on a holiday, and whether a photograph sent by message can help the team decide.
## When to call the surgeon
- A tense swelling on one side, severe pain or a bleed through the dressing.
- Fever, pus or spreading redness.
- A sudden change in vision (go to emergency care straight away).
See the [[link: /cost/brow-lift | brow lift cost page]] for the lines in a quote. For related reading see [[link: /learn/facelift-vs-neck-lift-vs-brow-lift | facelift, neck lift and brow lift compared]] and [[link: /learn/how-long-to-take-leave-by-procedure | leave by procedure]].
[[faq: Brow lift ke baad maatha sunn kyun rehta hai? | Maathe aur sar ki naso par asar padta hai. Feeling dheere dheere wapas aati hai, kabhi kabhi kai mahine mein.]]
[[faq: Pagdi ya topi kab pehen sakte hain? | Surgeon se likhit tarikh lein. Tight pagdi zakhm par dabav daalti hai.]]
[[faq: Bindi ya tilak kab laga sakte hain? | Zakhm theek hone ke baad, surgeon ki ijazat se. Chipakne wali bindi se bachein.]]
[[faq: Baalon mein tel ya mehendi kab lagayein? | Jab tak zakhm poora na bhare, tab tak nahi. Surgeon ki salah lein.]]
[[sources: General patient information on brow lift from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "body-lift-recovery-timeline",
    treatmentSlug: "body-lift",
    title: "Body lift recovery: a staged plan from ward to home",
    excerpt: "How recovery after a body lift is staged: the hospital stay, drains, garments, nutrition, home help and the gap before a second operation, with ranges.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
A body lift is a large operation, so plan for a longer hospital stay than most cosmetic surgery, drains at home, a compression garment and several weeks of restricted movement. Many people take six weeks or more off work. Your surgeon sets the dates. Our [[link: /body-lift | body lift guide]] explains the operation.
## Stage 1: before the first operation
Recovery starts weeks earlier. Surgeons often want your weight steady for a period, nutrition checked, anaemia treated and smoking stopped. Ask for a blood test list and a date. Arrange leave, a helper, a bed and a toilet at home that you can use with limited bending.
## Stage 2: the hospital stay
- The stay is often several nights, in a ward or a private room. Ask how many nights the quote assumes and the price of an extra one.
- You are encouraged to stand and walk early, because lying still raises the chance of leg clots. Leg stockings or pumps may be used.
- Drains collect fluid from the wound, and a nurse records the amounts. Pain is managed with a plan, and some patients feel nauseous at first.
## Stage 3: the first fortnight at home
The first fortnight is the hardest. You walk bent forward a little, sleep with your knees and back supported, and rely on others for bathing and cooking. Learn drain care before you leave: how to empty, how to note the amount and what colour is expected. A caregiver should be with you at night for the first days.
- A bed at a comfortable height and a raised toilet seat reduce strain.
- Place everyday items at waist height.
- Keep the garment clean, with a second one if the surgeon permits.
## Stage 4: weeks 3 to 8
Walking increases, drains are out, and the garment continues. Lifting limits stay in place, including children, gas cylinders and shopping bags. Desk work may restart in part. Some wound edges heal slowly, and a dressing visit schedule keeps small problems small.
## Nutrition after a large operation
Healing needs protein and iron. If you have lost weight through bariatric surgery or a long diet, ask whether your vitamin and mineral levels need checking before and after. Take supplements only as your doctor advises.
## Stage 5: the gap before a second stage
Some people have the lower body done first and the upper body later. The gap is often several months, and surgeons plan it by wound healing and your energy. Ask whether a second stage is likely in your case, and what leave you must plan twice.
## Clothes and daily life
Waistbands press on a long scar. Elastic-free loose clothes, a salwar with a soft waist, or a kaftan are easier. Drawstrings and petticoat cords need care.
## Family, children and who does what
A body lift takes over the household roles for weeks. Write a plan before the date: who cooks, who drops the children at school, who answers the door and who stays at night. Lifting a toddler is out of the question for weeks, and a grandparent or a hired helper has to cover it. Tell the school or the office early, and keep one contact person in the family for calls from the hospital.
Keep every bill and discharge paper in one folder, because insurers and employers may ask for them later. Note the dates of each drain removal and dressing change in a small notebook. It helps the surgeon at review, and it helps a family member who steps in when you are tired.
## When to call the surgeon
- Fever, spreading redness, a wound that opens or smells.
- Calf pain or swelling, chest pain or sudden breathlessness (go to emergency care straight away).
- A drain that stops, or one that fills quickly with fresh blood.
See the [[link: /cost/body-lift | body lift cost page]] for how the quote is built. For related reading, see [[link: /learn/body-contouring-after-weight-loss | body contouring after weight loss]] and [[link: /learn/which-plastic-surgeries-can-be-combined | which surgeries can be combined]].
[[faq: Body lift ke baad hospital mein kitne din rehna padta hai? | Aksar kai raat. Surgeon aur hospital tay karte hain. Extra raat ka kharcha poochh lein.]]
[[faq: Drain ghar par kaun sambhalega? | Ghar ka koi vayask jise nurse sikhaye. Discharge se pehle sikh lein.]]
[[faq: Kaam par kab lautna hota hai? | Aksar 6 hafte ya zyada, kaam par nirbhar. Surgeon batate hain.]]
[[faq: Kya doosra operation zaroori hota hai? | Kuch logon mein. Surgeon aapki jaanch ke baad batate hain.]]
[[sources: General patient information on body lift and body contouring from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "scar-revision-recovery-timeline",
    treatmentSlug: "scar-revision",
    title: "Scar revision recovery: it depends on the method",
    excerpt: "Recovery after scar revision differs by method: injections, silicone, laser, needling and surgery. Timing, sun care and darker skin.",
    minutes: 5,
    thumb: 3,
    body: lines(`
[[reviewer]]
Recovery after scar revision depends on the method. An injection or a laser session may need a few days of care, while surgery on a scar needs weeks of wound care and then months for the new scar to settle. Your surgeon chooses the method. See the [[link: /scar-revision | scar revision guide]].
## Match the recovery to the method
The table below is a way to think about it, and your surgeon sets the actual plan for your scar.
- Injections into a raised scar: a few days of tenderness at the site, repeated sessions, and checks between them.
- Silicone sheets or gel: used daily for weeks or months, with skin care and no wound.
- Laser or light treatment: redness and swelling for days, sun avoidance for weeks, and often several sessions.
- Needling or other texture treatments for pitted scars: pinpoint bleeding, redness for days and sessions spread over months.
- Surgery to cut out and re-stitch a scar: a fresh wound with stitches, a week or two before they come out, and months for the new scar to mature.
## Why timing matters
Months pass before a scar finishes changing. Surgeons often wait until it has matured before revising it, and the waiting period varies with the scar and the skin. One that is still red and itchy may settle without surgery.
## Darker skin and pigment change
Skin that tans or darkens easily can turn darker after a wound, a laser session or a peel, and this can be a bigger visible change than the scar itself. Tell the surgeon your skin history and any past keloid. Ask which methods carry a higher chance of pigment change on your skin, and what you can do to reduce it.
## Sun and the first months
- Sun exposure darkens a young scar. Use shade, clothing and a sunscreen your surgeon recommends.
- A scar on a hand or face is hard to cover in the field or on a scooter. Plan the timing of treatment for a season with less exposure.
- Do not use home remedies on a fresh wound, including turmeric paste, oils, lemon or pastes from a pharmacy that the surgeon has not named.
## Moisture, massage and wound care
For a surgical revision, keep the wound clean and dry as instructed. After stitches are out, gentle massage with a bland moisturiser is often advised, and the surgeon will tell you when to start. Silicone products often start at that point.
## Rough ranges
- Days 1 to 7: wound or treated skin care, swelling, tenderness.
- Weeks 2 to 6: stitches out, redness, sun care, review.
- Months 2 to 6: the scar softens and fades at its own pace.
- Months 6 to 12: the surgeon judges the result, and may suggest a further step.
## Reasonable expectations
A scar can be made less visible or less tight, and it cannot be removed. Some people need more than one method over many months. Ask your surgeon what improvement is possible for your scar, and what remains.
## Scars on the hands, face and feet
A scar on a part you use all day is harder to treat. Hand scars are stretched by gripping and by washing clothes by hand, so ask which activities to avoid. On the face, a scar meets sun and dust on the road. On the foot it is rubbed by chappals and shoes, so ask what footwear to wear. In a skin fold, such as the elbow or the knee, it is pulled with every movement, and a surgeon may plan around that.
## When to call the surgeon
- Wound opening, pus, fever or spreading redness.
- A raised scar that grows quickly after treatment.
- Pain or colour change in a treated hand or finger.
See the [[link: /cost/scar-revision | scar revision cost page]] for how pricing is built. For related reading see [[link: /learn/keloid-surgery | keloid surgery]] and [[link: /learn/how-scars-are-planned-and-cared-for | how scars are planned and cared for]].
[[faq: Scar revision ke baad kitne din dhyan rakhna padta hai? | Method par nirbhar. Injection mein kuch din, surgery mein kai hafte. Surgeon batate hain.]]
[[faq: Kya dhoop se bachna zaroori hai? | Haan, nayi scar dhoop se kaali pad sakti hai. Chaanv, kapda aur surgeon ka bataya sunscreen.]]
[[faq: Ghar ke nuskhe laga sakte hain kya? | Taaza zakhm par nahi, jaise haldi ya nimbu. Pehle surgeon se poochhein.]]
[[faq: Kya scar poori tarah hat jaati hai? | Nahi. Kam dikhne wali ya halki ho sakti hai, par poori tarah gayab nahi hoti.]]
[[sources: General patient information on scar treatment from the American Academy of Dermatology, the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "facelift-recovery-timeline",
    treatmentSlug: "facelift",
    title: "Facelift recovery in four phases, with India notes",
    excerpt: "A facelift recovery guide in four phases, from the first 72 hours to month twelve, with notes on hair, beards, festivals, sleep and smoking.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
Most facelift patients spend a week or two indoors with swelling and bruising, feel tight and numb for weeks, and see the shape settle over several months. Your surgeon sets the dates for stitches, work and exercise. Our [[link: /facelift | facelift guide]] describes the operation and the choices behind it.
## The first 72 hours
- You wear a head dressing or a light wrap, and a drain may be placed behind the ear.
- The face is swollen, and bruising starts to show on the cheeks and neck.
- You sleep propped up. Ask for a recliner or a wedge pillow before the date.
- Pain is usually moderate and managed with tablets. Pain that suddenly worsens on one side needs a call, since it can mean a collection of blood.
Food is soft and easy to chew, and you take small sips of water rather than gulps with a head thrown back.
## Days 4 to 14
Drains come out, stitches near the face may be removed around the first week, and bruising turns green and yellow. Many people are low in mood in this phase, because the face looks worse than before. That is common, and a relative's company helps. Hair washing starts when the surgeon allows, with care around the incisions behind and above the ears.
Men should ask when a razor can be used. Skin in front of the ear is numb, and beard hair can be dragged into odd positions after the lift.
## Weeks 3 to 8
Social life returns for most people at about two to three weeks with make-up or a scarf, and friends see you with some swelling. The face feels tight, and chewing a large bite may pull. Numbness around the ears and cheeks persists and then eases. Exercise starts in steps, with walking first. Heavy lifting and bending forward wait for the date the surgeon names.
## Months 3 to 12
Swelling fades slowly, often worst in the morning or after a salty meal. The scars behind the ears and in the hairline fade from red to paler. The final shape is judged after many months. Do not compare yourself with photographs from other patients.
## Hair, dye, henna and the salon
Hair near the incisions is often thin or numb. Colour, henna and straightening products are usually delayed for weeks. A hairdresser needs clear written instructions, and some surgeons will tell you not to go to a salon until they have checked. Plan the date of your first hair appointment with your surgeon.
## Tobacco, paan and healing
Nicotine in any form reduces blood flow to the skin and increases the risk of the skin edge dying. Surgeons ask patients to stop smoking, chewing tobacco and paan with tobacco well before surgery and to stay off after it. Say honestly what you use. They can plan around the truth, but not around a hidden habit.
## The calendar
A festival or a wedding within a few weeks is a risk, since swelling and bruises vary. Many people choose a quiet month and a cool season, because heat and sweat bother healing skin. Ask for a few spare weeks.
## Who should be with you
Ask a relative to stay for the first week, because you cannot easily look down, lift or bend. A helper can manage the drain, the meals and the medicine times. Keep a notebook for temperatures and for questions to ask at the first review. Visitors tire a swollen patient, so ask the family to set visiting hours at home, as a hospital would.
## When to call the surgeon
- Sudden swelling or severe pain on one side of the face.
- A patch of skin that turns dark, blue or blistered.
- Fever, pus or spreading redness.
- Difficulty breathing or swallowing (go to emergency care straight away).
For a quote, see the [[link: /cost/facelift | facelift cost page]]. For comparisons see [[link: /learn/facelift-vs-neck-lift-vs-brow-lift | facelift, neck lift and brow lift]] and [[link: /learn/how-scars-are-planned-and-cared-for | how scars are planned and cared for]].
[[faq: Facelift ke baad chehra kitne din sujha rehta hai? | Pehle do hafte sabse zyada. Halki soojan kai mahine rah sakti hai. Surgeon batate hain.]]
[[faq: Kab bahar nikal sakte hain? | Aksar 2 se 3 hafte mein, scarf ya halke make-up ke saath. Surgeon ki salah lein.]]
[[faq: Tambaku ya paan se kya farak padta hai? | Tambaku skin ki blood supply kam karta hai aur zakhm bharne mein dikkat aa sakti hai. Surgeon ko sach batayein.]]
[[faq: Baal kab rang sakte hain? | Aksar kai hafte baad, surgeon ki ijazat ke saath. Salon se pehle poochhein.]]
[[sources: General patient information on facelift from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "chin-augmentation-recovery-timeline",
    treatmentSlug: "chin-augmentation",
    title: "Chin augmentation recovery: food, mouth and speech",
    excerpt: "Recovery after chin augmentation as questions and answers: eating roti, spicy food, tobacco and paan, brushing, talking, sleeping and weeks to normal.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
After chin augmentation expect a swollen, tight chin for a week or two, a soft diet for some days if the cut is inside the mouth, and a few days off work. Swelling settles over weeks to months. Your surgeon sets the dates. Our [[link: /chin-augmentation | chin augmentation guide]] explains implants, bone and fat options.
## Where is the cut, and why it matters
The surgeon may reach the chin through a cut under the chin skin or through the inside of the lower lip. An under-chin cut leaves a small scar that you can see and care for. A cut inside the mouth leaves no visible scar, and it needs careful mouth hygiene. Ask where yours is, because the answers below depend on it.
## Can I eat roti and normal food?
Soft food comes first: dal, khichdi, curd rice, porridge, soup and mashed fruit. A hard roti, a crisp paratha, nuts and raw salad strain the area. If the cut is inside the mouth, ask when you can chew with the front teeth. Spicy food and very hot tea can sting and irritate the wound, so wait for the surgeon's go-ahead.
## How do I brush my teeth?
Brushing the teeth keeps bacteria down, and this is important when the cut is in the mouth. Surgeons often prescribe an antiseptic rinse. Use a soft brush, and ask whether to avoid the front teeth for some days. Rinse after every meal, and do not swish hard.
## What about tobacco, gutkha and paan?
Chewing tobacco and paan irritate the mouth and slow healing. Smoking reduces blood flow to the skin. Tell the surgeon what you use, and ask for help in stopping, since it will help your operation and your health.
## Will my speech change?
The lip and chin can feel stiff, and speech may sound slightly different for a few days. Many people notice a lisp or a tight smile that settles as the swelling goes. Avoid wide yawning and laughing hard in the first days. Singing practice or public speaking can be planned a few weeks later.
## Do I need a strap or tape?
Some surgeons tape or strap the chin for days to hold the soft tissue in place. Ask how long, and how to wash around it. Do not remove tape on your own.
## How should I sleep?
On your back, with your head raised on two pillows, and with no pressure on the chin. A side sleeper may need a pillow arrangement before the date. Do not rest your chin on your hand while studying or working.
## Timeline in short
- Days 1 to 3: swelling, bruising and a soft diet. Ice packs if the surgeon says so.
- Days 4 to 7: stitches checked, first review, a return to light daily life.
- Weeks 2 to 3: most people are back at work, with some swelling visible in profile.
- Weeks 4 to 8: contact sports and heavy exercise wait for the surgeon's date.
- Months 3 to 6: swelling fades, and numbness in the chin and lip eases at its own pace.
## Work, study and the voice
A student can often return to classes in a few days if the swelling is mild. Teachers, singers, call-centre staff and anyone who talks for hours may need a longer rest, because the lips and chin tire. Ask for a written plan for talking time. Drink water often, since a dry mouth makes a stiff lip feel worse. Avoid pushing the chin forward or resting it on your palm in the first weeks.
## When to call the surgeon
- Fever, pus or a bad taste from the wound.
- A chin implant that seems to move, or a hard, red, tender area.
- Numbness that spreads or a drooping lip.
See the [[link: /cost/chin-augmentation | chin augmentation cost page]] for how a quote is built. Related reading: [[link: /learn/chin-augmentation-questions-to-ask | questions to ask before chin augmentation]] and [[link: /learn/how-long-to-take-leave-by-procedure | leave by procedure]].
[[faq: Chin augmentation ke baad kya khana chahiye? | Shuru mein narm khana jaise dal, khichdi, dahi chawal aur soup. Kadak roti aur masaledar khana surgeon ki ijazat tak nahi.]]
[[faq: Munh ke andar cut ho to brush kaise karein? | Naram brush se, aur surgeon ka diya antiseptic kulla. Zor se kulla na karein.]]
[[faq: Kitne din baad kaam par ja sakte hain? | Aksar 3 se 7 din mein halka kaam. Surgeon tay karte hain.]]
[[faq: Gutkha ya paan kab chhodna chahiye? | Operation se pehle aur baad dono mein bachna behtar hai. Surgeon se madad lein.]]
[[sources: General patient information on chin augmentation and genioplasty from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "cheek-augmentation-recovery-timeline",
    treatmentSlug: "cheek-augmentation",
    title: "Cheek augmentation recovery: what each sensation means",
    excerpt: "A symptom-by-symptom guide to cheek augmentation recovery: swelling, numbness, tightness when smiling, sinus feelings and when a call is needed.",
    minutes: 5,
    thumb: 3,
    body: lines(`
[[reviewer]]
After cheek augmentation the face is swollen for one to two weeks, numb in patches and tight when you smile, and most people rest at home for about a week. Final shape is judged after several months. Your surgeon sets the dates. See the [[link: /cheek-augmentation | cheek augmentation guide]] for implants and fat transfer.
## How to read this guide
Each sensation below has a likely cause and a sensible action. It is general information, and your own surgeon's plan overrides it.
## Swelling that peaks at day two or three
Swelling spreads to the lower eyelids and the upper lip and often looks uneven at first, because one side tends to swell more. It fades over days to weeks. Cold packs in the first day or two and sleeping with the head raised help. Call if one cheek swells fast, feels tense and painful, or turns very dark.
## Numbness in the cheek, lip or teeth
Nerves that supply the cheek skin and the upper teeth run close to the surgical area. They may be stretched, and the numbness often feels like a dental injection that does not wear off. It usually improves over weeks or months. Tell the surgeon if it is getting worse and not better.
## Tightness when you smile
The tissue that has been lifted or lengthened is tight and stiff, and a full smile may feel awkward at first. Gentle facial movements are often allowed after a few days, and the surgeon will say which. Avoid wide yawns, loud laughs and chewing gum in the first days.
## A feeling of pressure in the sinuses or the nose
A cheek implant sits near the sinus area, and some people feel fullness or a blocked nose. A blocked nose with fever and facial pain needs a call. Do not blow your nose hard in the first days, and ask whether decongestants are allowed.
## Mouth feelings if the cut is inside the lip
The cut may sit inside the mouth above the teeth. Keep the mouth clean with the rinse the surgeon gives. Soft food comes first, and spicy or crunchy food waits for the surgeon's date. Tobacco and paan slow healing, so avoid them.
## Asymmetry
Faces are not symmetrical, and swelling is rarely the same on both sides. It is hard to judge any difference in the first weeks. Take a few photographs at the same angle every week if you wish, and show them to the surgeon. A decision about a touch-up is made months later, not early.
## Sunglasses, glasses and the first outings
Glasses rest on the cheeks and nose. Ask when you may wear them, and whether a light frame is allowed. Avoid pressure on the cheeks from a mask strap or a helmet strap in the first weeks.
## Week ranges
- Days 1 to 3: swelling, ice packs, head raised, soft food.
- Week 1: stitches checked, light walking, rest from work.
- Weeks 2 to 3: bruises fade, many people return to work.
- Weeks 4 to 6: exercise returns in steps, contact sports wait.
- Months 3 to 6: the shape settles and the numbness eases.
## Planning travel and work
Many people return to a desk in one to two weeks, in a mask or glasses if needed. Long road trips in a bumpy vehicle are tiring in the first days, and a flight needs the surgeon's approval. If you ride a scooter, wait for the date the surgeon names, since a helmet strap sits right at the cheekbone. Keep the review dates in your calendar, and note any change you see between visits.
## When to call the surgeon
- Fever, pus or spreading redness.
- A tight, painful swelling on one side.
- A change in vision or pain around the eye (go to emergency care straight away).
For a quote see the [[link: /cost/cheek-augmentation | cheek augmentation cost page]]. For related reading, see [[link: /learn/cheek-augmentation-questions-to-ask | questions to ask before cheek augmentation]] and [[link: /learn/chin-augmentation-recovery-timeline | chin augmentation recovery]].
[[faq: Cheek augmentation ke baad gaal sunn kyun hote hain? | Chehre ki naseein khinch jaati hain. Sunnpan hafton ya mahino mein kam hota hai. Badhe to surgeon ko batayein.]]
[[faq: Muskurana kab normal hoga? | Kuch hafton mein jakdan kam hoti hai. Surgeon batate hain kab chehre ki kasrat shuru karein.]]
[[faq: Chashma kab laga sakte hain? | Surgeon se poochhein. Bhaari frame gaal par dabav daal sakta hai.]]
[[faq: Dono gaal barabar kyun nahi dikhte? | Shuru mein soojan ek taraf zyada hoti hai. Kai mahine baad hi faisla hota hai.]]
[[sources: General patient information on cheek implants and fat transfer from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "breast-lift-recovery-timeline",
    treatmentSlug: "breast-lift",
    title: "Breast lift recovery: the bra timeline week by week",
    excerpt: "Breast lift recovery told through the bras you wear: surgical, soft, sports and underwire, plus blouses, sleep, nipple feeling and work return in India.",
    minutes: 5,
    thumb: 1,
    body: lines(`
[[reviewer]]
After a breast lift you usually wear a surgical bra day and night for a few weeks, sleep on your back, avoid heavy lifting and return to desk work in one to two weeks. Scars fade over months. Your surgeon sets the dates. The operation is described in our [[link: /breast-lift | breast lift guide]].
## Bra 1: the surgical bra, weeks 0 to 3
You leave the operating theatre in a soft surgical bra or a dressing with a bandage. It holds the new shape and keeps the dressings in place. Buy a second bra in your size before the date and ask which front-opening style your surgeon prefers. Wash it as told, in turn, so that you always have a clean one. Your breasts will be swollen, and the size you buy should allow for that.
## Bra 2: a soft, wire-free bra, weeks 3 to 6
When the surgeon allows, a soft cotton bra with no underwire replaces the surgical one. Many people keep wearing a bra at night for comfort. Seams that rub on a wound are a problem, so choose a plain, smooth style.
## Bra 3: a sports bra, weeks 6 to 12
A sports bra is often introduced for exercise and daily wear. High-impact movement, running and skipping wait for the surgeon's date. Walking, gentle cycling and stretches come first.
## Bra 4: underwire and fashion bras, months 3 and later
Underwire can press on the scar under the breast and is usually delayed for a few months. Padded and push-up styles may be restricted for the same reason. Ask for a date, and ask again at each review.
## Blouses, sarees and tailoring
Do not stitch fitted blouses before the swelling settles. Wear loose kurtas, wrap tops and front-opening shirts for the first weeks. A saree pallu pinned over a healing breast can rub, so use a soft cotton pallu and ask a helper to pin it. Blouse measurements taken at three months differ from those taken at one week, and a fitting at six months is more reliable.
## Scars and the skin
Scars may sit around the areola, run down from it, and in some plans run along the breast fold as well. They are red for weeks and fade over months to a year. Keep them clean and dry as instructed. Sun on a fresh scar darkens it, so cover it. Avoid home oils and pastes unless the surgeon allows.
## Nipple feeling and breastfeeding
Feeling in the nipple may be reduced at first, and it often returns in part over months. Ask the surgeon about breastfeeding after a lift, and about a future pregnancy. They may advise finishing your family first.
## Week ranges
- Days 1 to 3: surgical bra, rest, a drain in some plans.
- Week 1: short walks, no lifting, a dressing review.
- Weeks 2 to 3: desk work resumes for many, driving when you can turn without pain.
- Weeks 4 to 6: light exercise returns, lifting limit stays.
- Months 3 to 12: swelling settles, and scars fade.
## Help at home and in the kitchen
You cannot lift your arms well or carry weight for a while. Ask a family member to take over lifting pans, gas cylinders and shopping bags. Keep daily items at waist height. A low bed is hard to leave without using the arms, so raise it or borrow a higher cot. Drivers can take over school runs, and a front-opening dress makes dressing easier.
## When to call the surgeon
- One breast swelling quickly or turning dark, or a nipple that turns pale or blue.
- Fever, pus or a wound that opens.
- Calf pain or breathlessness (go to emergency care straight away).
See the [[link: /cost/breast-lift | breast lift cost page]] for how the quote is built. For related reading see [[link: /learn/breast-lift-or-implant-questions | breast lift or implant: questions to ask]] and [[link: /learn/mommy-makeover-recovery-with-children | mommy makeover recovery with children at home]].
[[faq: Breast lift ke baad surgical bra kitne hafte pehenni hoti hai? | Aksar 3 se 6 hafte, din raat. Surgeon batate hain kab badalna hai.]]
[[faq: Blouse kab silwa sakte hain? | Soojan utarne ke baad, aksar 3 se 6 mahine mein. Jaldi silwane se fit badal jaata hai.]]
[[faq: Underwire bra kab pehen sakte hain? | Aksar kuch mahino baad. Surgeon ki ijazat lein.]]
[[faq: Kya nipple ki feeling chali jaati hai? | Kabhi kam ho sakti hai, aur kuch hissa wapas aata hai. Surgeon se apne case ke baare mein poochhein.]]
[[sources: General patient information on breast lift (mastopexy) from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "mommy-makeover-recovery-with-children",
    treatmentSlug: "mommy-makeover",
    title: "Mommy makeover recovery with small children at home",
    excerpt: "A roster-style plan for mommy makeover recovery when children are at home: nights, school runs, feeding, lifting, who covers what and for how long.",
    minutes: 5,
    thumb: 2,
    body: lines(`
[[reviewer]]
A mommy makeover combines several operations, so the first two weeks are slow, and you cannot lift a child for weeks. Plan a written roster before the date, with a named adult for each part of the day. The operation is explained in our [[link: /mommy-makeover | mommy makeover guide]], and the existing post on [[link: /learn/mommy-makeover | what a mommy makeover includes]] covers the choices.
## Build the roster first
Surgery dates fail on childcare, not on medicine. Write the day on a sheet of paper in four blocks, and put a name against each block for the first fortnight: night, morning, afternoon and evening. A spare name beside each is useful because people fall ill.
## Night block
- Toddlers wake at night, and you cannot lift or carry them. A partner or grandparent should sleep in the child's room.
- If a baby feeds at night, ask the surgeon about breastfeeding and anaesthesia drugs before you plan. Many surgeons prefer that breastfeeding is finished before surgery.
- A bell, a phone or a baby monitor lets you call for help without moving.
## Morning block
Getting a child ready for school means bending, lifting and reaching. Ask someone else to bathe, dress and feed the children and to take them to school. A school bus stop outside the building is one more walk you can skip. If the child sleeps in your bed, move the child to another bed before surgery.
## Afternoon block
This is when you rest, and when the child is home from school. A game on the floor is easy for a child and hard for you. Sit on a sofa and let the child bring books to you. A small child learns quickly that mama is sore, and a clear, calm explanation helps.
## Evening block
Cooking, homework and bedtime are the busiest hours. Cooked food from a family member or a tiffin service in the first fortnight takes pressure off. Put plates, milk and medicines at waist height. If you have a domestic helper, agree extra hours and pay before the date.
## What you cannot do, and for how long
- Lift a child, even a small one, for several weeks.
- Push a pram or hold a toddler on your hip.
- Drive until the surgeon allows.
- Bend deeply to the floor.
Ask your surgeon for each limit in kilos and a date.
## Telling the child
Children worry when a mother goes to hospital. Tell them in simple words that you are having a procedure to fix a sore tummy, and that you will need to rest. A hug is fine, and a seat on your lap is not. Show them the hospital bag, and keep the usual bedtime routine at home.
## Staged operations and a second leave
Some women have the surgery in two stages. Ask how many leave periods to plan, and whether the childcare plan must be repeated.
## Money and help you may not have thought of
Ask about the cost of an extra night in hospital and of a home nurse, since both are common needs. A neighbour or a relative who does the school run for two weeks is a favour, and a cook who stays for a month is a cost. Agree on the amounts before the date, and keep a list of phone numbers on the fridge, including the clinic, the paediatrician and a trusted neighbour.
## When to call the surgeon
- Fever, spreading redness or a wound that opens.
- Calf pain or breathlessness (go to emergency care straight away).
- Heavy bleeding or fast swelling on one side.
Read the [[link: /cost/mommy-makeover | mommy makeover cost page]] for the lines in a quote. For related reading see [[link: /learn/tummy-tuck-after-c-section | tummy tuck after a C-section]] and [[link: /learn/how-long-to-take-leave-by-procedure | leave by procedure]].
[[faq: Mommy makeover ke baad bachche ko kab utha sakti hoon? | Kai hafte tak nahi. Surgeon kilo mein limit aur tarikh batate hain.]]
[[faq: Breastfeeding ke dauran surgery ho sakti hai kya? | Aksar surgeon breastfeeding poori hone ka intezaar karne ko kehte hain. Surgeon aur anaesthetist se baat karein.]]
[[faq: Raat ko bachche ko kaun sambhalega? | Koi vayask jo aapke saath ya bachche ke kamre mein soye. Pehle se tay karein.]]
[[faq: School ka chhodna aur lana kaun karega? | Parivar ka koi sadasya ya bharosemand driver. Pehle do hafte ke liye likhit plan banayein.]]
[[sources: General patient information on combined body and breast surgery after pregnancy from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
  {
    ...base,
    slug: "earlobe-repair-recovery-timeline",
    treatmentSlug: "earlobe-repair",
    title: "Earlobe repair recovery: from stitches to earrings",
    excerpt: "A short recovery guide after earlobe repair: stitches, washing, sleeping, when a jhumka or stud returns and when re-piercing may be considered.",
    minutes: 4,
    thumb: 3,
    body: lines(`
[[reviewer]]
Earlobe repair is a small operation, usually under local anaesthesia. Expect stitches for about a week or two, a dressing for a few days and a wait of weeks to months before a new piercing is considered. Your surgeon sets the dates. See the [[link: /earlobe-repair | earlobe repair guide]] for how a torn or stretched lobe is mended.
## Who has this operation
A lobe can tear from a pulled earring, a heavy jhumka, a baby grabbing a hoop or years of wearing heavy gold. A pierced hole can also stretch into a long slit. Some lobes have scars from keloids, which is a different problem and needs its own plan. Children with torn lobes are seen by the surgeon with their parents, and consent is the surgeon's decision.
## Day 0: the operation
The surgeon trims the edges of the tear or slit and stitches the lobe in layers. You go home the same day, usually with a dressing and instructions to keep it dry. A mild ache is common, and a tablet from the surgeon is enough for most people.
## Days 1 to 7: care of the stitches
- Keep the dressing dry and clean. Wash around it as told, with the head tilted away.
- Do not touch or turn the stitches. Hair oil, cream and powder stay away from the lobe.
- Sleep on the other side or on your back. A pillow with a hole, or a ring pillow, helps some people.
- Pull your hair back with a soft cloth. A phone held against the ear and tight spectacles press on the lobe.
## Days 7 to 14: stitches out
Stitches usually come out at about a week or two. If you live far from the clinic, ask the surgeon whether a nearby doctor can remove them and how to send a photograph. The scar is red at first. Gentle care and sun cover help it fade.
## Weeks 2 to 6: care of the scar
A new scar is tender and a little thick. Ask the surgeon about massage with a plain moisturiser and a silicone patch, and when to start. Do not wear any earring on the healing lobe until the surgeon allows it.
## When can I wear earrings again?
Two questions are separate: wearing an earring in the other ear, and piercing the repaired lobe. Many surgeons advise waiting for some weeks to months before piercing the repaired lobe again, and some suggest a new hole in a different spot. Ask which applies to you.
When you do wear earrings again, a light stud is kinder than a heavy jhumka. Take heavy gold off before sleep, in the shower and on the scooter. If a family function demands heavy earrings, ask about a clip-on earring that rests on the ear and not on the lobe. A support patch can spread the weight.
## Piercing a child's ears
In many families a ceremony marks a child's first ear piercing. A torn lobe in a child, or a child who pulls earrings, needs a calm plan. Ask the surgeon how and when to pierce again, and which earrings to use. Light studs and screw backs are less likely to catch.
## Week ranges
- Day 0: local anaesthesia, stitches, dressing.
- Days 1 to 7: dry dressing, rest, care while sleeping.
- Weeks 1 to 2: stitches out, review.
- Weeks 2 to 12: scar care, no earring on the lobe.
- Months 3 or later: re-piercing if the surgeon agrees.
## Work, school and daily life
Most people go back to work or school the next day. A child may need a note for the school, and it helps to ask the teacher to avoid rough play and games for a few days. Adults who ride a scooter should ask about a helmet, since the strap and padding press on the lobe. Phone calls with the phone on the repaired ear press the stitches, so use the other ear or a speaker.
## When to call the surgeon
- Pus, spreading redness or fever.
- A wound that opens or bleeds.
- A raised, itchy scar that keeps growing, which may need keloid care.
See the [[link: /cost/earlobe-repair | earlobe repair cost page]]. For related reading, see [[link: /learn/earlobe-repair-questions-to-ask | questions to ask before earlobe repair]] and [[link: /learn/keloid-surgery | keloid surgery]].
[[faq: Earlobe repair ke baad earring kab pehen sakte hain? | Surgeon se poochhein. Aksar kai hafte ya mahine baad, aur pehle halka stud.]]
[[faq: Tanke kab khulte hain? | Aksar ek se do hafte mein. Doctor kehta hai.]]
[[faq: Bhaari jhumka dobara pehen sakte hain kya? | Bhaari earring phir se fatne ka khatra badhati hai. Halke earring se shuru karein aur surgeon se poochhein.]]
[[faq: Bachche ke kaan ka operation ho sakta hai? | Haan, par consent surgeon tay karte hain parivar aur facility ke saath.]]
[[sources: General patient information on torn earlobe repair from the American Society of Plastic Surgeons and the NHS. TODO-VERIFY: the reviewer opens each page and confirms the facts used.]]
`),
  },
];
