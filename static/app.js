// OTEC · lògica de la web (sense dependències)
(function () {
  const BASE = document.currentScript.src.replace(/static\/app\.js.*$/, "");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  /* ---------- emmagatzematge: local + sincronització amb el full de Google ---------- */
  const LOCALS = ["sync", "cua", "intents"];          // claus que no es pugen com a «dades»
  const lsSet = (k, v) => { try { localStorage.setItem("otec:" + k, JSON.stringify(v)); } catch (e) {} };
  const llegeix = (k, d) => { try { const v = localStorage.getItem("otec:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const SYNC = () => llegeix("sync", null);
  function envia(p) {
    const cfg = SYNC();
    if (!cfg) return Promise.resolve(false);
    const cua = llegeix("cua", []);
    cua.push(p); lsSet("cua", cua);
    return buidaCua();
  }
  let enviant = false;
  async function buidaCua() {
    const cfg = SYNC();
    if (!cfg || enviant) return false;
    enviant = true;
    try {
      let cua = llegeix("cua", []);
      while (cua.length) {
        const r = await fetch(cfg.url, { method: "POST", body: JSON.stringify(Object.assign({ clau: cfg.clau }, cua[0])) });
        const j = await r.json();
        if (!j.ok) throw new Error(j.error || "error");
        cua = llegeix("cua", []).slice(1); lsSet("cua", cua);
      }
      estatSync("ok");
      return true;
    } catch (e) { estatSync("pendent"); return false; }
    finally { enviant = false; }
  }
  const desa = (k, v) => {
    const t = Date.now();
    lsSet(k, v); lsSet("_t:" + k, t);
    if (!LOCALS.includes(k)) envia({ accio: "kv", key: k, value: v, t });
  };
  async function sincronitza() {
    const cfg = SYNC();
    if (!cfg) return;
    estatSync("…");
    try {
      await buidaCua();
      const r = await fetch(cfg.url + "?clau=" + encodeURIComponent(cfg.clau));
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      Object.entries(j.kv).forEach(([k, o]) => {
        const tl = llegeix("_t:" + k, 0);
        if (o.t > tl) { lsSet(k, o.v); lsSet("_t:" + k, o.t); }
        else if (tl > o.t) envia({ accio: "kv", key: k, value: llegeix(k, null), t: tl });
      });
      lsSet("intents", j.intents);
      estatSync("ok");
    } catch (e) { estatSync(e.message === "clau" ? "clau" : "pendent"); }
  }
  function estatSync(e) {
    const el = document.getElementById("estat-sync");
    if (!el) return;
    const txt = { ok: "☁ Sincronitzat", "…": "☁ Sincronitzant…", pendent: "☁ Sense connexió (es guarda i s'enviarà)", clau: "⚠ Clau incorrecta" }[e] || "";
    el.textContent = txt; el.dataset.estat = e;
  }
  const avui = () => new Date().toISOString().slice(0, 10);
  const dades = (nom) => fetch(BASE + "static/" + nom).then((r) => r.json());
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const urlTema = (n) => `${BASE}tema/${String(n).padStart(2, "0")}/index.html`;
  const dataCurta = (d) => d.slice(5).split("-").reverse().join("/");

  /* ---------- fórmules ---------- */
  function mates(el) {
    if (!window.katex) return setTimeout(() => mates(el), 80);
    $$("span.math:not([data-ok])", el || document).forEach((s) => {
      try { katex.render(s.textContent, s, { displayMode: s.classList.contains("display"), throwOnError: false }); } catch (e) {}
      s.dataset.ok = 1;
    });
  }
  window.addEventListener("load", () => mates());

  const fixaBarra = () => document.documentElement.style.setProperty("--hb", $(".barra").offsetHeight + "px");
  fixaBarra(); addEventListener("resize", fixaBarra);

  /* ---------- comú: botó amunt, barra de lectura, lightbox ---------- */
  const amunt = $("#amunt");
  const barraLect = $("#progres-lectura");
  addEventListener("scroll", () => {
    amunt.classList.toggle("visible", scrollY > 600);
    if (document.body.classList.contains("tema")) {
      const h = document.documentElement.scrollHeight - innerHeight;
      barraLect.style.width = (h > 0 ? (100 * scrollY) / h : 0) + "%";
    }
  }, { passive: true });
  amunt.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

  const lb = $("#lightbox");
  const obre = (src) => { $("img", lb).src = src; lb.hidden = false; };
  lb.onclick = () => (lb.hidden = true);
  addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });

  // Classifica les imatges: infografies (ampliables) o icones en línia
  function classificaImatges(arrel) {
    $$(".contingut img", arrel).forEach((img) => {
      if (img.closest(".cap-ic, .toc-ic")) return;
      const p = img.parentElement;
      const enLinia = img.closest("td, th, summary") ||
        (p && p.tagName === "P" && p.textContent.trim().length > 0) ||
        /height:\s*0\.\d+cm/.test(img.getAttribute("style") || "");
      img.classList.add(enLinia ? "icona" : "gran");
      if (!enLinia) { img.loading = "lazy"; img.onclick = () => obre(img.src); }
    });
  }

  /* ---------- pàgina de tema ---------- */
  function paginaTema() {
    classificaImatges();
    const heroImg = $(".hero-img img");
    if (heroImg) heroImg.parentElement.onclick = () => obre(heroImg.src);

    let obs;
    const tabs = $$(".tab");
    const tema = +$("#marca-repas").dataset.tema;
    const mostra = (sec) => {
      if (!$("#" + sec)) sec = "guio";
      $$(".panell").forEach((p) => p.classList.toggle("actiu", p.id === sec));
      tabs.forEach((t) => t.classList.toggle("actiu", t.dataset.sec === sec));
      desa("ultim", { tema, sec, titol: $(".hero-tema h1").textContent, quan: Date.now() });
      espia();
    };
    const deHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (!h) return mostra("guio");
      const el = document.getElementById(h);
      const panell = el && el.closest(".panell");
      mostra(panell ? panell.id : h);
      if (el && !el.classList.contains("panell")) setTimeout(() => el.scrollIntoView(), 30);
      else if (scrollY > $(".hero-tema").offsetHeight) scrollTo(0, $(".hero-tema").offsetHeight);
    };
    addEventListener("hashchange", deHash);
    deHash();

    // índex lateral: marca l'apartat que s'està llegint
    function espia() {
      if (obs) obs.disconnect();
      const panell = $(".panell.actiu");
      if (!panell) return;
      const enll = $$(".toc a", panell);
      obs = new IntersectionObserver((ent) => {
        ent.forEach((e) => {
          if (e.isIntersecting) enll.forEach((a) => a.classList.toggle("viu", a.getAttribute("href") === "#" + e.target.id));
        });
      }, { rootMargin: "-130px 0px -65% 0px" });
      $$("h2.cap", panell).forEach((h) => obs.observe(h));
    }
    // al mòbil, l'índex es plega en triar un apartat
    $$(".toc a").forEach((a) => a.addEventListener("click", () => {
      if (innerWidth < 1060) a.closest("details").open = false;
    }));
    if (innerWidth < 1060) $$(".toc details").forEach((d) => (d.open = false));

    // repàs
    const btn = $("#marca-repas");
    const repassos = llegeix("repassos", {});
    const pinta = () => {
      const fet = (repassos[tema] || []).includes(avui());
      btn.textContent = fet ? "✓ Repassat avui" : "☐ Repassat avui";
      btn.classList.toggle("fet", fet);
    };
    btn.onclick = () => {
      const l = repassos[tema] || [];
      repassos[tema] = l.includes(avui()) ? l.filter((d) => d !== avui()) : [...l, avui()];
      desa("repassos", repassos); pinta();
    };
    pinta();

    // anterior / següent entre temes fets
    dades("temari.json").then((t) => {
      const fets = t.temes.filter((x) => x.fet);
      const i = fets.findIndex((x) => x.n === tema);
      const enll = (x, cls, txt) => `<a class="${cls}" href="${urlTema(x.n)}"><small>${txt}</small>${esc(x.titol)}</a>`;
      $(".peu-tema").innerHTML = (i > 0 ? enll(fets[i - 1], "ant", "← Tema " + fets[i - 1].n) : "") +
                                 (i < fets.length - 1 ? enll(fets[i + 1], "seg", "Tema " + fets[i + 1].n + " →") : "");
    });
  }

  /* ---------- inici ---------- */
  function paginaInici() {
    dades("temari.json").then((t) => {
      const repassos = llegeix("repassos", {});
      const respostes = llegeix("respostes", {});
      const fets = t.temes.filter((x) => x.fet);
      const totalPreg = fets.reduce((s, x) => s + (x.preguntes || 0), 0);
      const sabudes = Object.values(respostes).filter((r) => r.ultim === "ok").length;
      const nRepassos = Object.values(repassos).reduce((s, l) => s + l.length, 0);
      $("#xifres").innerHTML = [
        [`${fets.length}<small style="font-size:.9rem;opacity:.6">/${t.temes.length}</small>`, "temes preparats"],
        [totalPreg, "preguntes de tribunal"],
        [sabudes, "preguntes dominades"],
        [nRepassos, "repassos fets"],
      ].map(([v, e]) => `<div class="xifra"><b>${v}</b><span>${e}</span></div>`).join("");
      requestAnimationFrame(() => ($("#progres").style.width = (100 * fets.length / t.temes.length) + "%"));

      const ultim = llegeix("ultim", null);
      if (ultim) {
        const c = $("#continua");
        const noms = { guio: "guió", dossier: "dossier", fitxa: "fitxa" };
        c.href = urlTema(ultim.tema) + "#" + ultim.sec;
        c.innerHTML = `▶ Continua: <b>Tema ${ultim.tema}</b> · ${noms[ultim.sec] || ""}`;
        c.hidden = false;
      }

      const perBloc = {};
      t.temes.forEach((x) => (perBloc[x.bloc] = perBloc[x.bloc] || []).push(x));
      $("#blocs").innerHTML = Object.keys(t.blocs).map((b) => {
        const llista = perBloc[b] || [];
        const nf = llista.filter((x) => x.fet).length;
        return `<section class="bloc bloc-${b}" id="bloc-${b}">
          <div class="bloc-cap"><span class="bloc-lletra">${b}</span><h2>${esc(t.blocs[b])}</h2>
          <span class="compte">${nf}/${llista.length}</span></div>
          <div class="graella">${llista.map((x) => targeta(x, repassos[x.n] || [])).join("")}</div></section>`;
      }).join("");
    });
  }
  function targeta(x, rep) {
    if (!x.fet) return `<div class="tt pendent"><span class="tt-n">${x.n}</span><span class="tt-t">${esc(x.titol)}</span></div>`;
    const repas = rep.length
      ? `<span class="chip ok">✓ ${rep.length} repàs${rep.length > 1 ? "sos" : ""} · ${dataCurta(rep[rep.length - 1])}</span>`
      : `<span class="chip">Sense repassar</span>`;
    return `<a class="tt" href="${urlTema(x.n)}">
      <div class="tt-img" style="background-image:url('${BASE}${x.portada}')"><span class="tt-n">${x.n}</span></div>
      <div class="tt-cos"><div class="tt-t">${esc(x.titol)}</div>
      <div class="tt-meta"><span class="chip">📘 ${x.minuts} min</span><span class="chip">❓ ${x.preguntes}</span>${repas}</div></div></a>`;
  }

  /* ---------- simulacre ---------- */
  function paginaSimulacre() {
    let temari;
    dades("temari.json").then((t) => (temari = t));
    const hist = llegeix("simulacres", []);
    const pintaHist = () => ($("#historial").innerHTML = hist.slice(-15).reverse()
      .map((h) => `<li>${h.data}: ${h.bola.join(", ")}${h.triat ? ` → triat <b>${h.triat}</b>` : ""}</li>`).join("") || "<li>Encara cap.</li>");
    pintaHist();

    $("#tirar").onclick = () => {
      if (!temari) return;
      const bola = [];
      while (bola.length < 5) { const n = 1 + Math.floor(Math.random() * 71); if (!bola.includes(n)) bola.push(n); }
      bola.sort((a, b) => a - b);
      const info = (n) => temari.temes.find((x) => x.n === n);
      const entrada = { data: new Date().toLocaleString("ca"), bola, triat: null };
      hist.push(entrada); desa("simulacres", hist);
      $("#bola").innerHTML = bola.map((n, i) => {
        const x = info(n);
        const estat = !x ? "Fora de la llista" : x.fet ? "✓ Preparat" : "A la llista, pendent";
        return `<div class="bola-tema ${x ? "bloc-" + x.bloc : ""} ${x && x.fet ? "preparat" : ""}" style="animation-delay:${i * 90}ms">
          <span class="n">${n}</span><span class="tx">${x ? esc(x.titol) : "—"}</span>
          <span class="chip ${x && x.fet ? "ok" : ""}">${estat}</span>
          ${x && x.fet ? `<button class="btn" data-tria="${n}">Tria</button>` : ""}</div>`;
      }).join("");
      const preparats = bola.filter((n) => (info(n) || {}).fet).length;
      $("#bola").insertAdjacentHTML("beforeend", `<p class="seccio" style="text-transform:none;letter-spacing:0">${preparats} de 5 preparats</p>`);
      $$("[data-tria]").forEach((b) => (b.onclick = () => {
        entrada.triat = +b.dataset.tria; desa("simulacres", hist); pintaHist();
        $$(".bola-tema").forEach((el) => (el.style.opacity = el.contains(b) ? 1 : .45));
      }));
      $("#crono").hidden = false;
      pintaHist();
    };

    let fi = null, restant = 0, timer = null;
    const rel = $("#rellotge");
    const mostra = (ms) => {
      const s = Math.max(0, Math.round(ms / 1000));
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
      rel.textContent = (h ? h + ":" + String(m).padStart(2, "0") : String(m).padStart(2, "0")) + ":" + String(ss).padStart(2, "0");
      rel.classList.toggle("alerta", s <= 120);
    };
    const tic = () => {
      const r = fi - Date.now(); mostra(r);
      if (r <= 0) { clearInterval(timer); timer = null; if (navigator.vibrate) navigator.vibrate([300, 200, 300]); rel.textContent = "Temps!"; }
    };
    $$("#crono [data-min]").forEach((b) => (b.onclick = () => {
      clearInterval(timer); fi = Date.now() + b.dataset.min * 60000; timer = setInterval(tic, 250); tic();
      $("#pausa").textContent = "⏸ Pausa";
    }));
    $("#pausa").onclick = () => {
      if (timer) { clearInterval(timer); timer = null; restant = fi - Date.now(); $("#pausa").textContent = "▶ Continua"; }
      else if (restant > 0) { fi = Date.now() + restant; timer = setInterval(tic, 250); $("#pausa").textContent = "⏸ Pausa"; }
    };
    $("#reset").onclick = () => { clearInterval(timer); timer = null; restant = 0; rel.textContent = "--:--"; rel.classList.remove("alerta"); };
  }

  /* ---------- preguntes (targetes) ---------- */
  function paginaPreguntes() {
    dades("preguntes.json").then((totes) => {
      const res = llegeix("respostes", {});
      const sel = $("#f-tema");
      [...new Set(totes.map((p) => p.tema))].forEach((n) => {
        const p = totes.find((x) => x.tema === n);
        sel.insertAdjacentHTML("beforeend", `<option value="${n}">Tema ${n} · ${esc(p.titolTema)}</option>`);
      });
      let actual = null;
      const candidates = () => totes.filter((p) =>
        (!sel.value || p.tema === +sel.value) &&
        (!$("#f-fallades").checked || !res[p.id] || res[p.id].ultim === "ko"));
      const estat = () => {
        const c = candidates();
        const sabudes = c.filter((p) => res[p.id] && res[p.id].ultim === "ok").length;
        $("#p-estat").textContent = `${c.length} preguntes · ${sabudes} dominades`;
      };
      const seguent = () => {
        const c = candidates(); estat();
        if (!c.length) {
          $("#t-preg").textContent = "No hi ha preguntes amb aquest filtre. 🎉"; $("#t-tema").textContent = "";
          $("#mostra").hidden = true; $("#t-resp").hidden = true; $("#bé").hidden = $("#malament").hidden = true; return;
        }
        const pes = (p) => !res[p.id] ? 3 : res[p.id].ultim === "ko" ? 4 : 1;
        const bossa = c.flatMap((p) => Array(pes(p)).fill(p)).filter((p) => !actual || c.length === 1 || p.id !== actual.id);
        actual = bossa[Math.floor(Math.random() * bossa.length)];
        $("#t-tema").textContent = `Tema ${actual.tema} · ${actual.titolTema}`;
        $("#t-preg").textContent = actual.pregunta;
        const base = urlTema(actual.tema).replace("index.html", "");
        $("#t-resp").innerHTML = actual.resposta.replace(/src="img\//g, `src="${base}img/`);
        $("#t-resp").hidden = true;
        $("#mostra").hidden = false; $("#bé").hidden = $("#malament").hidden = true;
      };
      $("#mostra").onclick = () => {
        $("#t-resp").hidden = false; mates($("#t-resp")); classificaImatges($("#targeta"));
        $("#mostra").hidden = true; $("#bé").hidden = $("#malament").hidden = false;
      };
      const marca = (v) => {
        const r = res[actual.id] || { ok: 0, ko: 0 };
        r[v]++; r.ultim = v; res[actual.id] = r; desa("respostes", res); seguent();
      };
      $("#bé").onclick = () => marca("ok");
      $("#malament").onclick = () => marca("ko");
      sel.onchange = seguent; $("#f-fallades").onchange = seguent;
      seguent();
    });
  }

  /* ---------- cerca ---------- */
  function paginaCerca() {
    dades("cerca.json").then((idx) => {
      idx.forEach((b) => (b.n = norm(b.apartat + " " + b.text)));
      const q = $("#q");
      const busca = () => {
        const termes = norm(q.value).split(/\s+/).filter((x) => x.length > 1);
        if (!termes.length) return ($("#resultats").innerHTML = "");
        const hits = idx.filter((b) => termes.every((t) => b.n.includes(t))).slice(0, 60);
        $("#resultats").innerHTML = hits.map((b) => {
          const i = norm(b.text).indexOf(termes[0]);
          const tros = b.text.slice(Math.max(0, i - 90), i + 170);
          let tx = esc(tros);
          termes.forEach((t) => { tx = tx.replace(new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>"); });
          return `<li><a href="${urlTema(b.tema)}#${b.ancora}">${esc(b.apartat)}</a>
            <div class="on">Tema ${b.tema} · ${b.nomSeccio}</div><div class="tx">…${tx}…</div></li>`;
        }).join("") || "<li>Sense resultats.</li>";
      };
      q.addEventListener("input", busca);
      const inicial = new URLSearchParams(location.search).get("q");
      if (inicial) { q.value = inicial; busca(); }
    });
  }

  /* ---------- pràctic ---------- */
  function paginaPractic() {
    const cfg = SYNC();
    estatSync(cfg ? "…" : "");
    if (!cfg) $("#estat-sync").textContent = "☁ Sense sincronitzar (només aquest dispositiu)";
    // configuració
    const dlg = $("#dlg-sync");
    $("#obre-sync").onclick = () => {
      const c = SYNC() || {};
      $("#s-url").value = c.url || ""; $("#s-clau").value = c.clau || ""; $("#s-msg").textContent = "";
      dlg.showModal();
    };
    $("#s-tanca").onclick = () => dlg.close();
    $("#s-treu").onclick = () => { localStorage.removeItem("otec:sync"); dlg.close(); location.reload(); };
    $("#s-desa").onclick = async () => {
      const url = $("#s-url").value.trim(), clau = $("#s-clau").value.trim();
      $("#s-msg").textContent = "Provant la connexió…";
      try {
        const j = await (await fetch(url + "?clau=" + encodeURIComponent(clau))).json();
        if (!j.ok) throw new Error(j.error === "clau" ? "La clau no coincideix amb la del codi." : j.error);
        lsSet("sync", { url, clau });
        // puja el que ja tinguis en aquest dispositiu
        ["repassos", "respostes", "simulacres", "pla"].forEach((k) => {
          const v = llegeix(k, null);
          if (v !== null && !j.kv[k]) envia({ accio: "kv", key: k, value: v, t: llegeix("_t:" + k, Date.now()) });
        });
        $("#s-msg").textContent = "✓ Connectat. Sincronitzant…";
        await sincronitza(); setTimeout(() => location.reload(), 600);
      } catch (e) { $("#s-msg").textContent = "✗ No funciona: " + e.message; }
    };
    $("#exporta").onclick = () => {
      const o = {}; Object.keys(localStorage).filter((k) => k.startsWith("otec:") && !k.startsWith("otec:sync")).forEach((k) => (o[k] = localStorage.getItem(k)));
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: "application/json" }));
      a.download = "otec-copia-" + avui() + ".json"; a.click();
    };
    $("#importa").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then((t) => { const o = JSON.parse(t); Object.entries(o).forEach(([k, v]) => localStorage.setItem(k, v)); location.reload(); });
    };

    // pla setmanal
    dades("pla.json").then((pla) => dades("temari.json").then((tem) => {
      const fets = new Set(tem.temes.filter((x) => x.fet).map((x) => x.n));
      const marques = llegeix("pla", {});
      const d0 = new Date(pla.inici + "T00:00:00");
      const actual = Math.floor((Date.now() - d0) / (7 * 864e5)) + 1;
      const fmt = (d) => d.toLocaleDateString("ca", { day: "numeric", month: "short" });
      $("#pla").innerHTML = pla.setmanes.map((w) => {
        const ini = new Date(d0.getTime() + (w.s - 1) * 7 * 864e5), fi = new Date(ini.getTime() + 6 * 864e5);
        const m = marques["S" + w.s] || {};
        const fet = ["a", "b", "c"].filter((x) => m[x]).length;
        const estat = w.s < actual ? "passada" : w.s === actual ? "actual" : "futura";
        const temes = w.temes.map((n) => fets.has(n) ? `<a class="chip ok" href="${urlTema(n)}">T${n}</a>` : `<span class="chip">T${n}</span>`).join("");
        const fila = (k, nom, txt) => `<label class="pla-tasca ${m[k] ? "feta" : ""}"><input type="checkbox" data-s="${w.s}" data-k="${k}" ${m[k] ? "checked" : ""}>
          <span class="pla-etq pla-${k}">${nom}</span><span>${esc(txt)}</span></label>`;
        return `<article class="setmana ${estat}" id="S${w.s}">
          <header><span class="s-num">S${w.s}</span><span class="s-dates">${fmt(ini)} – ${fmt(fi)}</span>
          ${estat === "actual" ? '<span class="chip ok">Aquesta setmana</span>' : ""}<span class="s-prog">${fet}/3</span></header>
          <div class="s-temes">Temes: ${temes}</div>
          ${fila("a", "Qüestions prèvies", w.a)}${fila("b", "Fora de PAU", w.b)}${fila("c", "SA i simulacres", w.c)}
        </article>`;
      }).join("");
      $$("#pla input").forEach((cb) => (cb.onchange = () => {
        const mm = llegeix("pla", {}); const k = "S" + cb.dataset.s;
        mm[k] = Object.assign(mm[k] || {}, { [cb.dataset.k]: cb.checked }); desa("pla", mm);
        cb.closest("label").classList.toggle("feta", cb.checked);
        const art = cb.closest("article"); $(".s-prog", art).textContent = $$("input:checked", art).length + "/3";
      }));
      const el = document.getElementById("S" + Math.min(Math.max(actual, 1), pla.setmanes.length));
      if (el) setTimeout(() => el.scrollIntoView({ block: "center" }), 200);
    }));
  }

  const c = document.body.classList;
  const inicia = () => {
    if (c.contains("tema")) paginaTema();
    else if (c.contains("inici")) paginaInici();
    else if (c.contains("simulacre")) paginaSimulacre();
    else if (c.contains("preguntes")) paginaPreguntes();
    else if (c.contains("cerca")) paginaCerca();
    else if (c.contains("practic")) paginaPractic();
  };
  // primer sincronitza (màxim 3 s) i després pinta la pàgina amb les dades al dia
  if (SYNC()) Promise.race([sincronitza(), new Promise((r) => setTimeout(r, 3000))]).then(inicia);
  else inicia();
})();
