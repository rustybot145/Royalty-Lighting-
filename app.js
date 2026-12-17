/* Royalty Lighting — one file for both pages. No build step, no dependencies. */

// ── SET THIS ────────────────────────────────────────────────
// The shop's number, in +1XXXXXXXXXX form. Left empty, the quote form copies
// the request to the clipboard and opens the Instagram DM instead.
const SHOP_PHONE = "";
const SHOP_IG = "https://ig.me/m/westleyscustomzzz";
// ────────────────────────────────────────────────────────────

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, props) => Object.assign(document.createElement(tag), props);

$("#yr").textContent = new Date().getFullYear();

/* ── nav goes solid once you leave the hero ─────────────── */
const nav = $("#nav");
if (nav) {
  const onScroll = () => (nav.dataset.stuck = String(scrollY > 40));
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ── scroll reveal ──────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries, obs) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      obs.unobserve(e.target);
    }),
  { rootMargin: "0px 0px -10% 0px" }
);
$$("[data-reveal]").forEach((n) => revealObserver.observe(n));

/* ── star field ─────────────────────────────────────────── */
/* Mostly violet-white with a few cool and warm ones. A real ceiling isn't one
   colour, and nothing here is saturated enough to read as colour — it just
   stops the field looking printed. */
const STAR_COLOURS = [["#EFE4FF", 56], ["#FFFFFF", 20], ["#C4B5FD", 15], ["#FFE7C2", 9]];
const starColour = () => {
  let r = Math.random() * 100;
  for (const [hex, weight] of STAR_COLOURS) if ((r -= weight) <= 0) return hex;
  return STAR_COLOURS[0][0];
};

const seedSky = (host, n) => {
  if (!host) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < n; i++) {
    const star = el("i");
    const size = Math.random();
    star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.setProperty("--c", starColour());
    star.style.setProperty("--s", `${(size * 1.6 + 0.8).toFixed(1)}px`);
    star.style.setProperty("--o", (0.26 + size * 0.44).toFixed(2)); // bigger ones burn brighter
    star.style.setProperty("--d", `${(Math.random() * 6).toFixed(2)}s`);
    star.style.setProperty("--t", `${(3.2 + Math.random() * 4).toFixed(1)}s`);
    frag.append(star);
  }
  host.append(frag);
};

// one fixed field behind the whole page — same density top to bottom, so the
// footer sits under the same sky as the hero. The count follows the viewport,
// so a phone doesn't get a desktop's worth of animated nodes.
seedSky($("#pageSky"), Math.round(Math.min(300, Math.max(60, (innerWidth * innerHeight) / 4200))));

/* ── hero video ─────────────────────────────────────────── */
const heroVideo = $(".hero__video");
if (heroVideo && !reduced) {
  // Safari checks these as properties, not only attributes, before it will autoplay
  heroVideo.muted = true;
  heroVideo.playsInline = true;

  const roll = () => heroVideo.play().catch(() => {});
  new IntersectionObserver(([e]) => (e.isIntersecting ? roll() : heroVideo.pause()), { threshold: 0 }).observe(heroVideo);
  ["loadedmetadata", "canplay"].forEach((e) => heroVideo.addEventListener(e, roll, { once: true }));
  addEventListener("pageshow", roll);
  document.addEventListener("visibilitychange", () => document.hidden || roll());
  // Low Power Mode refuses autoplay whatever the page does — first touch counts as consent
  ["pointerdown", "touchstart"].forEach((e) => addEventListener(e, roll, { once: true, passive: true }));
  roll();
} else if (heroVideo) {
  heroVideo.removeAttribute("autoplay");
  heroVideo.load(); // leaves the poster frame up
}

/* ── the work grid ──────────────────────────────────────── */
/* ["v"|"p", file, title, spec, alt] — clips live in video/work, stills in
   images/work. Every one is the shop's own, straight off @westleyscustomzzz. */
