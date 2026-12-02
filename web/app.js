// Darstellung des Kennzahlenkatalogs. Alle Inhalte kommen aus window.KATALOG
// (data/katalog.js, erzeugt aus dem Python-Modell). Hier wird nur angezeigt.
(() => {
  "use strict";
  const K = window.KATALOG;
  if (!K) {
    document.body.insertAdjacentHTML("afterbegin", "<p style='padding:16px'>data/katalog.js fehlt – bitte <code>uv run niklas-web</code> ausführen.</p>");
    return;
  }
  const { stamm: ST, kennzahlen: I, sportarten: SP, abgeleitet: AB } = K;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const QCLS = { A: "qA", B: "qB", C: "qC", M: "qM" };
  const badge = (q, extra = "") => `<span class="q ${QCLS[q]}" title="${esc(ST.qualitaet[q])}"${extra}>${q}</span>`;
  const slug = (id) => id.replace("Ö", "oe").toLowerCase();

  // ---------- Kopf ----------
  const V = AB.verfuegbarkeit;
  $("headline").textContent = `${V.sofort || 0} von ${AB.anzahl} Kennzahlen lassen sich heute ohne neue Erhebung berechnen`;
  $("figs").innerHTML = Object.entries(ST.verfuegbarkeit)
    .map(([k, v]) => `<div class="fg"><div class="num">${V[k] || 0}</div><span>${esc(v.label)}<br>${esc(v.detail)}</span></div>`).join("");
  const qfill = { A: "var(--skyink)", B: "color-mix(in srgb,var(--skyink) 60%,transparent)", C: "color-mix(in srgb,var(--skyink) 25%,transparent)", M: "repeating-linear-gradient(135deg,var(--skyink) 0 3px,transparent 3px 6px)" };
  $("qbar").innerHTML = Object.keys(ST.qualitaet).map((k) => {
    const n = AB.qualitaet[k] || 0;
    return n ? `<i style="width:${(n / AB.anzahl) * 100}%;background:${qfill[k]}"></i>` : "";
  }).join("");
  $("qleg").innerHTML = Object.entries(ST.qualitaet).map(([k, v]) => `<span><b>${k}</b> ${AB.qualitaet[k] || 0}× ${esc(v)}</span>`).join("");

  // ---------- Tafel und Steckbrief ----------
  let who = "Alle";
  let sel = null;
  const fits = (x) => who === "Alle" || x.nutzung.some((n) => n.gruppe === who);
  const fw = $("fWho");
  fw.insertAdjacentHTML("beforeend", ["Alle", ...ST.nutzergruppen].map((w) => `<button class="chip" data-w="${esc(w)}" aria-pressed="${w === who}">${esc(w)}</button>`).join(""));
  fw.addEventListener("click", (e) => {
    const b = e.target.closest("[data-w]");
    if (!b) return;
    who = b.dataset.w;
    fw.querySelectorAll("[data-w]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.w === who));
    if (!sel || !fits(sel)) sel = I.find(fits) || null;
    render();
  });

  const board = $("board");
  board.addEventListener("click", (e) => {
    const b = e.target.closest(".ind");
    if (!b) return;
    sel = I.find((x) => x.id === b.dataset.id);
    try { history.replaceState(null, "", "#" + slug(sel.id)); } catch (_) { /* file:// */ }
    render();
    if (innerWidth < 1000) {
      const p = $("panel");
      p.scrollIntoView({ behavior: "smooth" });
      p.classList.add("flash");
      setTimeout(() => p.classList.remove("flash"), 700);
    }
  });

  function render() {
    const av = Object.entries(ST.verfuegbarkeit);
    board.innerHTML =
      `<div class="bhead"><div>Dimension</div>${av.map(([, v]) => `<div>${esc(v.label)}<small>${esc(v.detail)}</small></div>`).join("")}</div>` +
      ST.dimensionen.map((d) => `<div class="brow"><div class="dim">${esc(d)}</div>${av.map(([k, v]) =>
        `<div class="cell" data-l="${esc(v.label)}">${I.filter((x) => x.dimension === d && x.verfuegbarkeit === k).map((x) =>
          `<button class="ind${sel && sel.id === x.id ? " on" : ""}${fits(x) ? "" : " dim0"}" data-id="${esc(x.id)}" aria-pressed="${!!sel && sel.id === x.id}"><code>${esc(x.id)}</code><span>${esc(x.name)}</span>${badge(x.qualitaet)}</button>`).join("")}</div>`).join("")}</div>`).join("");

    const p = $("panel");
    if (!sel) { p.innerHTML = "<p>Für diese Nutzergruppe ist noch keine Kennzahl zugeordnet.</p>"; return; }
    const x = sel;
    const vf = ST.verfuegbarkeit[x.verfuegbarkeit];
    p.innerHTML = `<div class="idl">${esc(x.id)} · ${esc(x.dimension)}</div><h2>${esc(x.name)}</h2><p class="def">${esc(x.definition)}</p>
      <h3>Wer entscheidet damit was?</h3><ul class="who">${x.nutzung.map((n) => `<li><b>${esc(n.gruppe)}</b>${esc(n.entscheidung)}</li>`).join("")}</ul>
      <dl>
       <dt>Verfügbarkeit</dt><dd>${esc(vf.label)} (${esc(vf.detail)})</dd>
       <dt>Datenqualität</dt><dd>${badge(x.qualitaet, ' style="display:inline-grid;vertical-align:middle;margin-right:6px"')}${esc(ST.qualitaet[x.qualitaet])}</dd>
       <dt>Sportartbezug</dt><dd><b>${esc(ST.sportartbezug[x.sportartbezug])}</b>. ${esc(x.sportartbezug_text)}</dd>
       <dt>Indikatortyp</dt><dd>${esc(x.typ)}</dd>
       <dt>Datenquellen</dt><dd>${x.quellen.map(esc).join(", ")}</dd>
       <dt>Aufwand</dt><dd>${esc(x.aufwand)}</dd>
       <dt>SDG-Bezug</dt><dd>${esc(x.sdg)}</dd>
       <dt>Literatur</dt><dd>${esc(x.literatur)}</dd>
      </dl>
      <div class="warn"><b>Grenze:</b> ${esc(x.grenze)}</div>`;
  }

  // ---------- Sportart-Profil ----------
  const spg = $("spg");
  const cluster = [...new Set(SP.map((s) => s.cluster))];
  spg.innerHTML = cluster.map((c) => `<div><b>${esc(c)}</b>${SP.filter((s) => s.cluster === c)
    .map((s) => `<button class="chip" data-s="${esc(s.name)}" aria-pressed="false">${esc(s.name)}</button>`).join("")}</div>`).join("");
  $("nsp").textContent = SP.length;
  let sp = SP[0];
  spg.addEventListener("click", (e) => {
    const b = e.target.closest("[data-s]");
    if (!b) return;
    sp = SP.find((s) => s.name === b.dataset.s);
    renderSp();
  });

  function renderSp() {
    const s = sp;
    spg.querySelectorAll("[data-s]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.s === s.name));
    const meter = (v) => `<span class="meter" role="img" aria-label="${esc(AB.skala[v])}">${[1, 2, 3].map((j) => `<i class="${j <= v ? "f" : ""}"></i>`).join("")}</span>${esc(AB.skala[v])}`;
    $("pmerk").innerHTML = `<div class="idl">${esc(s.verband)}</div><h2>${esc(s.name)}</h2>
      <dl>
       <dt>Cluster</dt><dd>${esc(s.cluster)}</dd>
       <dt>Vergleich mit</dt><dd>${s.vergleichsgruppe.length ? esc(s.vergleichsgruppe.join(", ")) : "(weitere SSK-Sportarten des Clusters)"}</dd>
       <dt>Setting</dt><dd>${esc(s.setting)}</dd>
       <dt>Olympisch</dt><dd>${s.olympisch ? "ja" : "nein"}</dd>
       <dt>Paralympisch</dt><dd>${s.paralympisch ? "ja" : "nein"}</dd>
       ${Object.entries(ST.merkmale).map(([k, label]) => `<dt>${esc(label)}</dt><dd>${meter(s.merkmale[k])}</dd>`).join("")}
      </dl>
      <p class="note" style="margin:0">Merkmale sind Platzhalter zur Diskussion.</p>`;
    const eb = AB.ebenen[s.name];
    $("plv").innerHTML = `<h3 style="margin-bottom:12px">Welche Kennzahlen gibt es für ${esc(s.name)} und auf welcher Ebene?</h3><div class="lv">${Object.entries(ST.ebenen).map(([key, l]) => {
      const xs = I.filter((x) => eb[x.id] === key);
      return `<div class="${key === "national" ? "nat" : ""}"><div class="num">${xs.length}</div><h3>${esc(l.label)}</h3><small>${esc(l.detail)}</small><ul>${xs.map((x) => `<li><code>${esc(x.id)}</code>${esc(x.name)}</li>`).join("")}</ul></div>`;
    }).join("")}</div>`;
  }

  // ---------- Datenmatrix, Steuerung, Legende ----------
  $("matrix").innerHTML = `<thead><tr><th>Kennzahl</th>${ST.datenquellen.map((q) => `<th class="c">${esc(q)}</th>`).join("")}</tr></thead><tbody>${I.map((x) =>
    `<tr><td><b>${esc(x.id)}</b> ${esc(x.name)}</td>${ST.datenquellen.map((q) => `<td class="c">${x.quellen.includes(q) ? '<span class="dot" role="img" aria-label="genutzt"></span>' : ""}</td>`).join("")}</tr>`).join("")}</tbody>`;
  $("cols").innerHTML = Object.entries(ST.steuerung).map(([k, c]) =>
    `<div class="col"><h3>${esc(c.titel)}</h3><p>${esc(c.text)}</p><div class="tag">In diesem Prototyp: ${esc((AB.steuerung[k] || []).join(", ") || "–")}</div></div>`).join("");
  $("legend").innerHTML = Object.entries(ST.qualitaet).map(([k, v]) => `<div>${badge(k)}<span>${esc(v)}</span></div>`).join("");

  // ---------- Start ----------
  const h = location.hash.slice(1);
  sel = I.find((x) => slug(x.id) === h) || I.find((x) => x.id === "E1") || I[0];
  render();
  renderSp();
})();
