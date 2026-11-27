/* Open jobs for chassis 1442. Facts about parts come from the paperwork.
   What the car is doing now comes from the bench. */
const ZO_PROJECTS = [
  {
    id: "carb-flood",
    title: "Carb floods",
    status: "open",
    system: "engine",
    summary:
      "Road test 13 Nov: no oil leak, no overheat. Floods moments after driving at 3.5 psi. Clears only at ~5k, then dies rich coming down. Needles next. Leave A and C.",
    why: [
      {
        title: "Harley carbs on a mechanical pump",
        body: "S&S Super E/G are shorty Harley carbs. They were built for a petcock. Enzo 10 Nov 2026: previous owner took the electric pump off. The car is on a mechanical pump — cam-driven by the engine, not a hand lever. A typical carb mechanical pump is still 4–7 psi. These needles want about 1.5–2. Taking the electric off does not fix the flood by itself. That delay — drives, then spills — is pressure rising with rpm, or a float taking on fuel."
      },
      {
        title: "Needle and seat — already circled",
        body: "The folder Super E/G page circled needle 11-2195 and seat 11-2465. Those are the Super E and G pair. Need two of each. R SIDE on one print is the right carb."
      },
      {
        title: "Float taking on fuel",
        body: "S&S float is 11-2187. Shake both. If it sloshes, it is done. S&S sheet: top of the float 1/8–3/16 in below the bowl gasket surface with the needle spring compressed."
      },
      {
        title: "Do not rip the manifold off",
        body: "A marine Rochester 2-barrel is the stock 181 carb. That needs the original intake. Custom dual S&S means that is not the easy fix. Keep these carbs and fix pressure plus needle/seat."
      }
    ],
    steps: [
      {
        id: "stop",
        title: "Stop running it flooded",
        body: "Smell the dipstick. Raw fuel in the oil from washing the walls, or from a mechanical-pump diaphragm leaking into the crankcase. Change it before the next long run."
      },
      {
        id: "eg",
        title: "Read E or G on each body",
        body: "Cast under S&S SUPER. Super E is 1-7/8 in, Super G is 2-1/16 in. Needle 11-2195 and seat 11-2465 fit both. Write which letter is on each."
      },
      {
        id: "inlet",
        title: "Find Fuel Inlet #7 on the bowl",
        body: "IMG_5937 labels it. Look at the float bowl. Find the brass barb with the fuel hose clamped on. That is #7 Fuel Inlet. Do not remove the bowl. Do not unscrew anything on the carb for the pressure test."
      },
      {
        id: "plumb",
        title: "Put the 12-804 on the single line",
        body: "One regulator. Holley 12-804 is that part — not a second one. Cut the single line after the filter, before the tee. Put 12-804 there. Arrow toward the carbs. 2 psi starved the bowls. 4 psi woke it. Running 3 psi. Keep your tee and plug the unused outlet, or drop the tee and run one 12-804 outlet to each #7. Do not put it between the tank and the pump."
      },
      {
        id: "pressure",
        title: "Measure fuel pressure at #7",
        body: "Tee a gauge into the hose that feeds #7. Engine running. Read it before the flood. If it is more than about 2 psi, add a 1–4 psi regulator. Holley 12-804 has two outlets, one per carb, page $51.95. Preset 2.8 — turn it down. That regulator’s inlet is limited to 7 psi. A stock mechanical carb pump is usually in that band; if the reading is hotter, 12-804 is the wrong style."
      },
      {
        id: "needle",
        title: "Needle, seat, and floats — both carbs",
        body: "11-2195 needle and 11-2465 seat, circled on IMG_5949. Also circled: o-ring 50-8009. Two of each. Shake both 11-2187 floats. Do this even if the regulator fixes the spill — the needles have been overpowered."
      },
      {
        id: "enrich",
        title: "Enrichment lever down when hot",
        body: "Big red lever on each carb — not the long red bar. Up to start. Down once it is running. If a lever stays up while hot, it stays rich."
      },
      {
        id: "tune",
        title: "Tune both carbs the same",
        body: "A is mixture, the spring screw on the SIDE. In is leaner. Out is richer. Seat it softly, then count out from that stop. Print starts at 1-1/4. Died at 1-1/4, longer at 1-1/2. 1-3/4 held only with a full bowl. 12 Nov night: cold, 3 psi, B up, died with pops at 1-3/4. Out 1/4 to 2 turns, fired, held 1.5k, one crack then ran. Leave A there. C is idle speed, the small screw on TOP by the cable. Catch is when the red bar just twitches. Print is 1/2 turn after that. 2k can run even when mixture is lean — that hides the stall. Do not open C to keep it alive. Last hold was about 1.5k at 3 psi. Warm idle is 900–1100. 2 psi starved the bowls. 4 psi plus reseated plugs woke a no-start. If it spills, needles."
      },
      {
        id: "gasket-first",
        title: "Needles — pressure alone will not finish this",
        body: "Road test 13 Nov: cover dry, no overheat. At 3.5 it floods moments into a drive — bowls overfill, engine chokes. 5k burns it off; throttle closed and it dies rich. That is needles losing, not mixture. Leave A at 2 turns. Leave C at ~1k. Do not open C. Do not go to 4. Optional: try 3 for one short loop — if flood slows but stop idle sags again, that proves it. Real fix: 11-2195 needle, 11-2465 seat, 50-8009 o-ring, two of each. Shake floats 11-2187."
      },
      {
        id: "log",
        title: "Write down what you found",
        body: "E or G on each body, the running pressure reading, whether the floats sloshed, and whether a regulator went on. Put it in the note below."
      }
    ],
    schematic: ["fuel"],
    photos: [
      { src: "img/carb-now/right-marked.jpg", cap: "Close-up of one carb. A mixture, B choke, C idle speed." },
      { src: "img/carb-now/both-marked.jpg", cap: "Both carbs. The long red rod is the throttle for both — not a hanging arm." },
      { src: "img/carb-now/left-marked.jpg", cap: "Other carb. Same A, B, C. The yellow paint is just a bolt." }
    ],
    parts: ["carb", "fuel-filter", "fuel-hose", "fuel-hardware", "ss-carb-notes", "valve-cover-gasket"],
    evidence: ["IMG_5937", "IMG_5949", "IMG_5877"]
  },
  {
    id: "brake-lock",
    title: "Brake lockup",
    status: "open",
    system: "brakes",
    summary:
      "The brakes are locked. The car has been sitting, and the tires and wishbone poly have already dried out.",
    why: [
      {
        title: "Wheel-cylinder cups dried in the bore",
        body: "The only wheel-end brake parts on a receipt are two NAPA wheel cylinders, 37625, bought 27 May 2008. Those are drum cylinders. The rubber cups are the same kind of part as the dried tires and the dried wishbone poly: left alone, they stick. A stuck cup holds the shoe against the drum and that wheel will not turn. The ticket does not print a bore, so measure one before you order a replacement."
      },
      {
        title: "Wilwood master not releasing",
        body: "The master is a Wilwood 1 in tandem, 835-2607563 / 260-7563, Speedway, 1 Mar 2010. No brake-fluid purchase is anywhere in the folder, so whatever is in it has been there through the sit. Wet fluid swells the cups and the piston can hang in the applied position. The pedal box is Champion plates PB1–PB4 with the holes cut to suit this master, so the pushrod length was fitted, not bought. A pushrod that is a little too long covers the compensating port with the pedal looking fully up, and then every corner stays pressurized."
      },
      {
        title: "Shoes rusted to the drums",
        body: "A long sit bonds the shoe face to the drum. That lock is mechanical. Opening a bleeder does not free it, because no pressure is holding it."
      },
      {
        title: "A hose that lets fluid out and not back",
        body: "The line on the receipts is hard line: 3/16 steel 91031810, AN3 stainless 91031840, tees, and a 10 mm banjo kit 6172960. No rubber brake hose was bought on these tickets. If you find one on the car, a collapsed hose is the usual “one pedal stroke and it stays locked” failure. Cracking the bleeder frees that wheel. The next pedal stroke locks it again."
      },
      {
        title: "A handbrake left on",
        body: "No handbrake cable is on these sheets. If one was fitted later and left applied, the shoes seize on through a sit. Look for it before you pull the master off."
      }
    ],
    steps: [
      {
        id: "which",
        title: "Find which wheels will not turn",
        body: "Leave it off the road. Jack it and turn each wheel by hand. Write down the locked ones. The two 37625 cylinders are one axle — find that axle first. The other axle is not on a receipt, so note what is actually out there (cylinder, caliper, or nothing hydraulic)."
      },
      {
        id: "pedal",
        title: "Check free play at the Wilwood",
        body: "Foot off the pedal. There should be a little slack before the pushrod moves the piston. If the pedal is already tight against the master, the compensating port can stay covered and the lines hold pressure. Do not adjust the pushrod yet. Just record what you feel."
      },
      {
        id: "bleeder",
        title: "Crack a bleeder on a locked wheel",
        body: "A quarter turn is enough. If the wheel then turns, pressure was trapped: master return, pushrod, or a one-way hose. If the wheel stays locked, the shoe or the 37625 piston is holding it and the hydraulics are not."
      },
      {
        id: "drum",
        title: "Pull the drum on a locked cylinder wheel",
        body: "If the piston will not go back in, that 37625 cup has dried to the bore. If the piston moves and the shoe is rusted to the drum, free the shoe — the cylinder may still be usable. Bore size is not on the Burton ticket."
      },
      {
        id: "master",
        title: "Only then open the master question",
        body: "Do this when a bleeder crack frees the wheel and the next pedal press locks it again. The Wilwood is not uncovering its port: swollen cup, or a long pushrod. Leave the fluid that is in it alone until you know the grade. The tickets never name one, and the wrong grade swells the cups further."
      },
      {
        id: "log",
        title: "Write down what you found",
        body: "Which wheels were locked, whether the bleeder freed them, and what the fluid looked like (clear, dark, or chunky). Put it in the note below so the next session starts from the car, not from a guess."
      }
    ],
    parts: ["wilwood-mc", "caliper-front-rh", "caliper-front-lh", "wc-37625", "an-lines", "brk-4131206", "fluid-brake"],
    evidence: ["IMG_5884", "IMG_5867", "IMG_5858", "IMG_5876"]
  }
];

