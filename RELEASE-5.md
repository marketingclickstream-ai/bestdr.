# Release 5: every plastic surgery procedure x 4 cities, plus guides

Adds 12 plastic surgery procedures (arm lift, thigh lift, neck lift, brow lift, body lift, scar revision, facelift, chin augmentation, cheek augmentation, breast lift, mommy makeover, earlobe repair) so the site has 18 procedures x 4 cities (Delhi, Gurgaon, Lucknow, Kanpur) = 72 city pages, 18 hubs and 18 cost pages. Adds 30 new guides (site total 126 guides in the data), a grouped menu and footer (Face and neck, Breast, Body, Ears and scars), grouped plastic surgery hubs, a rewritten overlap check, and fixes to the skin and hair city pages whose text overlapped. All new pages stay noindex through the unchanged publish gate. Prices stay "Sample data / To be confirmed". Labiaplasty, BBL and other legal-flag procedures are not built.

Two zips come with this release:
- `bestdoctorsin-release-5-changed-files.zip`: only new or changed files, at their repo paths (folder `release-5/`).
- `bestdoctorsin-release-5-full-repo.zip`: the whole repo without node_modules, so any copy of the project can be made identical.

## 0. Do this first: delete `content/blog.ts`
Your repo still contains the old file `content/blog.ts`. It shadows the folder `content/blog/`, so the site loads only 8 stub guides and none of the written ones (including the ones from releases 2 to 4). In GitHub open `content/blog.ts`, click the bin icon, commit. After release 5 `/learn` should list 126 guides on a site without Supabase.

## 1. Upload files (GitHub web UI)
1. Unzip `bestdoctorsin-release-5-changed-files.zip`.
2. Add file, Upload files. Drag in the folders `components`, `content`, `e2e`, `lib`, `scripts`, `supabase`, `tests` and, from `app`, only `app/page.tsx` (keep the folder structure). Then the root files `package.json`, `RELEASE-5.md`. Commit.
3. Bracket folder (cannot be uploaded): `app/cost/[treatment]/page.tsx` changed. Open it in the repo, click the pencil, select all, paste the contents of `release-5/BRACKET-FILES/app-cost-treatment-page.tsx`, commit. `app/[slug]/page.tsx` and `app/learn/[slug]/page.tsx` are unchanged.
4. Files to delete: `content/blog.ts` (see step 0). `content/plastic/cost-only.ts` is kept (now empty).
5. No new environment variables.

## 2. Run the SQL (Supabase, SQL editor)
Run `supabase/seed-add-plastic.sql` in full. Every insert is an upsert, nothing is deleted, `published` and `reviewer_id` are never overwritten, and the 72 city pages are inserted unpublished. If `seed-add-skin-hair.sql` was not run before, run it first. No new migration is needed. `seed.sql` and `seed-add.sql` are regenerated for a fresh database; do not run them on a database that already has a real reviewer.

## 3. Redeploy
Vercel, Deployments, Redeploy (untick build cache). The build takes about 7 minutes (306 pages).

## 4. /api/health
Without Supabase (fixture data) expect `ok: true`, `treatments` 26, `cities` 4, `pages` 104, `faqs` 652, `posts` 126, `reviewers` 4. With Supabase the numbers follow the database; the published counts stay 0 until you publish.

## 5. URLs to check on staging
Menu: Treatments and Cost show four groups plus Skin, Injectables and Hair. Hubs: `/plastic-surgery`, `/plastic-surgery-in-lucknow`, `/facelift`, `/arm-lift`, `/mommy-makeover`, `/earlobe-repair`. City pages: `/facelift-in-delhi`, `/brow-lift-in-kanpur`, `/breast-lift-in-lucknow`, `/chin-augmentation-in-gurgaon`. Cost: `/cost/thigh-lift`, `/cost/scar-revision`. Guides: `/learn` should list 126. Every new page carries noindex and is absent from `/sitemap.xml`. 404 expected: `/tummy-tuck-in-pune`, `/labiaplasty`, `/bbl`. Check the menu and footer on a 375 px phone.

## 6. What was tested
`tsc` clean; 77 unit tests pass; full production build passes (306 pages); curl on `npm start`: all 72 city pages, 18 hubs and 18 cost pages return 200 with noindex, junk slugs return 404; 98 Playwright tests pass (menus, 375 px overflow, every procedure and city, call-back form, security headers). Copy checker: 0 errors in all new content; its one remaining hit (liposuction guide, "no downtime") is a sentence that warns readers against that phrase. Overlap checker: no city-page pair over the 12 percent limit (highest 11.7 percent).

## 7. Founder to-do list (nothing here is a code task)
1. Prices: every figure is pending. For each procedure and city collect at least 3 dated quotes from separate sources. Do not copy a competitor figure.
2. Partner facility per city (no name shown on the site) and local facts. Every city page carries NEEDS REAL DATA markers (airport and station names, road times, air quality, stays). Pages stay noindex until filled.
3. Reviewers: appoint a registered plastic surgeon (and a dermatologist and hair specialist for the skin and hair pages). The reviewer slots show "Medical review is pending" and no credential.
4. Sources: the guides carry TODO-VERIFY markers (recovery ranges, leave, garment periods, candidacy rules). A person must verify and cite them.
5. Lawyer: implant wording (no brands), child consent wording for otoplasty, scar revision wording around injections and laser, the brand name, the botulinum toxin slug.
6. Images: fill the image slots yourself. No before and after.
7. Decide when to switch indexing on. Nothing here changes the publish gate.
