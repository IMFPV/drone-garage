// ================= parts: status, cost and replacement history =================
const PART_CATS = [
  ["frame", "Frame", [["fbrand", "brand", "frame"], ["frame", "model"]]],
  ["elec", "Flight controller", [["ebrand", "brand", "elec"], ["elec", "model"]]],
  ["esc", "ESC", [["escbrand", "brand", "esc"], ["esc", "model"]]],
  ["motors", "Motors", [["mbrand", "brand", "motors"], ["msize", "size"], ["kv", "KV"]]],
  ["props", "Props", [["pbrand", "brand", "props"], ["props", "model"]]],
  ["rx", "Receiver", [["rbrand", "brand", "rx"], ["rx", "system"]]],
  ["video", "Video", [["vbrand", "brand", "video"], ["video", "model"]]],
  ["batt", "Battery", [["bbrand", "brand", "batt"], ["batt", "model"]]],
];
const localDay = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const P_STATUS = { ok: ["OK", "#4ade80"], check: ["Check", "#f5b301"], broken: ["Broken", "#e5484d"] };
let CUR_SYM = "€"; try { CUR_SYM = localStorage.getItem("ddb-cur") || "€"; } catch (e) {}
const money = (n) => (n || n === 0) && !isNaN(n) ? (CUR_SYM === "€" ? Number(n).toLocaleString("it-IT", { maximumFractionDigits: 2 }) + " €" : CUR_SYM + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 })) : "";
const catInfo = (c) => PART_CATS.find((x) => x[0] === c);
const partOf = (cat, list = meta.parts) => (list || []).find((p) => p.cat === cat);
// every part of a drone: the 8 standard ones (from the drone details, when filled or tracked) plus the extra ones
function partRows(x = { drone: meta.drone, parts: meta.parts, name: meta.name }) {
  const d = x.drone || {}, P = x.parts || [], rows = [];
  for (const [cat, label] of PART_CATS) {
    const p = P.find((q) => q.cat === cat) || null;
    let nm = withDrone(d, () => droneVal(cat));
    if (cat === "frame" && !nm && x.name) { const fb = String(d.fbrand || "").trim(); nm = partStr(fb && !x.name.toLowerCase().includes(fb.toLowerCase()) ? fb : "", x.name); }
    if (!nm && !p) continue;
    rows.push({ cat, label, name: nm, p });
  }
  P.filter((q) => q.cat === "other").forEach((q) => rows.push({ cat: "other", label: q.label || "Part", name: q.name || "", p: q }));
  return rows;
}
function partName(cat) { let nm = droneVal(cat); if (cat === "frame" && !nm && meta.name) { const fb = String(meta.drone.fbrand || "").trim(); nm = partStr(fb && !meta.name.toLowerCase().includes(fb.toLowerCase()) ? fb : "", meta.name); } return nm; }
function withDrone(d, fn) { const keep = meta.drone, kn = meta.name; meta.drone = d; try { return fn(); } finally { meta.drone = keep; meta.name = kn; } }
function partTotals(P) {
  let now = 0, all = 0, bad = 0, chk = 0;
  (P || []).forEach((p) => { const c = parseFloat(p.cost); if (!isNaN(c)) { now += c; all += c; } (p.history || []).forEach((h) => { const hc = parseFloat(h.cost); if (!isNaN(hc)) all += hc; }); if (p.status === "broken") bad++; else if (p.status === "check") chk++; });
  return { now, all, bad, chk };
}
function partBadge(x) { const t = partTotals(x.parts); return t.bad ? `<span class="pbad">${t.bad} broken</span>` : t.chk ? `<span class="pchk">${t.chk} to check</span>` : ""; }

