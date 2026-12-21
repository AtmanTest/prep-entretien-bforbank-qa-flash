/* =========================================================================
   Application v2 — rendu, navigation, progression, flashcards Leitner,
   examen blanc chronométré, éditeur de placeholders, thème clair/sombre.
   Tout le stockage est local (localStorage) ; rien n'est envoyé en réseau.
   ========================================================================= */
(function () {
  "use strict";
  var P = window.PREP;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- stockage local (v2, avec reprise des données v1) ---------- */
  var KEY = "bforprep.v2.";
  var KEY1 = "bforprep.v1.";
  function load(k, def) {
    try {
      var v = localStorage.getItem(KEY + k);
      if (v) return JSON.parse(v);
      var old = localStorage.getItem(KEY1 + k);
      if (old) { var parsed = JSON.parse(old); save(k, parsed); return parsed; }
      return def;
    } catch (e) { return def; }
  }
  function save(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} }

  function today() { return new Date().toISOString().slice(0, 10); }
  function daysAgo(d) { var t = new Date(); t.setDate(t.getDate() - d); return t.toISOString().slice(0, 10); }

  /* Leitner : boîtes 1..5, intervalles en jours avant retour de la carte. */
  var INTERVALS = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 21 };
  function migrateCards(raw) {
    var out = {};
    Object.keys(raw || {}).forEach(function (id) {
      var v = raw[id];
      if (typeof v === "string") out[id] = v === "yes" ? { b: 3, d: daysAgo(-3) } : { b: 1, d: today() };
      else if (v && v.b) out[id] = v;
    });
    return out;
  }

  var state = {
    ask: load("ask", {}),
    check: load("check", {}),
    cards: migrateCards(load("cards", {})),
    todos: load("todos", {}),
    today: load("today", { d: today(), n: 0 }),
    exams: load("exams", []),
    theme: "all",
    query: "",
    cardTheme: load("cardTheme", "all"),
    current: null,
    revealed: false
  };
  if (state.today.d !== today()) { state.today = { d: today(), n: 0 }; save("today", state.today); }

  function esc(s) { return String(s).replace(/&(?![a-zA-Z#]+;)/g, "&amp;"); }
  function strip(html) { var d = document.createElement("div"); d.innerHTML = html; return (d.textContent || "").toLowerCase(); }

  /* thème clair / sombre */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var b = $("#theme-toggle");
    if (b) b.textContent = t === "light" ? "☀" : "☾";
  }
  (function initTheme() {
    var t = "dark";
    try { t = localStorage.getItem(KEY + "uiTheme") || "dark"; } catch (e) {}
    applyTheme(t);
  })();

  /* =====================================================================
     NAV
     ===================================================================== */
  var SECTIONS = [
    { id: "deroule", n: "01", label: "Déroulé de l'entretien" },
    { id: "poste", n: "02", label: "Le poste décodé" },
    { id: "pitchs", n: "03", label: "Pitchs à l'oral" },
    { id: "questions", n: "04", label: "Questions / réponses" },
    { id: "poser", n: "05", label: "Tes questions au client" },
    { id: "epargne", n: "06", label: "Épargne & BforBank" },
    { id: "mes-infos", n: "07", label: "Complète ton dossier" },
    { id: "entrainement", n: "08", label: "Entraînement" },
    { id: "checklist", n: "09", label: "Checklist & pièges" }
  ];

  function renderNav() {
    var nav = $("#nav");
    nav.innerHTML = SECTIONS.map(function (s) {
      return '<a href="#' + s.id + '" data-id="' + s.id + '"><span class="n">' + s.n + '</span>' + s.label + '</a>';
    }).join("");
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          $$("#nav a").forEach(function (a) { a.classList.toggle("on", a.dataset.id === e.target.id); });
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    SECTIONS.forEach(function (s) { var el = document.getElementById(s.id); if (el) obs.observe(el); });

    $$("#nav a").forEach(function (a) {
      a.addEventListener("click", function () { closeSide(); });
    });
  }

  function openSide() { $(".side").classList.add("open"); $(".scrim").classList.add("on"); }
  function closeSide() { $(".side").classList.remove("open"); $(".scrim").classList.remove("on"); }

  /* =====================================================================
     HERO + RÈGLES D'OR
     ===================================================================== */
  function renderHero() {
    var m = P.meta;
    $("#hero-title").innerHTML = "Entretien <em>QA Agile</em><br>Front Épargne";
    $("#hero-meta").innerHTML = [
      '<span class="pill is-teal"><b>' + m.company + '</b> · banque en ligne du groupe Crédit Agricole</span>',
      '<span class="pill">' + m.format + '</span>',
      '<span class="pill">Préparé pour <b>' + m.candidate + '</b></span>',
      '<span class="pill">' + P.qa.length + ' questions · ' + P.todos.length + ' ✎ à remplir</span>',
      '<span class="pill is-amber">Taux & plafonds vérifiés le ' + m.updated + '</span>'
    ].join("");
    $("#rules").innerHTML = P.tldr.map(function (r, i) {
      return '<div class="rule"><span class="k">0' + (i + 1) + '</span><b>' + r.t + '</b><span>' + r.d + '</span></div>';
    }).join("");
  }

  /* =====================================================================
     DÉROULÉ
     ===================================================================== */
  function renderSteps() {
    $("#steps").innerHTML = P.steps.map(function (s) {
      var html = '<article class="tl-item">' +
        '<div class="tl-time">' + s.dur + '<small>' + s.when + '</small></div>' +
        '<div class="tl-body">' +
          '<h3><span>' + s.n + '</span>' + s.title + '</h3>' +
          '<p class="tl-goal">' + s.goal + '</p>';
      if (s.say) html += '<div class="speak">' + s.say + '</div>';
      if (s.notes) html += '<div class="minibox"><b>À noter pendant qu\'il parle</b><ul>' + s.notes.map(function (n) { return '<li>' + n + '</li>'; }).join("") + '</ul></div>';
      if (s.askTop) html += '<div class="pblock"><h4>Les questions à poser (tes 6 préférées)</h4><ul>' + s.askTop.map(function (q) { return '<li>' + q + '</li>'; }).join("") + '</ul></div>';
      if (s.blocks) html += '<div class="pblock"><h4>Le plan</h4><ul>' + s.blocks.map(function (q) { return '<li>' + q + '</li>'; }).join("") + '</ul></div>';
      html += '<div class="tl-grid">' +
        '<div class="minibox"><b>Ce qu\'ils évaluent</b><p>' + s.eval + '</p></div>' +
        '<div class="minibox"><b>Conseils de passage</b><ul>' + s.tips.map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul></div>' +
      '</div></div></article>';
      return html;
    }).join("");
  }

  /* =====================================================================
     POSTE DÉCODÉ
     ===================================================================== */
  function renderPoste() {
    var f = P.fiche;
    $("#fiche-head").innerHTML = f.header.map(function (h) {
      return '<div class="minibox"><b>' + h.k + '</b><p>' + h.v + '</p></div>';
    }).join("");
    $("#fiche-quotes").innerHTML = f.quotes.map(function (q) { return '<span class="pill">' + q + '</span>'; }).join("");
    $("#fiche-read").innerHTML = f.read.map(function (r) { return '<li>' + r + '</li>'; }).join("");

    var groups = ["Mission", "Transverse", "Profil", "Technique", "Comportemental"];
    var labels = { ok: "Preuve acquise", warn: "À préparer", gap: "Manque assumé" };
    var html = "";
    groups.forEach(function (g) {
      var rows = P.mapping.filter(function (m) { return m.grp === g; });
      if (!rows.length) return;
      html += '<h3 class="sub">' + g + ' <small style="font-family:var(--mono);font-size:.64rem;color:var(--dim);letter-spacing:.08em;text-transform:uppercase;font-weight:400">' + rows.length + ' attendus</small></h3>' +
        '<div class="tbl-wrap"><table><thead><tr><th>Ce que demande la fiche</th><th>Ce qu\'ils vérifient vraiment</th><th>Ta preuve</th><th>Statut</th></tr></thead><tbody>' +
        rows.map(function (m) {
          var q = m.qa ? ' <a href="#' + m.qa + '" data-open="' + m.qa + '">voir la réponse →</a>' : "";
          return '<tr><td class="req"><b>' + m.req + '</b></td><td>' + m.what + '</td><td>' + m.proof + q + '</td>' +
            '<td><span class="status ' + m.level + '" title="' + labels[m.level] + '">' + labels[m.level] + '</span></td></tr>';
        }).join("") +
        '</tbody></table></div>';
    });
    $("#mapping").innerHTML = html;

    $$("#mapping a[data-open]").forEach(function (a) {
      a.addEventListener("click", function () {
        var d = document.getElementById(a.dataset.open);
        if (d) { d.open = true; }
      });
    });
  }

  /* =====================================================================
     PITCHS
     ===================================================================== */
  function renderPitches() {
    var tabs = P.pitches.map(function (p, i) {
      return '<button class="tab" role="tab" data-p="' + p.id + '" aria-selected="' + (i === 0) + '">' + p.tab + '<small>' + p.dur + '</small></button>';
    }).join("");
    $("#pitch-tabs").innerHTML = tabs;
    $("#pitch-panels").innerHTML = P.pitches.map(function (p, i) {
      var html = '<article class="pitch' + (i === 0 ? " on" : "") + '" id="p-' + p.id + '" role="tabpanel">' +
        '<div class="pitch-head"><h3>' + p.title + '</h3><span class="dur">' + p.dur + '</span><span class="when">' + p.when + '</span></div>';
      p.blocks.forEach(function (b) {
        html += '<div class="pblock"><h4>' + b.label + '</h4>';
        if (b.type === "say") html += '<div class="speak say">' + b.text + '</div>';
        else if (b.type === "list") html += '<ul>' + b.items.map(function (it) { return '<li>' + it + '</li>'; }).join("") + '</ul>';
        html += '</div>';
      });
      if (p.relances && p.relances.length) {
        html += '<details class="rel"><summary>Questions de relance probables sur cette mission</summary><ul>' +
          p.relances.map(function (r) { return '<li>' + r + '</li>'; }).join("") + '</ul></details>';
      }
      html += '</article>';
      return html;
    }).join("");

    $$("#pitch-tabs .tab").forEach(function (t) {
      t.addEventListener("click", function () {
        $$("#pitch-tabs .tab").forEach(function (x) { x.setAttribute("aria-selected", "false"); });
        t.setAttribute("aria-selected", "true");
        $$(".pitch").forEach(function (p) { p.classList.toggle("on", p.id === "p-" + t.dataset.p); });
      });
    });
  }

  /* =====================================================================
     Q&A
     ===================================================================== */
  var THEME_LABEL = {};
  P.themes.forEach(function (t) { THEME_LABEL[t.id] = t.label; });

  function renderQA() {
    $("#qa-themes").innerHTML = P.themes.map(function (t) {
      return '<button class="tab" data-t="' + t.id + '" aria-selected="' + (t.id === "all") + '">' + t.label + '</button>';
    }).join("");
    $$("#qa-themes .tab").forEach(function (b) {
      b.addEventListener("click", function () {
        state.theme = b.dataset.t;
        $$("#qa-themes .tab").forEach(function (x) { x.setAttribute("aria-selected", "false"); });
        b.setAttribute("aria-selected", "true");
        drawQA();
      });
    });
    var si = $("#qa-search");
    si.addEventListener("input", function () { state.query = si.value.trim().toLowerCase(); drawQA(); });
    drawQA();
  }

  function qaHtml(q) {
    var html = '<details class="qa" id="' + q.id + '" data-theme="' + q.theme + '">' +
      '<summary><span class="qid">' + q.id.replace("q-", "").toUpperCase() + '</span><span>' + q.q + '</span></summary>' +
      '<div class="qa-body">' +
        '<div class="short"><b>Réponse en 20 secondes</b>' + q.short + '</div>' +
        '<ul class="points">' + q.points.map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ul>';
    if (q.example) html += '<div class="ex"><b>Ton exemple vécu</b>' + q.example + '</div>';
    if (q.trap) html += '<div class="trap"><b>Piège à éviter</b>' + q.trap + '</div>';
    html += '</div></details>';
    return html;
  }

  function drawQA() {
    var list = P.qa.filter(function (q) {
      var okT = state.theme === "all" || q.theme === state.theme;
      if (!okT) return false;
      if (!state.query) return true;
      var hay = (q.q + " " + strip(q.short) + " " + q.points.map(strip).join(" ") + " " + (q.example ? strip(q.example) : "") + " " + (q.trap ? strip(q.trap) : "")).toLowerCase();
      return hay.indexOf(state.query) !== -1;
    });
    var wrap = $("#qa-list");
    var count = $("#qa-count");
    if (!list.length) {
      wrap.innerHTML = '<div class="empty">Aucune question ne correspond à « ' + state.query.replace(/[<>&]/g, "") + ' ». Essaie un autre mot — ou efface la recherche.</div>';
      count.textContent = "";
      return;
    }
    var order = state.theme === "all" ? P.themes.filter(function (t) { return t.id !== "all"; }).map(function (t) { return t.id; }) : [state.theme];
    var html = "";
    order.forEach(function (t) {
      var rows = list.filter(function (q) { return q.theme === t; });
      if (!rows.length) return;
      html += '<div class="qa-group-title">' + THEME_LABEL[t] + '<span>' + rows.length + ' question' + (rows.length > 1 ? "s" : "") + '</span></div>' + rows.map(qaHtml).join("");
    });
    wrap.innerHTML = html;
    count.textContent = list.length + " question" + (list.length > 1 ? "s" : "") + " affichée" + (list.length > 1 ? "s" : "") + " sur " + P.qa.length;

    if (list.length === 1) { var d = wrap.querySelector("details"); if (d && state.query) d.open = true; }
    if (location.hash && location.hash.length > 1) {
      var target = document.getElementById(location.hash.slice(1));
      if (target && target.matches("details.qa")) target.open = true;
    }
  }

  /* =====================================================================
     QUESTIONS À POSER
     ===================================================================== */
  function renderAsk() {
    var html = "";
    P.ask.forEach(function (g, gi) {
      html += '<div class="card ask-card"><h3>' + g.group + '</h3>';
      g.items.forEach(function (it, ii) {
        var id = "ask-" + gi + "-" + ii;
        html += '<div class="ask-item"><input type="checkbox" id="' + id + '" data-key="' + id + '"' + (state.ask[id] ? " checked" : "") + '>' +
          '<label for="' + id + '">' + it.q + '<span class="why">' + it.why + '</span></label></div>';
      });
      html += '</div>';
    });
    $("#ask-grid").innerHTML = html;
    $$("#ask-grid input").forEach(function (cb) {
      cb.addEventListener("change", function () {
        state.ask[cb.dataset.key] = cb.checked;
        save("ask", state.ask);
        updateProgress();
      });
    });
  }

  /* =====================================================================
     ÉPARGNE
     ===================================================================== */
  function renderEpargne() {
    $("#bfor-facts").innerHTML = P.epargne.bforbank.map(function (b) { return '<li>' + b + '</li>'; }).join("");
    $("#products").innerHTML = P.epargne.products.map(function (p) {
      return '<article class="prod' + (p.bfor ? " is-bfor" : "") + '">' +
        (p.bfor ? '<span class="flag">BforBank</span>' : '') +
        '<span class="kicker">' + p.kicker + '</span>' +
        '<h4>' + p.name + '</h4>' +
        '<div class="rate">' + p.rate + '<small>' + p.rateNote + '</small></div>' +
        '<dl><dt>Plafond</dt><dd>' + p.plafond + '</dd><dt>Fiscalité</dt><dd>' + p.fiscalite + '</dd><dt>À savoir</dt><dd>' + p.note + '</dd></dl>' +
        '</article>';
    }).join("");
    $("#regles-test").innerHTML = P.epargne.regles.map(function (r) {
      return '<div class="rt"><span class="chk">' + r.chk + '</span><b>' + r.t + '</b><span>' + r.d + '</span></div>';
    }).join("");
    $("#glossaire").innerHTML = P.epargne.glossaire.map(function (g) {
      return '<div><dt>' + g.k + '</dt><dd>' + g.v + '</dd></div>';
    }).join("");
  }

  /* =====================================================================
     COMPLÈTE TON DOSSIER (placeholders ✎)
     ===================================================================== */
  function renderTodos() {
    $("#todos-list").innerHTML = P.todos.map(function (t) {
      var v = state.todos[t.id] || "";
      return '<div class="todo-item' + (v.trim() ? " done" : "") + '" data-todo="' + t.id + '">' +
        '<div class="todo-head"><b>' + (v.trim() ? "✔ " : "✎ ") + t.label + '</b>' +
        '<span class="todo-where">' + t.where + '</span></div>' +
        '<p class="todo-hint">' + t.hint + '</p>' +
        '<textarea data-todo="' + t.id + '" rows="3" aria-label="' + t.label + '" placeholder="Écris ici — sauvegarde automatique dans ce navigateur…"></textarea>' +
        '</div>';
    }).join("");
    $$("#todos-list textarea").forEach(function (ta) {
      ta.value = state.todos[ta.dataset.todo] || "";
      var t0;
      ta.addEventListener("input", function () {
        clearTimeout(t0);
        t0 = setTimeout(function () {
          state.todos[ta.dataset.todo] = ta.value;
          save("todos", state.todos);
          var item = ta.closest(".todo-item");
          var head = item.querySelector(".todo-head b");
          var label = P.todos.filter(function (t) { return t.id === ta.dataset.todo; })[0].label;
          var filled = !!ta.value.trim();
          item.classList.toggle("done", filled);
          head.textContent = (filled ? "✔ " : "✎ ") + label;
          updateTodosProgress();
          updateProgress();
        }, 250);
      });
    });
    $("#todos-export").addEventListener("click", exportTodos);
    updateTodosProgress();
  }
  function updateTodosProgress() {
    var done = P.todos.filter(function (t) { return (state.todos[t.id] || "").trim(); }).length;
    var el = $("#todos-progress");
    if (el) el.innerHTML = "<b>" + done + "</b> / " + P.todos.length + " champs complétés" + (done < P.todos.length ? " — les ✎ restent visibles tant que c'est vide" : " — dossier complet ✨");
  }
  function exportTodos() {
    var out = {
      _note: "Réponses personnelles de " + P.meta.candidate + " — exportées depuis la fiche de préparation BforBank (localStorage). À recopier dans assets/d-placeholders.js ou dans les réponses du site.",
      _date: new Date().toISOString().slice(0, 10),
      todos: {}
    };
    P.todos.forEach(function (t) { out.todos[t.id] = state.todos[t.id] || ""; });
    var blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "prep-bforbank-reponses.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  /* =====================================================================
     CHECKLIST
     ===================================================================== */
  function checkHtml(items, prefix) {
    return items.map(function (t, i) {
      var id = prefix + "-" + i;
      return '<div class="check"><input type="checkbox" id="' + id + '" data-key="' + id + '"' + (state.check[id] ? " checked" : "") + '>' +
        '<label for="' + id + '">' + t + '</label></div>';
    }).join("");
  }
  function renderChecklist() {
    $("#chk-j1").innerHTML = checkHtml(P.checklist.j1, "j1");
    $("#chk-jour").innerHTML = checkHtml(P.checklist.jourJ, "jour");
    $("#pieges").innerHTML = P.checklist.pieges.map(function (p) { return '<li><b>' + p.t + '</b> ' + p.d + '</li>'; }).join("");
    $("#memo").innerHTML = P.checklist.memo.map(function (m) {
      return '<div class="rt"><b>' + m.k + '</b><span>' + m.v + '</span></div>';
    }).join("");
    $$("#checklist input[type=checkbox]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        state.check[cb.dataset.key] = cb.checked;
        save("check", state.check);
        updateProgress();
      });
    });
  }

  /* =====================================================================
     ENTRAÎNEMENT — flashcards en répétition espacée (Leitner)
     ===================================================================== */
  function cardsPool() {
    return P.qa.filter(function (q) { return state.cardTheme === "all" || q.theme === state.cardTheme; });
  }
  function dueList(pool) {
    var t = today();
    return pool.filter(function (q) { var c = state.cards[q.id]; return c && c.d <= t; });
  }
  function newOnes(pool) { return pool.filter(function (q) { return !state.cards[q.id]; }); }
  function renderTrainerControls() {
    var sel = $("#card-theme");
    sel.innerHTML = P.themes.filter(function (t) { return t.id !== "all"; }).map(function (t) {
      return '<option value="' + t.id + '"' + (t.id === state.cardTheme ? " selected" : "") + '>' + t.label + '</option>';
    }).join("") + '<option value="all"' + (state.cardTheme === "all" ? " selected" : "") + '>Toutes les questions</option>';
    sel.addEventListener("change", function () {
      state.cardTheme = sel.value; save("cardTheme", state.cardTheme); state.current = null; nextCard();
    });
  }
  function pickNext() {
    var pool = cardsPool();
    if (!pool.length) return null;
    var queue = dueList(pool).concat(newOnes(pool));
    if (queue.length > 1 && state.current) queue = queue.filter(function (q) { return q.id !== state.current.id; });
    if (queue.length) return queue[Math.floor(Math.random() * queue.length)];
    var all = pool.filter(function (q) { return !state.current || q.id !== state.current.id; });
    return all.length ? all[Math.floor(Math.random() * all.length)] : pool[0];
  }
  function nextCard() {
    state.current = pickNext();
    state.revealed = false;
    drawCard();
  }
  function cardMetaLine(q) {
    var c = state.cards[q.id];
    if (!c) return '<span class="box-badge box-new">nouvelle carte</span>';
    var t = today();
    var late = c.d <= t;
    return '<span class="box-badge box-' + c.b + '">boîte ' + c.b + '/5</span>' +
      (late ? '<span class="box-badge box-due">à revoir aujourd\'hui</span>'
            : '<span class="box-badge">revient le ' + c.d.slice(8) + '/' + c.d.slice(5, 7) + '</span>');
  }
  function drawCard() {
    var q = state.current;
    var box = $("#flash");
    if (!q) {
      box.innerHTML = '<div class="trainer-done"><h3 style="font-size:1.3rem;margin-bottom:.4rem">Aucune question dans cette sélection</h3><p style="color:var(--muted);font-size:.9rem;margin:0">Change de thème pour t\'entraîner.</p></div>';
      return;
    }
    var pool = cardsPool();
    var known = pool.filter(function (x) { return state.cards[x.id] && state.cards[x.id].b >= 3; }).length;
    var due = dueList(pool).length + newOnes(pool).length;
    $("#t-progress").innerHTML = 'File du jour : <b>' + due + '</b> carte' + (due > 1 ? "s" : "") +
      ' · maîtrisées (boîte ≥ 3) : <b>' + known + '</b> / ' + pool.length +
      ' · révisées aujourd\'hui : <b>' + state.today.n + '</b>';
    var ld = $("#leitner-stats");
    if (ld) {
      var buckets = [0, 0, 0, 0, 0];
      P.qa.forEach(function (x) { var c = state.cards[x.id]; if (c) buckets[c.b - 1]++; });
      ld.innerHTML = 'Répartition Leitner — boîte 1 : <b>' + buckets[0] + '</b> · 2 : <b>' + buckets[1] + '</b> · 3 : <b>' + buckets[2] + '</b> · 4 : <b>' + buckets[3] + '</b> · 5 : <b>' + buckets[4] + '</b> — « à revoir » renvoie en boîte 1 (retour immédiat), « je maîtrise » fait monter la carte et éloigne le prochain passage (1 j → 3 j → 7 j → 21 j).';
    }
    box.className = "flash" + (state.revealed ? " revealed" : "");
    box.innerHTML = '<span class="ftheme">' + THEME_LABEL[q.theme] + ' ' + cardMetaLine(q) + '</span>' +
      '<div class="fq">' + q.q + '</div>' +
      '<div class="fa"><div class="short"><b>Réponse en 20 secondes</b>' + q.short + '</div>' +
      '<ul>' + q.points.slice(0, 3).map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ul>' +
      (q.trap ? '<div class="trap" style="margin-top:.7rem"><b>Piège</b>' + q.trap + '</div>' : '') +
      '</div>';
  }
  function markCard(good) {
    if (!state.current) return;
    var id = state.current.id;
    var c = state.cards[id] || { b: 0, d: today() };
    if (good) {
      c.b = Math.min(5, (c.b || 1) + 1);
      c.d = daysAgo(-INTERVALS[c.b]);
    } else {
      c.b = 1;
      c.d = today();
    }
    state.cards[id] = c;
    save("cards", state.cards);
    if (state.today.d !== today()) state.today = { d: today(), n: 0 };
    state.today.n++; save("today", state.today);
    updateProgress();
    nextCard();
  }
  function setupTrainer() {
    renderTrainerControls();
    $("#t-reveal").addEventListener("click", function () { state.revealed = true; drawCard(); });
    $("#t-no").addEventListener("click", function () { markCard(false); });
    $("#t-yes").addEventListener("click", function () { markCard(true); });
    $("#t-next").addEventListener("click", function () { nextCard(); });
    nextCard();
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (!exam.active && (e.key === "Escape")) return;
      if (exam.active) { examKey(e); return; }
      var trainSection = $("#entrainement");
      var mode = trainSection.classList.contains("mode-exam");
      if (!mode) {
        var sec = $("#entrainement");
        var r = sec.getBoundingClientRect();
        if (r.bottom < 120 || r.top > window.innerHeight - 120) return;
        if (e.code === "Space") { e.preventDefault(); state.revealed = true; drawCard(); }
        else if (e.key === "ArrowRight") { nextCard(); }
        else if (e.key === "1") { markCard(false); }
        else if (e.key === "2") { markCard(true); }
      }
    });
    $("#flash").addEventListener("click", function () { if (!state.revealed) { state.revealed = true; drawCard(); } });
  }

  function setupTrainerModes() {
    var sec = $("#entrainement");
    $$("#trainer-modes .tab").forEach(function (t) {
      t.addEventListener("click", function () {
        $$("#trainer-modes .tab").forEach(function (x) { x.setAttribute("aria-selected", "false"); });
        t.setAttribute("aria-selected", "true");
        var mode = t.dataset.mode;
        sec.classList.toggle("mode-exam", mode === "exam");
        $("#cards-panel").hidden = mode !== "cards";
        $("#exam-panel").hidden = mode !== "exam";
        var ap = $("#audio-panel");
        if (ap) ap.hidden = mode !== "audio";
        if (mode === "audio") renderAudioPanel();
        if (mode !== "exam" && examCtl.active) examCtl.stop();
      });
    });
  }

  /* =====================================================================
     ÉCOUTER · PAR CŒUR — pistes MP3 générées hors site (Kyutai TTS)
     ===================================================================== */
  function renderAudioPanel() {
    var host = $("#audio-list");
    if (!host || host.dataset.done) return;
    host.dataset.done = "1";
    fetch("assets/audio/manifest.json").then(function (r) {
      return r.ok ? r.json() : Promise.reject(new Error("pas de manifeste"));
    }).then(function (man) {
      var byGroup = {};
      man.forEach(function (it) { (byGroup[it.group] = byGroup[it.group] || []).push(it); });
      var html = "";
      Object.keys(byGroup).forEach(function (g) {
        html += "<h4 class=\"audio-group\">" + esc(g) + "</h4>";
        byGroup[g].forEach(function (it) {
          html += "<div class=\"audio-row\"><span class=\"audio-label\">" + esc(it.label) + "</span>" +
            "<audio controls preload=\"none\" src=\"assets/audio/" + it.file.split("/").map(encodeURIComponent).join("/") + "\"></audio></div>";
        });
      });
      host.innerHTML = html;
    }).catch(function () {
      host.dataset.done = "";
      host.innerHTML = "<p class=\"note\">Les pistes audio se chargent depuis le site en ligne (ou un serveur local). En ouverture directe du fichier, utilise la version publiée.</p>";
    });
  }

  /* =====================================================================
     EXAMEN BLANC — tirage chronométré + micro local
     ===================================================================== */
  var examCtl = {
    active: false,
    questions: [],
    i: 0,
    phase: "hook",         // hook | full | reveal
    t0: 0, tEnd: 0, iv: null,
    scores: [],
    rec: null, recChunks: [], recQ: null,

    start: function () {
      var theme = $("#exam-theme").value;
      var n = parseInt($("#exam-count").value, 10);
      if (isNaN(n) || n < 1) n = 8;
      var mode = $("#exam-mode").value;
      this.mode = mode;
      var pool = P.qa.filter(function (q) { return theme === "all" || q.theme === theme; });
      this.questions = pool.slice();
      for (var s = this.questions.length - 1; s > 0; s--) {
        var j = Math.floor(Math.random() * (s + 1));
        var tmp = this.questions[s]; this.questions[s] = this.questions[j]; this.questions[j] = tmp;
      }
      this.questions = this.questions.slice(0, Math.min(n, this.questions.length));
      this.i = 0; this.scores = []; this.active = true;
      $("#exam-setup").hidden = true; $("#exam-result").hidden = true; $("#exam-run").hidden = false;
      this.showQuestion();
    },

    showQuestion: function () {
      var q = this.questions[this.i];
      $("#exam-counter").textContent = "Question " + (this.i + 1) + "/" + this.questions.length;
      $("#exam-q-theme").textContent = THEME_LABEL[q.theme];
      $("#exam-q").textContent = q.q;
      $("#exam-reveal").hidden = true; $("#exam-reveal").innerHTML = "";
      $("#exam-no").hidden = true; $("#exam-yes").hidden = true;
      $("#exam-next").hidden = false;
      var play = $("#exam-play"); play.hidden = true; play.removeAttribute("src"); play.load();
      this.resetMic();
      var firstPhase = this.mode === "hook" ? "hook" : (this.mode === "full" ? "full" : "hook");
      this.setPhase(firstPhase);
    },

    setPhase: function (phase) {
      var self = this;
      this.phase = phase;
      var secs = phase === "hook" ? 20 : 120;
      $("#exam-phase").innerHTML = phase === "hook"
        ? "<b>Accroche — 20 s</b> : débite la première phrase à voix haute, comme si tu étais en face."
        : phase === "full"
          ? "<b>Question développée — 2 min</b> : accroche, puces, exemple vécu, sans dépasser."
          : "<b>Révision</b> : compare ta réponse à la fiche, puis note-toi.";
      $("#exam-next").textContent = phase === "hook" ? "→ Passer aux 2 minutes" : phase === "full" ? "→ Voir la réponse" : "Question suivante →";
      this.tEnd = Date.now() + secs * 1000;
      this.t0 = Date.now();
      clearInterval(this.iv);
      this.iv = setInterval(function () { self.tick(); }, 250);
      this.tick();
    },

    tick: function () {
      var left = Math.max(0, Math.round((this.tEnd - Date.now()) / 1000));
      var total = this.phase === "hook" ? 20 : 120;
      var m = Math.floor(left / 60), s = left % 100 >= 0 ? left % 60 : 0;
      $("#exam-timer").textContent = m + ":" + (s < 10 ? "0" + s : s);
      $("#exam-timer").classList.toggle("danger", left <= 5);
      var frac = Math.max(0, Math.min(1, left / total));
      $("#exam-ring-fill").style.transform = "scaleX(" + frac + ")";
      if (left <= 0) this.nextPhase();
    },

    nextPhase: function () {
      if (this.phase === "hook" && this.mode === "both") { this.setPhase("full"); return; }
      if (this.phase === "hook" || this.phase === "full") {
        this.setPhase("reveal");
        var q = this.questions[this.i];
        var r = $("#exam-reveal");
        r.hidden = false;
        r.innerHTML = '<div class="short"><b>Réponse en 20 secondes</b>' + q.short + '</div>' +
          '<ul class="points">' + q.points.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
          (q.example ? '<div class="ex"><b>Ton exemple vécu</b>' + q.example + "</div>" : "") +
          (q.trap ? '<div class="trap"><b>Piège</b>' + q.trap + "</div>" : "");
        $("#exam-next").hidden = true;
        $("#exam-no").hidden = false; $("#exam-yes").hidden = false;
        this.playSaved(q.id);
        return;
      }
      // après la dernière note : résultat
      this.finish();
    },

    grade: function (ok) {
      var q = this.questions[this.i];
      this.scores.push({ id: q.id, q: q.q, ok: ok });
      var c = state.cards[q.id] || { b: 0, d: today() };
      if (ok) { c.b = Math.min(5, (c.b || 1) + 1); c.d = daysAgo(-INTERVALS[c.b]); }
      else { c.b = 1; c.d = today(); }
      state.cards[q.id] = c; save("cards", state.cards);
      this.keepRec(q.id);
      this.i++;
      if (this.i < this.questions.length) this.showQuestion();
      else this.finish();
    },

    finish: function () {
      clearInterval(this.iv);
      var stopped = this.scores.length === 0;
      if (!stopped) {
        var ok = this.scores.filter(function (s) { return s.ok; }).length;
        var entry = { d: new Date().toISOString().slice(0, 16).replace("T", " "), n: this.scores.length, ok: ok, misses: this.scores.filter(function (s) { return !s.ok; }).map(function (s) { return s.id; }) };
        state.exams.unshift(entry);
        state.exams = state.exams.slice(0, 12);
        save("exams", state.exams);
        $("#exam-score-title").textContent = ok + " / " + this.scores.length + " réponses tenues";
        var misses = entry.misses.map(function (id) {
          var q = P.qa.filter(function (x) { return x.id === id; })[0];
          return q ? '<a href="#' + id + '" data-open="' + id + '">' + q.q + "</a>" : "";
        }).filter(Boolean);
        $("#exam-score-line").innerHTML = misses.length
          ? "À retravailler (remontées en boîte 1 de la file de révision) :"
          : "Zéro carte en échec — la file de révision n'a pas bougé.";
        $("#exam-score-list").innerHTML = misses.length ? '<div class="exam-misses">' + misses.join("") + "</div>" : "";
        this.active = false;
        $("#exam-run").hidden = true; $("#exam-result").hidden = false;
        drawExamHistory();
        updateProgress();
      } else {
        this.active = false;
        $("#exam-run").hidden = true; $("#exam-setup").hidden = false;
        drawExamHistory();
      }
    },

    stop: function () { this.active = false; clearInterval(this.iv); $("#exam-run").hidden = true; $("#exam-setup").hidden = false; drawExamHistory(); },

    /* ---------- micro : MediaRecorder, stockage local uniquement ---------- */
    resetMic: function () {
      var b = $("#exam-mic"); b.textContent = "🎙 Enregistrer ma réponse"; b.setAttribute("aria-pressed", "false");
      $("#exam-mic-state").textContent = "";
      if (this.rec && this.rec.state === "recording") { try { this.rec.stop(); } catch (e) {} }
      this.rec = null; this.recChunks = []; this.recQ = null;
    },
    mic: function () {
      var self = this;
      if (this.rec && this.rec.state === "recording") { this.rec.stop(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        $("#exam-mic-state").textContent = "Enregistrement indisponible sur ce navigateur.";
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        var mr = new MediaRecorder(stream);
        self.rec = mr; self.recChunks = []; self.recQ = self.questions[self.i] ? self.questions[self.i].id : null;
        mr.ondataavailable = function (e) { if (e.data && e.data.size) self.recChunks.push(e.data); };
        mr.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          var blob = new Blob(self.recChunks, { type: self.recChunks.length ? self.recChunks[0].type : "audio/webm" });
          self.recBlob = blob;
          $("#exam-mic").textContent = "🎙 Réenregistrer";
          $("#exam-mic").setAttribute("aria-pressed", "true");
          $("#exam-mic-state").textContent = "Enregistré (local). Écoute possible dès la phase de révision — jamais envoyé.";
          var play = $("#exam-play");
          play.src = URL.createObjectURL(blob); play.hidden = false;
        };
        mr.start();
        $("#exam-mic").textContent = "⏹ Stop";
        $("#exam-mic").setAttribute("aria-pressed", "true");
        $("#exam-mic-state").textContent = "🔴 On enregistre — réponds à voix haute.";
      }).catch(function () {
        $("#exam-mic-state").textContent = "Micro refusé par le navigateur — l'examen continue sans enregistrement.";
      });
    },
    keepRec: function (qid) {
      if (!this.recBlob || !qid || !this.recQ || this.recQ !== qid) return;
      var self = this;
      var blob = this.recBlob;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var recs = JSON.parse(localStorage.getItem(KEY + "recs") || "{}");
          recs[qid] = { d: today(), a: fr.result };
          var keys = Object.keys(recs);
          if (keys.length > 6) keys.slice(0, keys.length - 6).forEach(function (k) { delete recs[k]; });
          var payload = JSON.stringify(recs);
          if (payload.length > 4200000) { delete recs[qid]; return; } // ~4 Mo : au-delà, on n'insiste pas
          localStorage.setItem(KEY + "recs", payload);
        } catch (e) {}
      };
      fr.readAsDataURL(blob);
      this.recBlob = null;
    },
    playSaved: function (qid) {
      try {
        var recs = JSON.parse(localStorage.getItem(KEY + "recs") || "{}");
        if (recs[qid]) {
          var play = $("#exam-play");
          play.src = recs[qid].a; play.hidden = false;
          $("#exam-mic-state").textContent = "Réponse du " + recs[qid].d + " enregistrée lors d'un examen précédent.";
        }
      } catch (e) {}
    }
  };
  var exam = examCtl;

  function examKey(e) {
    if (!examCtl.active) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    var revealPhase = !$("#exam-no").hidden;
    if (e.code === "Space") {
      e.preventDefault();
      if (!revealPhase) { e.preventDefault(); examCtl.nextPhase(); }
    } else if (e.key === "1" && revealPhase) { examCtl.grade(false); }
    else if (e.key === "2" && revealPhase) { examCtl.grade(true); }
    else if (e.key === "Escape") { examCtl.stop(); }
  }

  function drawExamHistory() {
    var el = $("#exam-history");
    if (!el) return;
    if (!state.exams.length) { el.innerHTML = ""; return; }
    el.innerHTML = "<h4 class='mini'>Historique des examens</h4>" + state.exams.slice(0, 8).map(function (x) {
      var pct = Math.round((x.ok / x.n) * 100);
      return '<div class="exam-hist-row"><span>' + x.d + '</span><span>' + x.ok + ' / ' + x.n + ' tenues</span><span class="exam-hist-bar"><i style="width:' + pct + '%"></i></span></div>';
    }).join("");
  }

  function setupExam() {
    var themeSel = $("#exam-theme");
    themeSel.innerHTML = P.themes.filter(function (t) { return t.id !== "all"; }).map(function (t) {
      return '<option value="' + t.id + '">' + t.label + "</option>";
    }).join("") + '<option value="all" selected>Toutes les questions</option>';
    $("#exam-start").addEventListener("click", function () { examCtl.start(); });
    $("#exam-next").addEventListener("click", function () { examCtl.nextPhase(); });
    $("#exam-no").addEventListener("click", function () { examCtl.grade(false); });
    $("#exam-yes").addEventListener("click", function () { examCtl.grade(true); });
    $("#exam-stop").addEventListener("click", function () { examCtl.stop(); });
    $("#exam-mic").addEventListener("click", function () { examCtl.mic(); });
    $("#exam-again").addEventListener("click", function () { $("#exam-result").hidden = true; examCtl.start(); });
    $("#exam-back").addEventListener("click", function () { $("#exam-result").hidden = true; $("#exam-setup").hidden = false; drawExamHistory(); });
    drawExamHistory();
  }

  /* =====================================================================
     PROGRESSION
     ===================================================================== */
  function updateProgress() {
    var askTotal = P.ask.reduce(function (n, g) { return n + g.items.length; }, 0);
    var askDone = Object.keys(state.ask).filter(function (k) { return state.ask[k]; }).length;
    var chkTotal = P.checklist.j1.length + P.checklist.jourJ.length;
    var chkDone = Object.keys(state.check).filter(function (k) { return state.check[k]; }).length;
    var cardTotal = P.qa.length;
    var cardDone = P.qa.filter(function (q) { var c = state.cards[q.id]; return c && c.b >= 3; }).length;
    var todoTotal = P.todos.length;
    var todoDone = P.todos.filter(function (t) { return (state.todos[t.id] || "").trim(); }).length;
    var total = askTotal + chkTotal + cardTotal + todoTotal;
    var done = askDone + chkDone + cardDone + todoDone;
    var pct = Math.round((done / total) * 100);
    document.documentElement.style.setProperty("--p", pct);
    $("#prog-pct").textContent = pct + " %";
    $("#prog-detail").innerHTML = "à poser " + askDone + "/" + askTotal + " · checklist " + chkDone + "/" + chkTotal +
      " · cartes ≥ boîte 3 " + cardDone + "/" + cardTotal + " · ✎ remplis " + todoDone + "/" + todoTotal;
  }

  function resetAll() {
    if (!confirm("Effacer toute la progression (questions cochées, checklist, cartes Leitner, champs ✎, historique d'examens) ?") ) return;
    state.ask = {}; state.check = {}; state.cards = {}; state.todos = {}; state.exams = [];
    state.today = { d: today(), n: 0 };
    ["ask", "check", "cards", "todos", "exams", "today", "recs"].forEach(function (k) { try { localStorage.removeItem(KEY + k); } catch (e) {} });
    $$("input[type=checkbox]").forEach(function (c) { c.checked = false; });
    $$("#todos-list textarea").forEach(function (ta) { ta.value = ""; ta.closest(".todo-item").classList.remove("done"); var b = ta.closest(".todo-item").querySelector(".todo-head b"); b.textContent = "✎ " + b.textContent.replace(/^✔ |^✎ /, ""); });
    updateTodosProgress();
    drawExamHistory();
    updateProgress(); nextCard();
  }

  /* =====================================================================
     INIT
     ===================================================================== */
  function init() {
    renderNav();
    renderHero();
    renderSteps();
    renderPoste();
    renderPitches();
    renderQA();
    renderAsk();
    renderEpargne();
    renderTodos();
    renderChecklist();
    setupTrainer();
    setupTrainerModes();
    setupExam();
    updateProgress();

    $(".topbar .toggle").addEventListener("click", openSide);
    $(".scrim").addEventListener("click", closeSide);
    $$(".js-print").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
    $('a[href="#entrainement"], a[href="#checklist"], a[href="#mes-infos"]');
    $$('a[href="#entrainement"], a[href="#checklist"], a[href="#mes-infos"]').forEach(function (a) {
      a.addEventListener("click", function () {
        setTimeout(function () { var t = document.getElementById(a.getAttribute("href").slice(1)); if (t) t.scrollIntoView({ behavior: "smooth" }); }, 30);
      });
    });
    $("#theme-toggle").addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(cur);
      try { localStorage.setItem(KEY + "uiTheme", cur); } catch (e) {}
    });
    $("#reset").addEventListener("click", resetAll);
    window.addEventListener("beforeprint", function () {
      $$("details").forEach(function (d) { if (!d.open) { d.dataset.wasClosed = "1"; d.open = true; } });
    });
    window.addEventListener("afterprint", function () {
      $$("details[data-was-closed]").forEach(function (d) { d.open = false; delete d.dataset.wasClosed; });
    });
    if (location.hash && /^#q-/.test(location.hash)) {
      var d = document.getElementById(location.hash.slice(1));
      if (d) { d.open = true; setTimeout(function () { d.scrollIntoView({ behavior: "smooth", block: "start" }); }, 200); }
    }
    applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
