# Royalty Lighting — website

Static site. No build step, no dependencies.

    index.html      the site
    book.html       quote wizard, 6 steps
    styles.css      one stylesheet, both pages
    app.js          one script, both pages
    images/         logo, favicon, and the six stills in images/work
    video/          hero.mp4 + poster, and the six clips in video/work
    _originals/     the untouched files you dropped in — nothing serves from here

## Run it

    cd "Royalty Lighting" && python3 -m http.server 8088

Then http://localhost:8088

## Where the content came from

Scraped from [@westleyscustomzzz](https://www.instagram.com/westleyscustomzzz/) —
bio (Royalty Lighting, Waddell AZ), the profile banner ("custom fiber optic roof
installations, labor & materials included"), and the reel captions — point
counts, the 3-zone build, the 27-hour bench time, the suede.

Copy is deliberately vehicle-agnostic: no "trucks" anywhere, even though that's
most of what's on the feed.

## Before it goes live

1. **Phone number.** `app.js` line 6, `SHOP_PHONE`. Left empty, the quote form
   copies the request to the clipboard and opens the Instagram DM instead. Set it
   to `+1XXXXXXXXXX` and it texts the shop directly.
2. **Media.** Everything came from `_originals/`: photos re-encoded to JPEG at
   1500px, clips to muted 720p H.264 with a poster frame each. Total payload is
   about 7MB. To swap one, drop the new file in and re-run the same conversion —
   the filenames in the `WORK` array at the top of `app.js` are what the grid reads.
3. **`/api/book`.** The form POSTs there first and falls back if it 404s. Wire it
   to a CRM later without touching the front end.
4. **Logo.** `images/logo.png` is his real logo with the white background flood-
   filled out from the borders, so the chrome highlights inside the letters
   survived. `images/favicon.png` is the crown cropped out of it.
5. **Services.** The seven cards are the real list, given by the shop: starlight
   headliner, ambient lighting, blackout kits, suede headliner, suede pillars,
   suede visors, rock lights, audio + LED track bars. The blackout card names the service and
   quotes per vehicle on purpose — no description was given, so none was invented.
   The same seven are the checkboxes on step 1 of the quote form; keep them in
   sync if the list changes.
6. **Quote form, step 3.** Same shape as the Vivid Customs build: "How you want
   it" only shows the option groups for services ticked on step 1, and steps
   aside entirely if none of them have options. The Logo add-on opens a drawer
   with a description box and an image upload — files are canvas-shrunk to
   1600px JPEG and posted as `attachments` on `/api/book`. With no endpoint the
   handoff tries `navigator.share` first so the picture stays attached, then
   SMS, then clipboard + Instagram DM.
7. **Quote emails (Resend).** `api/book.js` is a Vercel serverless function that
   turns a submitted form into an email. It sends to `royaltylighting1@gmail.com`
   and sets `reply_to` to whatever address the customer left, so replying goes
   straight back to them. Logo uploads ride along as attachments, capped at three.

   To make it live, set **`RESEND_API_KEY`** in the Vercel project's environment
   variables (Settings → Environment Variables). **Never put the key in a file in
   this repo — the repo is public.** `BOOKING_TO` and `BOOKING_FROM` are optional
   overrides.

   Until a domain is verified in Resend, `onboarding@resend.dev` only delivers to
   the Resend account's own address. Once `royaltylighting.com` (or whatever the
   domain ends up being) is verified, set `BOOKING_FROM` to an address on it.

   Test it without sending anything: `node api/book.test.js`
