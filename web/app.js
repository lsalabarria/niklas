// Darstellung des Kennzahlenkatalogs. Alle Inhalte kommen aus window.KATALOG
// (data/katalog.js, erzeugt aus dem Python-Modell). Hier wird nur angezeigt.
(() => {
  "use strict";
  const K = window.KATALOG;
  if (!K) {
    document.body.insertAdjacentHTML("afterbegin", "<p style='padding:16px'>data/katalog.js fehlt – bitte <code>uv run niklas-web</code> ausführen.</p>");
    return;
  }
  const { stamm: ST, kennzahlen: I, sportarten: SP, quellen: QL = [], abgeleitet: AB } = K;
  const QM = Object.fromEntries(QL.map((q) => [q.id, q]));
  const IM = Object.fromEntries(I.map((x) => [x.id, x]));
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
  $("qleg").innerHTML = Object.entries(ST.qualitaet).map(([k, v]) => `<span>${badge(k)}<b>${AB.qualitaet[k] || 0}×</b> ${esc(v)}</span>`).join("");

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
  const stacked = () => $("panel").getBoundingClientRect().top > board.getBoundingClientRect().top + 40;
  board.addEventListener("click", (e) => {
    const b = e.target.closest(".ind");
    if (!b) return;
    sel = I.find((x) => x.id === b.dataset.id);
    try { history.replaceState(null, "", "#" + slug(sel.id)); } catch (_) { /* file:// */ }
    render();
    if (stacked()) {
      const p = $("panel");
      p.scrollIntoView({ behavior: "smooth" });
      p.classList.add("flash");
      setTimeout(() => p.classList.remove("flash"), 700);
    }
  });

  function render() {
    const av = Object.entries(ST.verfuegbarkeit);
    board.innerHTML =
      `<div class="bhead">${av.map(([, v]) => `<div>${esc(v.label)}<small>${esc(v.detail)}</small></div>`).join("")}</div>` +
      ST.dimensionen.map((d) => `<div class="brow"><div class="dim">${esc(d)}</div>${av.map(([k, v]) =>
        `<div class="cell" data-l="${esc(v.label)}">${I.filter((x) => x.dimension === d && x.verfuegbarkeit === k).map((x) =>
          `<button class="ind${sel && sel.id === x.id ? " on" : ""}${fits(x) ? "" : " dim0"}" data-id="${esc(x.id)}" aria-pressed="${!!sel && sel.id === x.id}"><code>${esc(x.id)}</code><span>${esc(x.name)}</span>${badge(x.qualitaet)}</button>`).join("")}</div>`).join("")}</div>`).join("");

    markSide();
    renderBerechnung();
    const p = $("panel");
    if (!sel) { p.innerHTML = "<p>Für diese Nutzergruppe ist noch keine Kennzahl zugeordnet.</p>"; return; }
    const x = sel;
    const vf = ST.verfuegbarkeit[x.verfuegbarkeit];
    p.innerHTML = `<div class="idl">${esc(x.id)} · ${esc(x.dimension)}</div><h2>${esc(x.name)}</h2>
      <div class="einheit"><span>Einheit</span>${esc(x.einheit)}</div>
      <p class="def">${esc(x.definition)} <a href="#b-${slug(x.id)}" class="blink">Berechnung ansehen →</a></p>
      ${x.abgrenzung ? `<div class="warn" style="margin-bottom:14px"><b>Abgrenzung${x.abgeleitet_von ? ` · abgeleitet von <a href="#${slug(x.abgeleitet_von)}" data-goto="${esc(x.abgeleitet_von)}">${esc(x.abgeleitet_von)}</a>` : ""}:</b> ${esc(x.abgrenzung)}</div>` : ""}
      <h3>Wer nutzt das wofür?</h3><ul class="who">${x.nutzung.map((n) => `<li><b>${esc(n.gruppe)} <span class="zw zw-${esc(n.zweck)}">${esc(ST.zwecke[n.zweck])}</span></b>${esc(n.verwendung)}</li>`).join("")}</ul>
      <dl>
       <dt>Verfügbarkeit</dt><dd>${esc(vf.label)} (${esc(vf.detail)})</dd>
       <dt>Datenqualität</dt><dd>${badge(x.qualitaet, ' style="display:inline-grid;vertical-align:middle;margin-right:6px"')}${esc(ST.qualitaet[x.qualitaet])}</dd>
       <dt>Sportartbezug</dt><dd><b>${esc(ST.sportartbezug[x.sportartbezug])}</b>. ${esc(x.sportartbezug_text)}</dd>
       <dt>Indikatortyp</dt><dd>${esc(x.typ)} <span class="note">· ${esc(ST.indikatortypen[x.typ])}</span></dd>
       <dt>Datenquellen</dt><dd>${x.quellen.map(esc).join(", ")}</dd>
       <dt>Belastung</dt><dd><b>${esc(x.belastung)}</b>. ${esc(x.belastung_text)}</dd><dt>Aufbau</dt><dd><b>${esc(x.aufbau)}</b>. ${esc(x.aufbau_text)}</dd>
       <dt>SDG-Bezug</dt><dd>${esc(x.sdg)}</dd>
       <dt>Literatur</dt><dd><ul class="lits">${x.literatur.map((qid) => {
         const q = QM[qid];
         return `<li><a href="#q-${esc(qid)}" data-q="${esc(qid)}">${esc(q ? q.kurz : qid)}</a></li>`;
       }).join("")}</ul>${x.literatur_hinweis ? `<span class="note">${esc(x.literatur_hinweis)}</span>` : ""}</dd>
      </dl>
      <div class="warn"><b>Grenze:</b> ${esc(x.grenze)}</div>`;
  }

  // ---------- Sportarten ----------
  const OLY = { sommer: "Sommer", winter: "Winter", teilweise: "teilweise", nein: "nein" };
  const PARA = { ja: "ja", teilweise: "teilweise", nein: "nein" };
  let spFilter = "alle";
  let spSuche = "";
  let sp = SP.find((s) => s.name === "Fußball") || SP[0];
  $("nsp").textContent = SP.length;
  if (!SP.some((s) => s.olympisch === "nein")) document.querySelector('#fSp [data-o="nein"]').remove();
  const sptab = $("sptab");
  function renderSpTab() {
    const q = spSuche.toLowerCase();
    const rows = SP.filter((s) => (spFilter === "alle" || s.olympisch === spFilter) &&
      (!q || `${s.name} ${s.verbaende.join(" ")}`.toLowerCase().includes(q)));
    sptab.innerHTML = `<thead><tr><th>Sportart (SSK)</th><th>Spitzenverband</th><th>Olympia</th><th>Para</th><th class="c" title="Kennzahlen auf Ebene der Sportart">Kennz.</th></tr></thead><tbody>${rows.map((s) =>
      `<tr data-s="${esc(s.name)}" tabindex="0"${s === sp ? ' class="on" aria-selected="true"' : ""}><td><b>${esc(s.name)}</b></td><td>${s.verbaende.length ? esc(s.verbaende.join(", ")) : '<span class="note">–</span>'}</td><td>${esc(OLY[s.olympisch])}</td><td>${esc(PARA[s.paralympisch])}</td><td class="c">${s.anzahl_sportart}</td></tr>`).join("") ||
      '<tr><td colspan="5">Keine Sportart gefunden.</td></tr>'}</tbody>`;
  }
  const waehle = (tr) => { if (!tr) return; sp = SP.find((s) => s.name === tr.dataset.s); renderSpTab(); renderSp(); if (stacked2()) $("pcard").scrollIntoView({ behavior: "smooth", block: "start" }); };
  const stacked2 = () => $("pcard").getBoundingClientRect().top > sptab.getBoundingClientRect().top + 40;
  sptab.addEventListener("click", (e) => waehle(e.target.closest("tr[data-s]")));
  sptab.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); waehle(e.target.closest("tr[data-s]")); } });
  const fsp = $("fSp");
  fsp.addEventListener("click", (e) => {
    const b = e.target.closest("[data-o]");
    if (!b) return;
    spFilter = b.dataset.o;
    fsp.querySelectorAll("[data-o]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderSpTab();
  });
  $("spq").addEventListener("input", (e) => { spSuche = e.target.value.trim(); renderSpTab(); });

  function renderSp() {
    const s = sp;
    const eb = AB.ebenen[s.name];
    const gruppen = Object.entries(ST.ebenen).map(([key, l]) => [key, l, I.filter((x) => eb[x.id] === key)]).filter(([, , xs]) => xs.length);
    $("pcard").innerHTML = `<div class="idl">SSK-Sportart</div><h2>${esc(s.name)}</h2>
      <dl>
       <dt>Spitzenverband</dt><dd>${s.verbaende.length ? s.verbaende.map((v) => `${esc(v)} <span class="note">(${esc(s.verbaende_kategorie[v])})</span>`).join("<br>") : "kein eigener DOSB-Spitzenverband"}</dd>
       <dt>Olympisch</dt><dd>${esc(ST.olympisch[s.olympisch])}</dd>
       <dt>Paralympisch</dt><dd>${esc(ST.paralympisch[s.paralympisch])}</dd>
      </dl>
      ${s.hinweis ? `<p class="note">${esc(s.hinweis)}</p>` : ""}
      <h3>Kennzahlen nach Ebene</h3>
      <div class="lv">${gruppen.map(([key, l, xs]) => `<div class="${key === "national" || key === "keine" ? "nat" : ""}"><div class="num">${xs.length}</div><h3>${esc(l.label)}</h3><small>${esc(l.detail)}</small><ul>${xs.map((x) => `<li><a href="#${slug(x.id)}" data-goto="${esc(x.id)}"><code>${esc(x.id)}</code>${esc(x.name)}</a></li>`).join("")}</ul></div>`).join("")}</div>`;
  }

  // ---------- Datenmatrix, Steuerung, Legende ----------
  // x_{i} → tiefgestellt, x^{2} → hochgestellt; innerste Klammern zuerst, damit Verschachtelung klappt
  const fxq = (s) => {
    let h = esc(s), vor;
    do { vor = h; h = h.replace(/_\{([^{}]*)\}/g, "<sub>$1</sub>").replace(/\^\{([^{}]*)\}/g, "<sup>$1</sup>"); } while (h !== vor);
    return h;
  };
  const DQ = ST.datenquellen;
  $("matrix").innerHTML = `<thead><tr><th>Kennzahl</th>${DQ.map((q) => `<th class="c" title="${esc(q.titel)}"><a href="#dq-${slug(q.name).replace(/\W+/g, "-")}">${esc(q.name)}</a></th>`).join("")}</tr></thead><tbody>${I.map((x) =>
    `<tr><td><b>${esc(x.id)}</b> ${esc(x.name)}</td>${DQ.map((q) => `<td class="c">${x.quellen.includes(q.name) ? '<span class="dot" role="img" aria-label="genutzt"></span>' : ""}</td>`).join("")}</tr>`).join("")}</tbody>`;
  $("dq").innerHTML = DQ.map((q) => {
    const nutzer = I.filter((x) => x.quellen.includes(q.name));
    return `<article class="dq" id="dq-${slug(q.name).replace(/\W+/g, "-")}">
      <h3>${esc(q.name)} <span class="st st-${esc(q.status)}">${esc(ST.datenquellen_status[q.status])}</span></h3>
      <div class="dqt">${esc(q.titel)}</div>
      <p>${esc(q.beschreibung)}</p>
      ${q.annahmen ? `<div class="ann"><b>Annahmen</b><ul>${q.annahmen.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
      <dl><dt>Träger</dt><dd>${esc(q.traeger)}</dd><dt>Rhythmus</dt><dd>${esc(q.rhythmus)}</dd></dl>
      <h4 class="vwh">Geht ein in</h4>
      <ul class="vw">${nutzer.map((x) => {
        const sy = ((K.berechnungen || []).find((b) => b.id === x.id) || { terme: [] }).terme.filter((t) => t.art === "daten" && t.quelle === q.name).map((t) => fxq(t.symbol));
        return `<li><a href="#b-${slug(x.id)}"><code>${esc(x.id)}</code> ${esc(x.name)}</a>${sy.length ? `<span class="sym">${sy.join("; ")}</span>` : ""}</li>`;
      }).join("")}</ul>
    </article>`;
  }).join("");
  // Spalte unter dem Mauszeiger hervorheben
  const mx = $("matrix");
  mx.addEventListener("mouseover", (e) => {
    const c = e.target.closest("td.c,th.c");
    mx.querySelectorAll(".hl").forEach((x) => x.classList.remove("hl"));
    if (!c) return;
    const i = c.cellIndex + 1;
    mx.querySelectorAll(`tr > :nth-child(${i})`).forEach((x) => x.classList.add("hl"));
  });
  mx.addEventListener("mouseleave", () => mx.querySelectorAll(".hl").forEach((x) => x.classList.remove("hl")));
  const LA = K.laender || [];
  $("cols").innerHTML = Object.entries(ST.steuerung).map(([k, c]) => {
    const laender = [...new Set(LA.filter((b) => b.baustein === k).map((b) => b.land))];
    return `<div class="col"><h3>${esc(c.titel)}</h3><p>${esc(c.text)}</p><div class="tag">Beispiele: ${esc(laender.join(", ") || "–")}<br>In diesem Prototyp: ${esc((AB.steuerung[k] || []).join(", ") || "–")}</div></div>`;
  }).join("");
  let laFilter = "alle";
  const fla = $("fLa");
  fla.innerHTML = [["alle", "Alle"], ...Object.entries(ST.steuerung).map(([k, c]) => [k, c.titel])]
    .map(([k, l]) => `<button class="chip" data-b="${esc(k)}" aria-pressed="${k === laFilter}">${esc(l)}</button>`).join("");
  function renderLa() {
    $("las").innerHTML = LA.filter((b) => laFilter === "alle" || b.baustein === laFilter).map((b) => `<article class="la">
      <div class="la-kopf"><span class="la-land">${esc(b.land)}</span><span class="bs bs-${esc(b.baustein)}">${esc(ST.steuerung[b.baustein].titel)}</span></div>
      <h3>${esc(b.instrument)}</h3>
      <div class="dqt">${esc(b.organisation)} · ${esc(b.stand)}</div>
      <p>${esc(b.beschreibung)}</p>
      <div class="ann"><b>Lehre für die Systematik</b><br>${esc(b.lehre)}</div>
      <dl><dt>Bezug</dt><dd>${b.kennzahlen.map((id) => `<a href="#${slug(id)}" data-goto="${esc(id)}">${esc(id)}</a>`).join(", ")}</dd>
      <dt>Quellen</dt><dd><ul class="laq">${b.quellen.map((q) => `<li><a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.titel)}</a></li>`).join("")}</ul></dd></dl>
    </article>`).join("");
  }
  fla.addEventListener("click", (e) => {
    const b = e.target.closest("[data-b]");
    if (!b) return;
    laFilter = b.dataset.b;
    fla.querySelectorAll("[data-b]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderLa();
  });
  renderLa();

  // ---------- Literatur ----------
  let litMode = "zitiert";
  let litSuche = "";
  const lit = $("lit");
  function renderLit(hit) {
    const s = litSuche.toLowerCase();
    const zeigen = (q) => q.id === hit || ((litMode === "alle" || q.zitiert_in.length) &&
      (!s || `${q.kurz} ${q.titel} ${q.ort}`.toLowerCase().includes(s)));
    const qs = QL.filter(zeigen);
    lit.innerHTML = qs.length ? qs.map((q, i) => `<li id="q-${esc(q.id)}"${q.id === hit ? ' class="hit"' : ""}>
      <span class="typ">${i + 1}. · ${esc(q.typ)}</span>
      <b>${esc(q.kurz)}</b>
      <span class="ti">${q.url ? `<a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.titel)}</a>` : esc(q.titel)}</span>
      <span class="ort">${esc(q.ort)}</span>
      ${q.zitiert_in.length ? `<span class="kz">${q.zitiert_in.map((id) => `<button data-k="${esc(id)}" title="${esc(IM[id].name)}">${esc(id)}</button>`).join("")}</span>` : ""}
    </li>`).join("") : "<li>Keine Quelle gefunden.</li>";
  }
  const fl = $("fLit");
  fl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lit]");
    if (!b) return;
    litMode = b.dataset.lit;
    fl.querySelectorAll("[data-lit]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderLit();
  });
  $("litq").addEventListener("input", (e) => { litSuche = e.target.value.trim(); renderLit(); });
  // Literatur → Kennzahl
  lit.addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]");
    if (!b) return;
    zeigeKennzahl(b.dataset.k);
  });
  // Kennzahl → Literatur
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-q]");
    if (!a) return;
    e.preventDefault();
    zeige("literatur");
    try { history.replaceState(null, "", "#q-" + a.dataset.q); } catch (_) { /* file:// */ }
    renderLit(a.dataset.q);
    const li = $("q-" + a.dataset.q);
    if (li) li.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // ---------- Berechnung ----------
  const fx = fxq;
  const BM = Object.fromEntries((K.berechnungen || []).map((b) => [b.id, b]));
  const dqId = (name) => "dq-" + slug(name).replace(/\W+/g, "-");
  const HK = { daten: "Datenquelle", kennzahl: "Kennzahl", parameter: "Parameter", annahme: "Annahme" };
  $("hkleg").innerHTML = Object.entries(HK).map(([k, l]) => `<span class="hk hk-${k}">${l}</span>`).join("") +
    '<span class="note">Datenquellen verlinken auf ihre Beschreibung, Kennzahlen auf deren Berechnung.</span>';
  const herkunft = (t) => {
    if (t.art === "daten") return `<a class="hk hk-daten" href="#${dqId(t.quelle)}">${esc(t.quelle)}</a>`;
    if (t.art === "kennzahl") return `<a class="hk hk-kennzahl" href="#b-${slug(t.quelle)}">${esc(t.quelle)} ${esc(IM[t.quelle] ? IM[t.quelle].name : "")}</a>`;
    const lit = (t.literatur || []).map((q) => `<a href="#q-${esc(q)}" data-q="${esc(q)}">${esc(QM[q] ? QM[q].kurz : q)}</a>`).join(", ");
    return `<span class="hk hk-${esc(t.art)}">${HK[t.art]}</span>${t.quelle ? " " + esc(t.quelle) : ""}${lit ? " · " + lit : ""}`;
  };
  function renderBerechnung() {
    const x = sel;
    const b = x && BM[x.id];
    $("bdetail").innerHTML = !b ? "<p>Für diese Kennzahl ist noch keine Berechnung hinterlegt.</p>" : `<article class="bk">
      <div class="idl">${esc(x.id)} · ${esc(x.dimension)} · ${esc(x.typ)}</div>
      <h3>${esc(x.name)}</h3>
      <div class="einheit"><span>Einheit</span>${esc(x.einheit)}</div>
      <div class="fxs">${b.formeln.map((f) => `<div class="fxr"><div class="fxl">${esc(f.label)}</div><div class="fx">${fx(f.formel)}</div></div>`).join("")}</div>
      <h4>Bestandteile und Herkunft</h4>
      <div class="scroll"><table class="bt"><thead><tr><th>Symbol</th><th>Bedeutung</th><th>Herkunft</th></tr></thead><tbody>${b.terme.map((t) =>
        `<tr><td class="sym">${fx(t.symbol)}</td><td>${esc(t.bedeutung)}</td><td>${herkunft(t)}</td></tr>`).join("")}</tbody></table></div>
      <h4>Rechenschritte</h4>
      <ol class="steps">${b.schritte.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      ${b.hinweise ? `<div class="warn"><b>Hinweis:</b> ${fx(b.hinweise)}</div>` : ""}
    </article>`;
  }

  // ---------- Seitenleiste ----------
  const side = $("side");
  const SEK = [
    ["top", "Überblick und Datenqualität"],
    ["kennzahlen", "Kennzahlen", AB.anzahl],
    ["berechnung", "Berechnung"],
  ];
  const TABS = [["sportarten", "Sportarten", SP.length], ["daten", "Datenquellen", ST.datenquellen.length],
    ["laender", "Andere Länder", (K.laender || []).length], ["literatur", "Literatur", QL.length]];
  side.innerHTML = `<a class="brand" href="#top">Systematik zur Nachhaltigkeit in der Sportentwicklung</a>
    <div class="sidegrp">Kennzahlenkatalog</div><ol>${SEK.map(([id, label, n]) =>
    `<li><a href="#${id}" data-sek="${id}">${esc(label)}${n != null ? `<small>${n}</small>` : ""}</a>${id === "kennzahlen" ? `<div class="sub">${ST.dimensionen.map((d) =>
      `<b>${esc(d)}</b>${I.filter((x) => x.dimension === d).map((x) => `<a href="#${slug(x.id)}" data-side-k="${esc(x.id)}"><code>${esc(x.id)}</code><span>${esc(x.name)}</span></a>`).join("")}`).join("")}</div>` : ""}</li>`).join("")}</ol>
    <div class="sidegrp">Weitere Ansichten</div><ol>${TABS.map(([id, label, n]) => `<li><a href="#${id}" data-sek="${id}">${esc(label)}<small>${n}</small></a></li>`).join("")}</ol>`;
  function markSide() {
    side.querySelectorAll("[data-side-k]").forEach((a) => a.classList.toggle("on", !!sel && a.dataset.sideK === sel.id));
  }
  const btn = $("sidebtn");
  const scrim = $("scrim");
  const drawer = (auf) => {
    side.classList.toggle("open", auf);
    scrim.hidden = !auf;
    btn.setAttribute("aria-expanded", auf);
    btn.textContent = auf ? "Schließen" : "Gliederung";
  };
  btn.addEventListener("click", () => drawer(!side.classList.contains("open")));
  scrim.addEventListener("click", () => drawer(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape") drawer(false); });
  side.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    drawer(false);
    if (a.dataset.sideK) {
      e.preventDefault();
      zeigeKennzahl(a.dataset.sideK);
    }
  });
  // aktueller Abschnitt
  const sekLinks = Object.fromEntries([...side.querySelectorAll("[data-sek]")].map((a) => [a.dataset.sek, a]));
  const io = new IntersectionObserver((es) => {
    if (view !== "katalog") return;
    es.forEach((en) => {
      if (!en.isIntersecting) return;
      Object.values(sekLinks).forEach((a) => a.classList.remove("cur"));
      sekLinks[en.target.id].classList.add("cur");
    });
  }, { rootMargin: "-35% 0px -60% 0px" });
  SEK.forEach(([id]) => $(id) && io.observe($(id)));

  // Verweise auf Kennzahlen (Sportart-Profil, Abgrenzung)
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-goto]");
    if (!g) return;
    e.preventDefault();
    zeigeKennzahl(g.dataset.goto);
  });

  // ---------- Ansichten (Tabs) ----------
  let view = null;
  function zeige(v) {
    if (v === view) return false;
    view = v;
    document.querySelectorAll("[data-view]").forEach((el) => { el.hidden = el.dataset.view !== v; });
    document.querySelectorAll("[data-only]").forEach((el) => { el.hidden = el.dataset.only !== v; });
    document.querySelectorAll("[data-tab]").forEach((t) => t.toggleAttribute("aria-current", t.dataset.tab === v));
    Object.values(sekLinks).forEach((a) => a.classList.toggle("cur", a.dataset.sek === v));
    return true;
  }
  const viewFuer = (hh) => hh === "sportarten" ? "sportarten"
    : (hh === "daten" || hh.startsWith("dq-")) ? "daten"
    : (hh === "laender" || hh === "steuerung") ? "laender"
    : (hh === "literatur" || hh === "quellen" || hh.startsWith("q-")) ? "literatur" : "katalog";
  function zeigeKennzahl(id, ziel) {
    zeige("katalog");
    sel = IM[id];
    if (!fits(sel)) { who = "Alle"; fw.querySelectorAll("[data-w]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.w === who)); }
    try { history.replaceState(null, "", "#" + (ziel === "berechnung" ? "b-" : "") + slug(sel.id)); } catch (_) { /* file:// */ }
    render();
    $(ziel === "berechnung" ? "berechnung" : stacked() ? "panel" : "kennzahlen").scrollIntoView({ behavior: "smooth" });
  }
  function aufHash() {
    const hh = decodeURIComponent(location.hash.slice(1));
    const k = I.find((x) => slug(x.id) === hh);
    if (k) { zeigeKennzahl(k.id); return; }
    const kb = hh.startsWith("b-") && I.find((x) => slug(x.id) === hh.slice(2));
    if (kb) { zeigeKennzahl(kb.id, "berechnung"); return; }
    const v = viewFuer(hh);
    const neu = zeige(v);
    const el = hh && document.getElementById(hh);
    if ((v === "katalog" && el && hh !== "katalog") || (v === "daten" && hh.startsWith("dq-") && el)) el.scrollIntoView();
    else if (neu) scrollTo(0, 0);
  }
  addEventListener("hashchange", aufHash);

  // ---------- Start ----------
  sel = I.find((x) => x.id === "E1") || I[0];
  render();
  renderSpTab();
  renderSp();
  renderLit();
  const start = decodeURIComponent(location.hash.slice(1));
  zeige(viewFuer(start));
  if (start.startsWith("q-")) { renderLit(start.slice(2)); const li = $(start); if (li) li.scrollIntoView({ block: "center" }); }
  else if (I.some((x) => slug(x.id) === start) || start.startsWith("b-") || start.startsWith("dq-")) aufHash();
})();