const WORK = [
  ["v", "dense", "Full ceiling", "Every star placed by hand",
   "A headliner off the car standing upright, packed edge to edge with hundreds of lit fiber-optic stars"],
  ["p", "shapes", "Custom shapes", "Picked out among the stars",
   "A finished star ceiling seen from inside the car, with shapes picked out in brighter stars among the rest"],
  ["v", "moonroof", "Moonroof surround", "Traced around the glass",
   "A headliner with the moonroof opening outlined in a colour-changing line, stars filling the panel around it"],
  ["p", "bench-lit", "Off the car", "Lit before it goes back in",
   "A headliner face down on the bench, lit from behind so every fiber strand glows through"],
  ["v", "shooting", "Shooting stars", "Streaks across the roof",
   "A star ceiling with shooting-star streaks running across the panel"],
  ["p", "routing", "The layout", "Mapped before a strand goes in",
   "The back of a headliner with the fiber runs taped out across the whole panel before install"],
  ["v", "panoramic", "Panoramic roof", "Stars around the glass",
   "A headliner with a large panoramic opening, stars filling the panel either side of it"],
  ["p", "fiber-fan", "Strand by strand", "Pulled through from the back",
   "Hundreds of loose fiber-optic strands fanned out across the back of a headliner, lit violet and blue"],
  ["v", "logo-roof", "A logo in the roof", "Spelled out in fiber",
   "A star ceiling with a custom logo picked out in brighter stars among the rest"],
  ["p", "wired", "Wired and tested", "Checked lit before it's trimmed",
   "A headliner on the bench with every fiber run wired and lit for testing before the strands are trimmed"],
  ["v", "suede", "Suede retrim", "Wrapped before the fiber goes in",
   "A headliner board being wrapped in black suede on the floor"],
  ["p", "in-progress", "Mid build", "Routing pulled and taped off",
   "A headliner mid-build with the fiber routing pulled through and taped down across the panel"],
  ["p", "suede-installed", "Suede headliner", "Back in the vehicle",
   "A black suede headliner installed, seen from the open door looking up, with the sunroof opening trimmed in the same suede"],
  ["p", "diamond-stitch", "Diamond stitch", "A stitched run through the suede",
   "A black suede headliner leaning against a vehicle, with a diamond-stitched strip running down the center and across the back edge"],
  ["p", "roof-speakers", "Speakers in the roof", "Four set into the suede",
   "A suede-wrapped headliner laid out on the driveway with four speakers mounted in a row along the front edge"],
  ["p", "amp-rack", "Amp rack", "Mounted out of sight",
   "An amplifier and a line-output converter mounted on a wood board behind an interior panel"],
];