const PROJECT_KEY = "zo-project-progress";
const PROJECT_DEFS_KEY = "zo-project-defs";
const STOCK_PROJECTS = ZO_PROJECTS.map((job) => ({
  ...job,
  why: (job.why || []).map((w) => ({ ...w })),
  steps: (job.steps || []).map((s) => ({ ...s })),
  parts: [...(job.parts || [])],
  evidence: [...(job.evidence || [])],
  photos: (job.photos || []).map((p) => ({ ...p })),
  schematic: Array.isArray(job.schematic) ? [...job.schematic] : job.schematic ? [job.schematic] : []
}));

function readProjectStore() {
  try {
    return JSON.parse(localStorage.getItem(PROJECT_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeProjectStore(all) {
  localStorage.setItem(PROJECT_KEY, JSON.stringify(all));
}

function readProjectDefsStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(PROJECT_DEFS_KEY) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

function writeProjectDefsStore(defs) {
  localStorage.setItem(PROJECT_DEFS_KEY, JSON.stringify(defs || {}));
}

window.readProjectDefsStore = readProjectDefsStore;

window.saveProjectDefLocal = function saveProjectDefLocal(def) {
  if (!def || !def.id) return null;
  const all = readProjectDefsStore();
  all[def.id] = def;
  writeProjectDefsStore(all);
  return def;
};

// Later maps win only when strictly newer.
window.mergeProjectDefsMaps = function mergeProjectDefsMaps(...maps) {
  const out = {};
  maps.forEach((map) => {
    if (!map || typeof map !== "object") return;
    Object.keys(map).forEach((id) => {
      const row = map[id];
      if (!row) return;
      const cur = out[id];
      if (!cur) {
        out[id] = row;
        return;
      }
      const curAt = Date.parse(cur.updatedAt) || 0;
      const nextAt = Date.parse(row.updatedAt) || 0;
      if (nextAt > curAt) out[id] = row;
    });
  });
  return out;
};

function normalizeProject(raw) {
  if (!raw || !raw.id || !raw.title) return null;
  const steps = Array.isArray(raw.steps)
    ? raw.steps
        .map((s, i) => {
          if (typeof s === "string") {
            const title = s.trim();
            if (!title) return null;
            return { id: `s${i + 1}`, title, body: "" };
          }
          if (!s || !s.title) return null;
          return {
            id: String(s.id || `s${i + 1}`),
            title: String(s.title),
            body: String(s.body || "")
          };
        })
        .filter(Boolean)
    : [];
  const why = Array.isArray(raw.why)
    ? raw.why
        .map((w) => {
          if (typeof w === "string") {
            const body = w.trim();
            if (!body) return null;
            return { title: "Note", body };
          }
          if (!w || (!w.title && !w.body)) return null;
          return { title: String(w.title || "Note"), body: String(w.body || "") };
        })
        .filter(Boolean)
    : [];
  return {
    id: String(raw.id),
    title: String(raw.title),
    status: raw.status === "closed" ? "closed" : "open",
    system: String(raw.system || "chassis"),
    summary: String(raw.summary || ""),
    why,
    steps,
    schematic: Array.isArray(raw.schematic) ? raw.schematic : raw.schematic ? [raw.schematic] : [],
    photos: Array.isArray(raw.photos) ? raw.photos : [],
    parts: Array.isArray(raw.parts) ? raw.parts : [],
    evidence: Array.isArray(raw.evidence) ? raw.evidence : [],
    custom: !!raw.custom,
    stockOverride: !!raw.stockOverride,
    whyEdited: Object.prototype.hasOwnProperty.call(raw, "why"),
    stepsEdited: Object.prototype.hasOwnProperty.call(raw, "steps")
  };
}

function cloneStockJob(job) {
  return {
    ...job,
    why: (job.why || []).map((w) => ({ ...w })),
    steps: (job.steps || []).map((s) => ({ ...s })),
    parts: [...(job.parts || [])],
    evidence: [...(job.evidence || [])],
    photos: (job.photos || []).map((p) => (p && typeof p === "object" ? { ...p } : p)),
    schematic: Array.isArray(job.schematic) ? [...job.schematic] : job.schematic ? [job.schematic] : []
  };
}

window.ZO_STOCK_PROJECTS = STOCK_PROJECTS;
window.ZO_PROJECTS = STOCK_PROJECTS.map((job) => cloneStockJob(job));

window.rebuildProjects = function rebuildProjects(defs) {
  // Caller-supplied defs win for shared ids; local storage fills gaps only.
  const incoming = defs && typeof defs === "object" ? defs : {};
  const map = { ...readProjectDefsStore(), ...incoming };
  writeProjectDefsStore(map);
  const stockIds = new Set(STOCK_PROJECTS.map((j) => j.id));
  const stock = STOCK_PROJECTS.map((job) => {
    const over = map[job.id];
    if (!over) return cloneStockJob(job);
    const base = cloneStockJob(job);
    if (over.title != null && String(over.title).trim()) base.title = String(over.title);
    if (over.system != null && String(over.system).trim()) base.system = String(over.system);
    if (over.summary != null) base.summary = String(over.summary);
    if (over.status === "open" || over.status === "closed") base.status = over.status;
    // Presence of the key means "use this list", including [].
    if (Object.prototype.hasOwnProperty.call(over, "why") && Array.isArray(over.why)) {
      base.why = over.why
        .map((w) => {
          if (typeof w === "string") {
            const body = w.trim();
            return body ? { title: "Note", body } : null;
          }
          if (!w || (!w.title && !w.body)) return null;
          return { title: String(w.title || "Note"), body: String(w.body || "") };
        })
        .filter(Boolean);
      base.whyEdited = true;
    }
    if (Object.prototype.hasOwnProperty.call(over, "steps") && Array.isArray(over.steps)) {
      base.steps = over.steps
        .map((s, i) => {
          if (typeof s === "string") {
            const title = s.trim();
            return title ? { id: `s${i + 1}`, title, body: "" } : null;
          }
          if (!s || !s.title) return null;
          return { id: String(s.id || `s${i + 1}`), title: String(s.title), body: String(s.body || "") };
        })
        .filter(Boolean);
      base.stepsEdited = true;
    }
    base.stockOverride = true;
    base.custom = false;
    return base;
  });
  const custom = [];
  Object.keys(map).forEach((id) => {
    if (stockIds.has(id)) return;
    const row = normalizeProject({ ...map[id], id, custom: true });
    if (row) custom.push(row);
  });
  custom.sort((a, b) => a.title.localeCompare(b.title));
  window.ZO_PROJECTS = stock.concat(custom);
  return window.ZO_PROJECTS;
};

window.slugProjectId = function slugProjectId(title) {
  const base = String(title || "project")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "project";
  let id = base;
  let n = 2;
  const taken = new Set((window.ZO_PROJECTS || []).map((j) => j.id));
  while (taken.has(id)) {
    id = `${base}-${n}`;
    n += 1;
  }
  return id;
};

function normalizeNoteList(row) {
  const notes = Array.isArray(row?.notes)
    ? row.notes
        .map((n, i) => {
          if (!n) return null;
          const text = String(n.text || n.body || "").trim();
          if (!text) return null;
          return {
            id: String(n.id || `pn-${i + 1}`),
            at: n.at || null,
            text
          };
        })
        .filter(Boolean)
    : [];
  const legacy = String(row?.note || "").trim();
  if (legacy && !notes.some((n) => n.text === legacy)) {
    notes.unshift({
      id: "legacy-note",
      at: row?.updatedAt || null,
      text: legacy
    });
  }
  return notes;
}

window.projectProgress = function projectProgress(id) {
  const job = ZO_PROJECTS.find((p) => p.id === id);
  const row = readProjectStore()[id] || {};
  const notes = normalizeNoteList(row);
  return {
    checks: row.checks || {},
    note: notes.length ? notes[notes.length - 1].text : "",
    notes,
    status: row.status || job?.status || "open",
    updatedAt: row.updatedAt || null
  };
};

window.projectStatus = function projectStatus(id) {
  return projectProgress(id).status === "closed" ? "closed" : "open";
};

window.saveProjectStatus = function saveProjectStatus(id, status) {
  const all = readProjectStore();
  const row = all[id] || { checks: {}, note: "", notes: [] };
  row.checks = row.checks || {};
  row.notes = normalizeNoteList(row);
  row.note = row.notes.length ? row.notes[row.notes.length - 1].text : "";
  row.status = status === "closed" ? "closed" : "open";
  row.updatedAt = new Date().toISOString();
  all[id] = row;
  writeProjectStore(all);
  return row.status;
};

window.saveProjectCheck = function saveProjectCheck(id, step, on) {
  const all = readProjectStore();
  const row = all[id] || { checks: {}, note: "", notes: [] };
  row.checks = row.checks || {};
  row.notes = normalizeNoteList(row);
  row.checks[step] = !!on;
  row.updatedAt = new Date().toISOString();
  all[id] = row;
  writeProjectStore(all);
};

window.saveProjectNote = function saveProjectNote(id, note) {
  const all = readProjectStore();
  const row = all[id] || { checks: {}, note: "", notes: [] };
  row.notes = normalizeNoteList(row);
  row.note = note;
  row.updatedAt = new Date().toISOString();
  all[id] = row;
  writeProjectStore(all);
};

window.addProjectNote = function addProjectNote(id, text) {
  const body = String(text || "").trim();
  if (!body) return null;
  const all = readProjectStore();
  const row = all[id] || { checks: {}, note: "", notes: [] };
  row.notes = normalizeNoteList(row);
  const entry = {
    id: `pn-${Date.now().toString(36)}`,
    at: new Date().toISOString(),
    text: body
  };
  row.notes.push(entry);
  row.note = body;
  row.updatedAt = entry.at;
  all[id] = row;
  writeProjectStore(all);
  return entry;
};

window.updateProjectNote = function updateProjectNote(id, noteId, text) {
  const body = String(text || "").trim();
  if (!body) return null;
  const all = readProjectStore();
  const row = all[id] || { checks: {}, note: "", notes: [] };
  row.notes = normalizeNoteList(row);
  const hit = row.notes.find((n) => n.id === noteId);
  if (!hit) return null;
  hit.text = body;
  hit.at = new Date().toISOString();
  row.note = row.notes.length ? row.notes[row.notes.length - 1].text : "";
  row.updatedAt = hit.at;
  all[id] = row;
  writeProjectStore(all);
  return hit;
};

window.deleteProjectNote = function deleteProjectNote(id, noteId) {
  const all = readProjectStore();
  const row = all[id] || { checks: {}, note: "", notes: [] };
  row.notes = normalizeNoteList(row).filter((n) => n.id !== noteId);
  row.note = row.notes.length ? row.notes[row.notes.length - 1].text : "";
  row.updatedAt = new Date().toISOString();
  all[id] = row;
  writeProjectStore(all);
  return true;
};

window.projectDoneCount = function projectDoneCount(id) {
  const job = ZO_PROJECTS.find((p) => p.id === id);
  if (!job) return { n: 0, total: 0 };
  const prog = projectProgress(id);
  return {
    n: job.steps.filter((s) => prog.checks[s.id]).length,
    total: job.steps.length
  };
};