function renderParts() {
  const rows = partRows(), t = partTotals(meta.parts);
  $("#ptList").innerHTML = rows.length ? rows.map((r) => {
    const st = P_STATUS[(r.p && r.p.status) || "ok"];
    return `<button class="ptr" data-pcat="${esc(r.cat)}" data-pid="${esc(r.p ? r.p.id : "")}"><i style="background:${st[1]}" title="${st[0]}"></i><span class="ptl">${esc(r.label)}</span><span class="ptn">${esc(r.name || "—")}</span><span class="ptc">${esc(money(r.p && r.p.cost))}</span></button>`;
  }).join("") : '<div class="msg">Fill in the drone details, or add a part.</div>';
  $("#ptTot").innerHTML = t.now || t.all ? `Parts now <b>${esc(money(t.now))}</b>${t.all > t.now ? ` · spent in total <b>${esc(money(t.all))}</b>` : ""}` : "";
  $("#ptWarn").innerHTML = t.bad || t.chk ? [t.bad ? `<span class="pbad">${t.bad} broken</span>` : "", t.chk ? `<span class="pchk">${t.chk} to check</span>` : ""].join(" ") : "";
}

let pEd = null; // { cat, p (copy), isNew }
function openPart(cat, pid) {
  const base = cat === "other" ? (meta.parts || []).find((q) => q.id === pid) : partOf(cat);
  const p = base ? JSON.parse(JSON.stringify(base)) : { id: "p" + Date.now().toString(36), cat, status: "ok", cost: "", at: "", note: "", history: [] };
  if (cat === "other" && !base) { p.label = ""; p.name = ""; }
  pEd = { cat, p, isNew: !base };
  const ci = catInfo(cat);
  $("#paTitle").textContent = cat === "other" ? (base ? p.label || "Part" : "New part") : ci[1];
  $("#paName").textContent = cat === "other" ? "" : partName(cat) || "Not filled in yet: set it in Edit drone, or with Replace.";
  $("#paOther").hidden = cat !== "other";
  $("#pa_label").value = p.label || ""; $("#pa_name").value = p.name || "";
  $("#paStatus").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.ps === (p.status || "ok")));
  $("#pa_cost").value = p.cost ?? ""; $("#pa_at").value = p.at || ""; $("#pa_note").value = p.note || "";
  $("#paCur").textContent = CUR_SYM;
  $("#paRepl").hidden = true; $("#paDel").hidden = cat !== "other" || !base; $("#paDel").textContent = "Remove"; delete $("#paDel").dataset.sure;
  $("#paReplBtn").hidden = cat === "other" && !base; $("#paMsg").textContent = "";
  $("#paHist").innerHTML = (p.history || []).length ? `<span class="lk">REPLACED</span>` + p.history.slice().reverse().map((h) => `<div class="phr"><b>${esc(h.name || "—")}</b><span>${esc([h.from ? "from " + h.from : "", h.to ? "to " + h.to : "", money(h.cost), h.reason].filter(Boolean).join(" · "))}</span></div>`).join("") : "";
  open("#dPart");
}
function fillRepl() {
  const cat = pEd.cat, ci = catInfo(cat), d = meta.drone;
  const today = localDay();
  if (cat === "other") $("#prFields").innerHTML = `<input class="t" data-rk="name" placeholder="new part" value="${esc(pEd.p.name || "")}" aria-label="New part" autocomplete="off">`;
  else $("#prFields").innerHTML = ci[2].map(([k, ph, bl]) => k === "rx" ? `<select class="s" data-rk="rx" aria-label="Receiver system">${["", "ELRS", "TBS Crossfire", "TBS Tracer", "Other"].map((o) => `<option${(d.rx || "") === o ? " selected" : ""}>${o || "—"}</option>`).join("")}</select>` : `<input class="t" data-rk="${k}" ${bl ? `data-bl="${bl}"` : ""} placeholder="${ph}" value="${esc(d[k] || "")}" aria-label="New ${ph}" autocomplete="off">`).join("");
  $("#prFields").style.gridTemplateColumns = cat === "motors" ? "1.3fr 1fr 1fr" : cat === "other" ? "1fr" : "1fr 1.2fr";
  $("#pr_cost").value = ""; $("#pr_at").value = today; $("#pr_why").value = "";
  $("#paRepl").hidden = false;
}
function readPart() {
  const p = pEd.p;
  p.status = ($("#paStatus .on") || {}).dataset ? $("#paStatus .on").dataset.ps : "ok";
  p.cost = $("#pa_cost").value.trim(); p.at = $("#pa_at").value; p.note = $("#pa_note").value.trim();
  if (pEd.cat === "other") { p.label = $("#pa_label").value.trim(); p.name = $("#pa_name").value.trim(); }
  return p;
}
function storePart(p) {
  meta.parts = meta.parts || [];
  const i = meta.parts.findIndex((q) => q.id === p.id);
  if (i >= 0) meta.parts[i] = p; else meta.parts.push(p);
}
$("#paStatus").onclick = (e) => { const b = e.target.closest("[data-ps]"); if (!b) return; $("#paStatus").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); };
$("#paSave").onclick = () => {
  const p = readPart();
  if (pEd.cat === "other" && !p.label && !p.name) { $("#paMsg").textContent = "Give the part a name."; $("#pa_label").focus(); return; }
  const before = pEd.isNew ? null : (meta.parts || []).find((q) => q.id === p.id);
  if (p.status !== "ok" && (!before || before.status !== p.status)) addLog({ kind: "repair", title: `${pEd.cat === "other" ? p.label || p.name : catInfo(pEd.cat)[1]}: ${P_STATUS[p.status][0].toLowerCase()}`, text: p.note || "" });
  if (pEd.isNew && pEd.cat === "other") addLog({ kind: "parts", title: `Added: ${[p.label, p.name].filter(Boolean).join(" · ")}`, text: [money(p.cost), p.note].filter(Boolean).join(" · ") });
  storePart(p); $("#dPart").classList.remove("open"); syncView(); scheduleSave();
};
$("#paReplBtn").onclick = fillRepl;
$("#prGo").onclick = () => {
  const p = readPart(), cat = pEd.cat, d = meta.drone;
  const oldName = cat === "other" ? p.name : partName(cat);
  const vals = {}; $("#prFields").querySelectorAll("[data-rk]").forEach((el) => (vals[el.dataset.rk] = el.value.trim()));
  if (cat === "other") { if (!vals.name) { $("#paMsg").textContent = "Write the new part."; return; } }
  else if (!Object.values(vals).some(Boolean)) { $("#paMsg").textContent = "Write the new part."; return; }
  const when = $("#pr_at").value || localDay(), why = $("#pr_why").value.trim();
  if (oldName || p.cost) (p.history = p.history || []).push({ name: oldName, cost: p.cost, from: p.at || "", to: when, reason: why });
  if (cat === "other") p.name = vals.name; else Object.assign(d, vals);
  p.cost = $("#pr_cost").value.trim(); p.at = when; p.status = "ok";
  storePart(p);
  const newName = cat === "other" ? p.name : partName(cat), label = cat === "other" ? p.label || "Part" : catInfo(cat)[1];
  addLog({ kind: "parts", title: `${label}: ${oldName || "—"} → ${newName}`, text: [why, money(p.cost)].filter(Boolean).join(" · ") });
  $("#dPart").classList.remove("open"); syncDrone(); syncView(); scheduleSave();
};
$("#paDel").onclick = () => {
  const b = $("#paDel"); if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "Sure?"; return; }
  meta.parts = (meta.parts || []).filter((q) => q.id !== pEd.p.id); $("#dPart").classList.remove("open"); syncView(); scheduleSave();
};
$("#ptList").onclick = (e) => { const r = e.target.closest("[data-pcat]"); if (r) openPart(r.dataset.pcat, r.dataset.pid); };
$("#ptAdd").onclick = () => openPart("other");
$("#setCur").onchange = (e) => { CUR_SYM = e.target.value; try { localStorage.setItem("ddb-cur", CUR_SYM); } catch (err) {} syncView(); };
$("#setCur").value = CUR_SYM;