const grid = $("#work-grid");
if (grid) {
  const lb = $("#lb"), lbVideo = $("#lbVideo"), lbImg = $("#lbImg"), lbCap = $("#lbCap");

  WORK.forEach(([kind, file, title, spec, alt]) => {
    const clip = `video/work/${file}.mp4`;
    const still = kind === "v" ? `video/work/${file}.jpg` : `images/work/${file}.jpg`;
    const fig = el("figure", { className: "tile" });

    // the still is what the grid reads as; a clip only loads if you ask for it
    fig.append(el("img", { src: still, loading: "lazy", decoding: "async", alt }));

    if (kind === "v") {
      const vid = el("video", {
        src: clip,
        muted: true, loop: true, playsInline: true, preload: "none",
        ariaHidden: "true", tabIndex: -1,
      });
      fig.append(vid);

      // hover previews on a pointer; a tap goes straight to the lightbox instead
      if (!reduced && matchMedia("(hover:hover)").matches) {
        const start = () => {
          fig.dataset.playing = "true";
          vid.play().catch(() => {});
        };
        const stop = () => {
          fig.dataset.playing = "false";
          vid.pause();
          vid.load(); // back to a clean poster rather than a frozen frame
        };
        fig.addEventListener("pointerenter", start);
        fig.addEventListener("pointerleave", stop);
        fig.addEventListener("focusin", start);
        fig.addEventListener("focusout", stop);
      }
    }

    fig.insertAdjacentHTML(
      "beforeend",
      `<span class="tile__chip" aria-hidden="true">${kind === "v" ? "Watch" : "View"}</span>
       <figcaption class="tile__cap"><b></b><span></span></figcaption>`
    );
    $("b", fig).textContent = title;
    $(".tile__cap span", fig).textContent = spec;

    const btn = el("button", {
      type: "button",
      className: "tile__btn",
      textContent: `${kind === "v" ? "Watch" : "View"} ${title} — ${spec}`,
    });
    btn.addEventListener("click", () => {
      if (kind === "v") {
        lbVideo.src = clip;
        lbVideo.poster = still;
        lbVideo.setAttribute("aria-label", alt);
      } else {
        lbImg.src = still;
        lbImg.alt = alt;
      }
      lbVideo.hidden = kind !== "v";
      lbImg.hidden = kind === "v";
      lbCap.textContent = `${title} — ${spec}`;
      lb.showModal();
      if (kind === "v") lbVideo.play().catch(() => {});
    });
    fig.append(btn);

    grid.append(fig);
  });

  // closing has to stop the download too, or the clip keeps buffering behind the page
  const shut = () => {
    lbVideo.pause();
    lbVideo.removeAttribute("src");
    lbVideo.load();
    lbImg.removeAttribute("src");
    if (lb.open) lb.close();
  };
  $("#lbClose").addEventListener("click", shut);
  lb.addEventListener("close", shut);
  // click outside the media, on the dialog's own backdrop area
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.classList.contains("lb__in")) shut();
  });
}

/* ── uploads ────────────────────────────────────────────── */
/* A logo reference straight off a phone is 4MB of camera JPEG. Redraw it down
   to something an email can carry before it ever leaves the page. */
const shrink = (file) =>
  new Promise((done) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      done({
        filename: file.name.replace(/\.\w+$/, "") + ".jpg",
        content: c.toDataURL("image/jpeg", 0.82).split(",")[1],
      });
    };
    img.onerror = () => (URL.revokeObjectURL(img.src), done(null));
    img.src = URL.createObjectURL(file);
  });

