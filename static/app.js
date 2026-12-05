// OTEC · lògica de la web (sense dependències)
(function () {
  const BASE = document.currentScript.src.replace(/static\/app\.js.*$/, "");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const desa = (k, v) => { try { localStorage.setItem("otec:" + k, JSON.stringify(v)); } catch (e) {} };
  const llegeix = (k, d) => { try { const v = localStorage.getItem("otec:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const avui = () => new Date().toISOString().slice(0, 10);
  const dades = (nom) => fetch(BASE + "static/" + nom).then((r) => r.json());
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function mates(el) {
    if (!window.katex) return setTimeout(() => mates(el), 100);
    $$("span.math:not([data-ok])", el || document).forEach((s) => {
      try { katex.render(s.textContent, s, { displayMode: s.classList.contains("display"), throwOnError: false }); } catch (e) {}
      s.dataset.ok = 1;
    });
  }
  // pandoc --katex deixa el TeX dins de <span class="math">: el renderitzem en carregar
  window.addEventListener("load", () => mates());

  /* ---------- pàgina de tema ---------- */
  function paginaTema() {
    const tabs = $$(".tab");
    const mostra = (sec) => {
      if (!$("#" + sec)) sec = "guio";
      $$(".panell").forEach((p) => p.classList.toggle("actiu", p.id === sec));
      tabs.forEach((t) => t.classList.toggle("actiu", t.dataset.sec === sec));
    };
    const deHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (!h) return mostra("guio");
      const el = document.getElementById(h);
      const panell = el && el.closest(".panell");
      mostra(panell ? panell.id : h);
      if (el && !el.classList.contains("panell")) setTimeout(() => el.scrollIntoView(), 30);
      else window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", deHash);
    deHash();

    // repàs
    const btn = $("#marca-repas");
    const tema = btn.dataset.tema;
    const repassos = llegeix("repassos", {});
    const pinta = () => {
      const fet = (repassos[tema] || []).includes(avui());
      btn.textContent = fet ? "☑ Repassat avui" : "☐ Repassat avui";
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
      const fets = t.temes.filter((x) => x.fet).map((x) => x.n);
      const i = fets.indexOf(+tema);
      const peu = $(".peu-tema");
      const enll = (n, txt) => `<a href="${BASE}tema/${String(n).padStart(2, "0")}/index.html">${txt}</a>`;
      peu.innerHTML = (i > 0 ? enll(fets[i - 1], "← Tema " + fets[i - 1]) : "<span></span>") +
                      (i < fets.length - 1 ? enll(fets[i + 1], "Tema " + fets[i + 1] + " →") : "<span></span>");
    });
  }

  /* ---------- inici ---------- */
  function paginaInici() {
    dades("temari.json").then((t) => {
      const repassos = llegeix("repassos", {});
      const fets = t.temes.filter((x) => x.fet).length;
      $("#estat").textContent = `${fets} de ${t.temes.length} temes preparats`;
      requestAnimationFrame(() => ($("#progres").style.width = (100 * fets / t.temes.length) + "%"));
      const perBloc = {};
      t.temes.forEach((x) => (perBloc[x.bloc] = perBloc[x.bloc] || []).push(x));
      $("#blocs").innerHTML = Object.keys(t.blocs).map((b) => `
        <div class="bloc"><h2>${b} · ${esc(t.blocs[b])}</h2><div class="graella">
        ${(perBloc[b] || []).map((x) => {
          const r = repassos[x.n] || [];
          const meta = x.fet ? (r.length ? `Repassat ${r.length} cop${r.length > 1 ? "s" : ""} · últim ${r[r.length - 1].slice(5).split("-").reverse().join("/")}` : "Encara no repassat") : "Pendent";
          const cont = `<div class="n">${x.n}</div><div><div class="t">${esc(x.titol)}</div><div class="meta">${meta}</div></div>`;
          return x.fet
            ? `<a class="targeta-tema" href="${BASE}tema/${String(x.n).padStart(2, "0")}/index.html">${cont}</a>`
            : `<div class="targeta-tema pendent">${cont}</div>`;
        }).join("")}
        </div></div>`).join("");
    });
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
      const bola = [];
      while (bola.length < 5) { const n = 1 + Math.floor(Math.random() * 71); if (!bola.includes(n)) bola.push(n); }
      bola.sort((a, b) => a - b);
      const info = (n) => temari.temes.find((x) => x.n === n);
      const entrada = { data: new Date().toLocaleString("ca"), bola, triat: null };
      hist.push(entrada); desa("simulacres", hist);
      $("#bola").innerHTML = bola.map((n) => {
        const x = info(n);
        const estat = !x ? "fora de la llista" : x.fet ? "preparat" : "a la llista, pendent";
        return `<div class="bola-tema ${x && x.fet ? "preparat" : ""}"><span class="n">${n}</span>
          <span>${x ? esc(x.titol) : ""}</span><span class="chip">${estat}</span>
          ${x && x.fet ? `<button class="btn" data-tria="${n}">Tria</button>` : ""}</div>`;
      }).join("");
      $$("[data-tria]").forEach((b) => (b.onclick = () => {
        entrada.triat = +b.dataset.tria; desa("simulacres", hist); pintaHist();
        $("#crono").hidden = false;
        $("#bola").insertAdjacentHTML("beforeend",
          `<p>Obre el <a href="${BASE}tema/${String(entrada.triat).padStart(2, "0")}/index.html" target="_blank">tema ${entrada.triat}</a> en una altra pestanya quan acabis, per comprovar-te.</p>`);
      }));
      $("#crono").hidden = false;
      pintaHist();
    };

    // cronòmetre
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
      const res = llegeix("respostes", {}); // id -> {ok, ko, ultim}
      const sel = $("#f-tema");
      [...new Set(totes.map((p) => p.tema))].forEach((n) => {
        const p = totes.find((x) => x.tema === n);
        sel.insertAdjacentHTML("beforeend", `<option value="${n}">Tema ${n} · ${esc(p.titolTema)}</option>`);
      });
      let actual = null;
      const candidates = () => totes.filter((p) =>
        (!sel.value || p.tema === +sel.value) &&
        (!$("#f-fallades").checked || !(res[p.id]) || res[p.id].ultim === "ko"));
      const estat = () => {
        const c = candidates();
        const sabudes = c.filter((p) => res[p.id] && res[p.id].ultim === "ok").length;
        $("#p-estat").textContent = `${c.length} preguntes · ${sabudes} marcades com a sabudes`;
      };
      const seguent = () => {
        const c = candidates(); estat();
        if (!c.length) { $("#t-preg").textContent = "No hi ha preguntes amb aquest filtre. 🎉"; $("#t-tema").textContent = ""; $("#mostra").hidden = true; $("#t-resp").hidden = true; $("#bé").hidden = $("#malament").hidden = true; return; }
        // prioritza les no vistes i les fallades
        const pes = (p) => !res[p.id] ? 3 : res[p.id].ultim === "ko" ? 4 : 1;
        const bossa = c.flatMap((p) => Array(pes(p)).fill(p)).filter((p) => !actual || c.length === 1 || p.id !== actual.id);
        actual = bossa[Math.floor(Math.random() * bossa.length)];
        $("#t-tema").textContent = `Tema ${actual.tema} · ${actual.titolTema}`;
        $("#t-preg").textContent = actual.pregunta;
        $("#t-resp").innerHTML = actual.resposta; $("#t-resp").hidden = true;
        $("#mostra").hidden = false; $("#bé").hidden = $("#malament").hidden = true;
      };
      $("#mostra").onclick = () => {
        $("#t-resp").hidden = false; mates($("#t-resp"));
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
          const i = b.n.indexOf(termes[0]);
          const tros = b.text.slice(Math.max(0, i - 90), i + 160);
          let tx = esc(tros);
          termes.forEach((t) => { tx = tx.replace(new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>"); });
          return `<li><a href="${BASE}tema/${String(b.tema).padStart(2, "0")}/index.html#${b.ancora}">${esc(b.apartat)}</a>
            <div class="on">Tema ${b.tema} · ${b.nomSeccio}</div><div>…${tx}…</div></li>`;
        }).join("") || "<li>Sense resultats.</li>";
      };
      q.addEventListener("input", busca);
      const inicial = new URLSearchParams(location.search).get("q");
      if (inicial) { q.value = inicial; busca(); }
    });
  }

  const c = document.body.classList;
  if (c.contains("tema")) paginaTema();
  else if (c.contains("inici")) paginaInici();
  else if (c.contains("simulacre")) paginaSimulacre();
  else if (c.contains("preguntes")) paginaPreguntes();
  else if (c.contains("cerca")) paginaCerca();
})();