/* ── quote quiz: one step at a time, then the whole thing ── */
const form = $("#bookForm");
if (form) {
  const val = (id) => $("#" + id).value.trim();
  const checked = (name) => $$(`input[name=${name}]:checked`).map((c) => c.value);
  const one = (name, fallback = "—") => checked(name)[0] || fallback;

  const vehicle = () => [val("year"), val("make"), val("model")].filter(Boolean).join(" ");
  const when = () => {
    const d = val("date");
    const day = d ? new Date(d + "T00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "";
    return [day ? `From ${day}` : "No date picked", one("flex", "")].filter(Boolean).join(" · ");
  };

  // step 03 only asks about the services picked on step 01. Pick nothing that
  // has options — just suede visors, say — and the whole step steps aside.
  const picked = (svc) => checked("service").includes(svc);
  const groups = $$(".grp", form);
  const stepOpts = $("#stepOpts");
  const syncGroups = () => {
    groups.forEach((g) => (g.hidden = !g.dataset.svc.split(",").some(picked)));
    stepOpts.dataset.off = groups.every((g) => g.hidden) ? "1" : "";
  };
  $$("input[name=service]").forEach((c) => c.addEventListener("change", syncGroups));

  // checkboxes that open a follow-up question
  const drawers = [["e1", "starsPanel"], ["e3", "logoPanel"]];
  const syncDrawers = () => drawers.forEach(([box, panel]) => ($("#" + panel).hidden = !$("#" + box).checked));
  drawers.forEach(([box]) => $("#" + box).addEventListener("change", syncDrawers));
  syncDrawers();

  const logo = $("#e3"), logoFile = $("#logoFile");
  const logoShots = () => (logo.checked && picked("Starlight headliner") ? [...logoFile.files].slice(0, 3) : []);
  const logoLine = () => {
    const n = logoShots().length;
    return [val("logoNote") || "Details to follow", n && `${n} reference photo${n > 1 ? "s" : ""}`]
      .filter(Boolean).join(" · ");
  };
  // the count rides along with the add-on it belongs to
  const starAddOns = () =>
    checked("extra")
      .map((x) => (x === "Shooting stars" ? `Shooting stars (${val("shooting")})` : x))
      .join(", ") || "None";

  const anySuede = () => ["Suede headliner", "Suede pillars", "Suede visors"].some(picked);

  // one row per answer: [step it lives on, label, value]. Drives the review
  // screen and the message that gets sent, so the two can't drift apart.
  const details = () => [
    [0, "Install", checked("service").join(", ") || "Not decided yet"],
    [1, "Vehicle", vehicle() || "—"],
    [1, "Roof", `${one("roof")}, headliner ${one("liner").toLowerCase()}`],
    ...(picked("Starlight headliner")
      ? [
          [2, "Stars", val("stars")],
          [2, "Star add-ons", starAddOns()],
          ...(logo.checked ? [[2, "Logo", logoLine()]] : []),
        ]
      : []),
    ...(picked("Ambient lighting")
      ? [
          [2, "Ambient zones", val("zones")],
          [2, "Ambient areas", checked("amb").join(", ") || "Not decided yet"],
        ]
      : []),
    ...(picked("Blackout kit") ? [[2, "Blackout", val("blackNote") || "Details to follow"]] : []),
    ...(anySuede() ? [[2, "Suede extras", checked("suede").join(", ") || "None"]] : []),
    ...(picked("Rock lights")
      ? [
          [2, "Rock light pods", val("pods")],
          [2, "Rock light placement", checked("rock").join(", ") || "Not decided yet"],
        ]
      : []),
    ...(picked("Audio & LED track bar") ? [[2, "Track bar", checked("track").join(", ") || "Not decided yet"]] : []),
    [3, "Timing", when()],
    [4, "Name", val("name") || "—"],
    [4, "Contact", [val("phone"), val("email"), val("ig")].filter(Boolean).join(" / ") || "—"],
    [4, "Found us via", one("found", "—")],
    [4, "Notes", val("notes") || "None"],
  ];

  const steps = $$(".step", form);
  const last = steps.length - 1;
  const fill = $("#wizFill"), count = $("#wizCount"), out = $("#reviewOut");
  const back = $("#wizBack"), next = $("#wizNext"), send = $("#wizSend"), status = $("#status");
  let cur = 0;
  let toReview = false; // set when someone jumps back from the review to fix one answer

  $("#date").min = new Date().toISOString().slice(0, 10);

  const fail = (msg, id) => {
    status.dataset.err = "true";
    status.textContent = msg;
    if (id) $("#" + id).focus();
  };

  // what's still missing on a given step, if anything
  const problem = (i) => {
    if (i === 1 && !vehicle()) return ["Add the year, make and model.", "year"];
    if (i === 4 && !val("name")) return ["Add your name so we know who's asking.", "name"];
    if (i === 4 && !val("phone") && !val("ig")) return ["Leave a number or an Instagram handle — that's how the quote comes back.", "phone"];
    return null;
  };

  const review = () => {
    out.textContent = "";
    for (const [i, label, value] of details()) {
      const row = el("div", { className: "review__row" });
      const edit = el("button", { type: "button", className: "review__edit", textContent: "Edit" });
      edit.addEventListener("click", () => {
        toReview = true;
        show(i);
      });
      row.append(el("dt", { textContent: label }), el("dd", { textContent: value }), edit);
      out.append(row);
    }
  };

  const live = () => steps.filter((s) => !s.dataset.off);
  // nearest applicable step at or past i, walking in `dir`
  const seek = (i, dir) => {
    while (i > 0 && i < last && steps[i].dataset.off) i += dir;
    return i;
  };

  function show(i, quiet) {
    syncGroups();
    cur = seek(Math.min(Math.max(i, 0), last), i < cur ? -1 : 1);
    steps.forEach((s, k) => s.classList.toggle("is-on", k === cur));
    if (cur === last) review();
    const on = live(), n = on.indexOf(steps[cur]) + 1;
    // a skipped step would otherwise leave a hole in the printed numbers
    on.forEach((s, k) => (s.querySelector(".step__n").textContent = String(k + 1).padStart(2, "0")));
    fill.style.width = `${(n / on.length) * 100}%`;
    count.textContent = `Step ${n} of ${on.length}`;
    back.hidden = cur === 0;
    next.hidden = cur === last;
    next.textContent = toReview ? "Back to review" : "Next";
    send.hidden = cur !== last;
    status.textContent = "";
    if (quiet) return;
    steps[cur].querySelector("h2").focus({ preventScroll: true });
    $("#wiz").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  const advance = () => {
    const p = problem(cur);
    if (p) return fail(...p);
    const jump = toReview;
    toReview = false;
    show(jump ? last : cur + 1);
  };

  steps.forEach((s) => (s.querySelector("h2").tabIndex = -1));
  form.classList.add("is-quiz");
  next.addEventListener("click", advance);
  back.addEventListener("click", () => {
    toReview = false;
    show(cur - 1);
  });
  show(0, true);

  // sent — swap the form for the ceiling coming on
  const lightsOn = () => {
    const done = $("#done");
    form.hidden = true;
    $(".bookhead").hidden = true;
    $(".wiz").hidden = true;
    done.hidden = false;
    const h = done.querySelector("h2");
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
    scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (cur !== last) return advance(); // enter on an earlier step just moves on
    if (val("website")) return; // honeypot

    for (let i = 0; i <= last; i++) {
      const p = problem(i);
      if (p) {
        show(i);
        return fail(...p);
      }
    }
    status.dataset.err = "false";

    const rows = details().map(([, k, v]) => [k, v]);
    const msg = [`Quote request — ${val("name")}`, ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n");
    const shots = logoShots();

    send.classList.add("is-sending");
    status.textContent = shots.length ? "Sending, with your logo…" : "Sending…";

    /* If this build is ever put behind a CRM, /api/book is where it goes.
       Until then the POST 404s and everything below is the real path — the
       request still reaches the shop rather than dying on the floor. */
    try {
      const r = await fetch("/api/book", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: val("name"),
          phone: val("phone"),
          email: val("email"),
          ig: val("ig"),
          website: val("website"),
          vehicle: { year: val("year"), make: val("make"), model: val("model") },
          date: val("date"),
          rows,
          attachments: (await Promise.all(shots.map(shrink))).filter(Boolean),
        }),
      });
      if (r.ok) {
        send.classList.remove("is-sending");
        status.textContent = "";
        return lightsOn();
      }
    } catch {
      /* offline, or no endpoint — fall through to the handoff below */
    }
    send.classList.remove("is-sending");

    // a logo can't ride along in an SMS or a clipboard paste, so if the phone
    // can share files, that's the handoff that keeps the picture attached
    if (shots.length && navigator.canShare?.({ files: shots })) {
      try {
        await navigator.share({ text: msg, files: shots });
        status.textContent = "Shared — send it in the app you picked to finish.";
        return lightsOn();
      } catch (e) {
        if (e.name === "AbortError") return (status.textContent = "");
      }
    }

    const bring = shots.length ? " Attach your logo photo there too." : "";
    if (SHOP_PHONE) {
      const sep = /iPhone|iPad|Mac/.test(navigator.userAgent) ? "&" : "?";
      location.href = `sms:${SHOP_PHONE}${sep}body=${encodeURIComponent(msg)}`;
      status.textContent = "Opening your messages — hit send to finish." + bring;
      return lightsOn();
    }

    try {
      await navigator.clipboard.writeText(msg);
      status.textContent = "Copied — paste it into the DM that just opened." + bring;
    } catch {
      status.textContent = "Opening Instagram — send us your details in the DM." + bring;
    }
    open(SHOP_IG, "_blank", "noopener");
    lightsOn();
  });
}
