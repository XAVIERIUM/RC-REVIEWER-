(function () {
  "use strict";

  var DATA = window.REVIEWER;
  var STORE_KEY = "ce-reviewer-v1";
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Storage ---------- */
  var state = loadState();
  function loadState() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (s) return Object.assign({ read: {}, bookmarks: {}, exam: null }, s);
    } catch (e) {}
    return { read: {}, bookmarks: {}, exam: null };
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ---------- Index ---------- */
  var sectionIndex = [];
  var chapterById = {};
  DATA.chapters.forEach(function (ch) {
    chapterById[ch.id] = ch;
    ch.sections.forEach(function (s) {
      var tmp = document.createElement("div");
      tmp.innerHTML = s.html;
      sectionIndex.push({
        chapterId: ch.id,
        chapterTitle: ch.title,
        sectionId: s.id,
        title: s.title,
        pages: s.pages,
        text: (tmp.textContent || "").replace(/\s+/g, " ").trim()
      });
    });
  });
  var totalSections = sectionIndex.length;

  /* ---------- Helpers ---------- */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function renderMath(el) {
    if (!el || typeof renderMathInElement !== "function") return;
    renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true }
      ],
      throwOnError: false
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pct(n, d) { return d ? Math.round((n / d) * 100) : 0; }
  function sectionsReadCount() {
    return Object.keys(state.read).filter(function (k) { return state.read[k]; }).length;
  }

  /* ---------- Sidebar ---------- */
  function buildNav() {
    var current = currentRoute().chapter;
    var html = "";
    DATA.chapters.forEach(function (ch) {
      html += '<div class="nav-group">Chapter ' + ch.num + "</div>";
      html += '<a href="#/' + ch.id + '" class="' + (current === ch.id ? "active" : "") + '">' +
        '<span class="nav-num">' + ch.num + ".</span>" + esc(ch.title) + "</a>";
    });
    $("nav").innerHTML = html;
    updateProgress();
  }
  function updateProgress() {
    var n = sectionsReadCount();
    var p = pct(n, totalSections);
    $("progressPct").textContent = p + "%";
    $("progressFill").style.width = p + "%";
  }

  /* ---------- Routing ---------- */
  function currentRoute() {
    var h = (location.hash || "#/").replace(/^#\/?/, "");
    var parts = h.split("/");
    var chapter = parts[0] || "";
    if (chapter === "bookmarks") return { view: "bookmarks" };
    if (chapter === "exam") return { view: "exam", chapter: parts[1] || "all" };
    if (chapter && chapterById[chapter]) return { view: "chapter", chapter: chapter };
    return { view: "home" };
  }

  function go(hash) {
    if (location.hash === hash) render(); else location.hash = hash;
    closeMenu();
  }

  function render() {
    var r = currentRoute();
    buildNav();
    if (r.view === "home") renderHome();
    else if (r.view === "chapter") renderChapter(chapterById[r.chapter]);
    else if (r.view === "bookmarks") renderBookmarks();
    else if (r.view === "exam") openExam(r.chapter);
    $("content").scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function setTitle(t) {
    $("topbarTitle").textContent = t;
    document.title = t + " | CE Reviewer";
  }

  /* ---------- Views ---------- */
  function creditBlock() {
    var c = DATA.credit;
    return '<div class="reviewee"><h3>A word for the reviewee</h3>' +
      "<p>" + esc(c.verse) + "</p>" +
      '<p class="verse">' + esc(c.quote) + "</p>" +
      "<p>Good luck and God bless!</p>" +
      '<p class="credit">' + esc(c.by) + "</p></div>";
  }

  function renderHome() {
    setTitle(DATA.title);
    var totalQ = DATA.chapters.reduce(function (a, c) { return a + c.quiz.length; }, 0);
    var rows = DATA.chapters.map(function (ch) {
      var done = ch.sections.filter(function (s) { return state.read[s.id]; }).length;
      return '<tr><td><a href="#/' + ch.id + '">' + ch.num + ". " + esc(ch.title) + "</a></td>" +
        '<td class="num nowrap">' + esc(ch.pages) + "</td>" +
        '<td class="num">' + ch.sections.length + "</td>" +
        '<td class="num">' + done + " / " + ch.sections.length + "</td></tr>";
    }).join("");
    $("content").innerHTML =
      '<div class="chap-head"><h1>' + esc(DATA.title) + "</h1></div>" +
      '<p class="lead">' + esc(DATA.subtitle) + "</p>" +
      '<div class="note warn"><span class="note-tag">Code edition</span>' + esc(DATA.note) + "</div>" +
      '<h2>Chapters</h2>' +
      '<div class="table-wrap"><table><thead><tr><th>Topic</th><th class="num">Book pages</th><th class="num">Sections</th><th class="num">Read</th></tr></thead><tbody>' +
      rows + "</tbody></table></div>" +
      '<h2>Practice</h2>' +
      '<p>' + totalQ + ' practice questions across all chapters. Study mode shows the explanation after each section. Exam mode is timed and shows your score at the end.</p>' +
      '<p><a class="btn" href="#/exam/all">Start a mixed practice exam</a></p>' +
      '<h2>Tips</h2><ul>' +
      '<li>Use the search box to find a formula or topic.</li>' +
      '<li>Bookmark sections to come back to them later.</li>' +
      '<li>Your reading progress is saved in this browser only.</li>' +
      '<li>Use the PDF button to save the current chapter as a PDF.</li>' +
      "</ul>" +
      creditBlock();
    renderMath($("content"));
  }

  function sectionHTML(ch, s) {
    var on = !!state.bookmarks[s.id];
    var rd = !!state.read[s.id];
    return '<section class="section" id="' + s.id + '">' +
      '<div class="sec-head"><h3>' + esc(s.title) + '</h3>' +
      '<div class="sec-tools">' +
      '<button class="tool-btn' + (on ? " on" : "") + '" data-bm="' + s.id + '" title="Bookmark" aria-label="Bookmark">' + (on ? "&#9733;" : "&#9734;") + "</button>" +
      '<button class="tool-btn read' + (rd ? " on" : "") + '" data-read="' + s.id + '" title="Mark as read" aria-label="Mark as read">' + (rd ? "&#10003;" : "&#9633;") + "</button>" +
      "</div></div>" +
      '<div class="sec-meta" style="font-size:12.5px;color:var(--muted);margin:0 0 8px">' + (/^Not/.test(s.pages) ? esc(s.pages) : 'Book ' + esc(s.pages)) + "</div>" +
      s.html + "</section>";
  }

  function renderChapter(ch) {
    setTitle("Chapter " + ch.num + ": " + ch.title);
    var idx = DATA.chapters.indexOf(ch);
    var prev = DATA.chapters[idx - 1], next = DATA.chapters[idx + 1];
    var nav = '<div class="exam-foot" style="margin-top:28px">' +
      (prev ? '<a class="btn ghost" href="#/' + prev.id + '">&larr; ' + esc(prev.title) + "</a>" : "<span></span>") +
      (next ? '<a class="btn" href="#/' + next.id + '">' + esc(next.title) + " &rarr;</a>" : "<span></span>") +
      "</div>";
    $("content").innerHTML =
      '<div class="chap-head"><h1>Chapter ' + ch.num + ": " + esc(ch.title) + "</h1></div>" +
      '<div class="chap-meta">Book pages ' + esc(ch.pages) + " · " + ch.sections.length + " sections · " + ch.quiz.length + ' practice questions</div>' +
      '<p><a class="btn ghost" href="#/exam/' + ch.id + '">Practice this chapter (exam mode)</a></p>' +
      ch.sections.map(function (s) { return sectionHTML(ch, s); }).join("") +
      '<p style="font-size:13px;color:var(--muted);margin-top:24px">Source: Gillesania, RC Design, 2nd ed. (NSCP 2001). Practice questions are written for this reviewer and are not from the book. Items marked Book check need verification against your edition.</p>' +
      nav + creditBlock();
    renderMath($("content"));
  }

  function renderBookmarks() {
    setTitle("Bookmarks");
    var list = sectionIndex.filter(function (s) { return state.bookmarks[s.sectionId]; });
    var body = list.length
      ? list.map(function (s) {
          return '<div class="bm-item"><div><a href="#/' + s.chapterId + '" data-goto="' + s.sectionId + '">' + esc(s.title) + '</a>' +
            '<div class="bm-chap">' + esc(s.chapterTitle) + " · Book " + esc(s.pages) + "</div></div>" +
            '<button class="tool-btn on" data-bm="' + s.sectionId + '" title="Remove">&#9733;</button></div>';
        }).join("")
      : '<div class="empty-state"><h2>No bookmarks yet</h2><p>Click the star on any section to save it here.</p></div>';
    $("content").innerHTML = '<div class="chap-head"><h1>Bookmarks</h1></div>' + body;
  }

  /* ---------- Search ---------- */
  function runSearch(q) {
    var box = $("searchResults");
    q = q.trim().toLowerCase();
    if (!q) { box.hidden = true; box.innerHTML = ""; return; }
    var words = q.split(/\s+/);
    var hits = sectionIndex.filter(function (s) {
      var hay = (s.title + " " + s.chapterTitle + " " + s.text).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    }).slice(0, 12);
    box.hidden = false;
    if (!hits.length) { box.innerHTML = '<div class="sr-empty">No matches.</div>'; return; }
    box.innerHTML = hits.map(function (s) {
      var i = s.text.toLowerCase().indexOf(words[0]);
      var snip = i > -1 ? s.text.substr(Math.max(0, i - 50), 120) : s.text.substr(0, 110);
      return '<div class="sr-item" data-goto="' + s.sectionId + '" data-chap="' + s.chapterId + '">' +
        '<div class="sr-chap">Ch ' + chapterById[s.chapterId].num + " · " + esc(s.pages) + "</div>" +
        '<div class="sr-title">' + esc(s.title) + "</div>" +
        '<div class="sr-snippet">' + esc(snip) + "…</div></div>";
    }).join("");
  }

  /* ---------- Exam mode ---------- */
  function examPool(which) {
    if (which === "all") {
      var all = [];
      DATA.chapters.forEach(function (ch) {
        ch.quiz.forEach(function (q, i) { all.push({ q: q, chapter: ch, key: ch.id + "-" + i }); });
      });
      return all;
    }
    var c = chapterById[which];
    return c ? c.quiz.map(function (q, i) { return { q: q, chapter: c, key: c.id + "-" + i }; }) : [];
  }

  function openExam(which) {
    var pool = examPool(which);
    setTitle("Practice exam");
    if (!pool.length) { go("#/"); return; }
    var exam = {
      which: which,
      items: shuffle(pool),
      answers: {},
      index: 0,
      started: Date.now(),
      limitSec: pool.length * 60,
      submitted: false
    };
    state.exam = null; // not persisted across reloads
    showExam(exam);
  }

  function showExam(exam) {
    var overlay = $("exam");
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    if (exam.timer) clearInterval(exam.timer);
    exam.timer = setInterval(function () {
      if (exam.submitted) return;
      var left = exam.limitSec - Math.floor((Date.now() - exam.started) / 1000);
      var el = document.getElementById("examTimer");
      if (!el) return;
      if (left <= 0) { submitExam(exam); return; }
      el.textContent = fmt(left);
    }, 1000);
    drawExam(exam);
    closeExitHandlers(exam);
  }

  function fmt(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  function drawExam(exam) {
    var inner = $("examInner");
    if (exam.submitted) return drawResults(exam);
    var total = exam.items.length;
    var it = exam.items[exam.index];
    var answered = Object.keys(exam.answers).length;
    var grid = exam.items.map(function (x, i) {
      var cls = "quiz-num" + (i === exam.index ? " current" : "") + (exam.answers[i] !== undefined ? " answered" : "");
      return '<button class="' + cls + '" data-go="' + i + '">' + (i + 1) + "</button>";
    }).join("");
    var opts = it.q.options.map(function (o, i) {
      var sel = exam.answers[exam.index] === i ? " sel" : "";
      return '<div class="exam-opt' + sel + '" data-opt="' + i + '"><span class="opt-key">' + String.fromCharCode(65 + i) + '.</span><span>' + o + "</span></div>";
    }).join("");
    inner.innerHTML =
      '<div class="exam-bar"><div class="eb-title">Practice exam</div>' +
      '<div class="eb-stat">' + answered + " of " + total + " answered</div>" +
      '<div class="exam-timer" id="examTimer">' + fmt(Math.max(0, exam.limitSec - Math.floor((Date.now() - exam.started) / 1000))) + "</div>" +
      '<button class="btn ghost" id="examClose">Exit</button></div>' +
      '<div class="chap-meta" style="margin:0">Question ' + (exam.index + 1) + " of " + total + " · " + esc(it.chapter.title) + "</div>" +
      '<div class="exam-q">' + it.q.q + "</div>" +
      '<div class="exam-opts">' + opts + "</div>" +
      '<div class="exam-foot"><button class="btn ghost" id="examPrev"' + (exam.index === 0 ? " disabled" : "") + '>Previous</button>' +
      (exam.index < total - 1
        ? '<button class="btn" id="examNext">Next</button>'
        : '<button class="btn" id="examSubmit">Submit exam</button>') + "</div>" +
      '<div class="quiz-grid">' + grid + "</div>";
    renderMath(inner);
  }

  function drawResults(exam) {
    var total = exam.items.length, right = 0;
    exam.items.forEach(function (x, i) { if (exam.answers[i] === x.q.answer) right++; });
    var wrong = [];
    exam.items.forEach(function (x, i) {
      if (exam.answers[i] !== x.q.answer) wrong.push({ x: x, i: i });
    });
    var reviewHtml = wrong.length ? wrong.map(function (w) {
      var mine = exam.answers[w.i];
      return '<div class="review-item"><div class="ri-q">' + w.x.q.q + "</div>" +
        '<div class="ri-ans"><span class="lbl">Your answer:</span> ' +
        (mine === undefined ? "<em>not answered</em>" : String.fromCharCode(65 + mine) + ". " + w.x.q.options[mine]) + "</div>" +
        '<div class="ri-ans"><span class="lbl">Correct:</span> ' + String.fromCharCode(65 + w.x.q.answer) + ". " + w.x.q.options[w.x.q.answer] + "</div>" +
        '<div class="ri-ans"><span class="lbl">Why:</span> ' + w.x.q.explain + "</div>" +
        '<div class="ri-ans" style="color:var(--muted);font-size:12.5px">' + esc(w.x.chapter.title) + "</div></div>";
    }).join("") : '<p class="tag-right">No wrong answers. Well done.</p>';
    $("examInner").innerHTML =
      '<div class="exam-bar"><div class="eb-title">Exam result</div>' +
      '<button class="btn ghost" id="examClose">Close</button></div>' +
      '<div class="result-card"><div class="result-score">' + pct(right, total) + '%</div>' +
      '<div class="result-sub">' + right + " correct out of " + total + " · time used " + fmt(Math.floor((Date.now() - exam.started) / 1000)) + "</div>" +
      '<p><button class="btn" id="examRetry">Try again (new order)</button></p></div>' +
      '<h2>Review of wrong answers</h2>' + reviewHtml;
    renderMath($("examInner"));
  }

  function submitExam(exam) {
    if (exam.submitted) return;
    exam.submitted = true;
    clearInterval(exam.timer);
    drawExam(exam);
  }

  function closeExam() {
    var overlay = $("exam");
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (exam_ref && exam_ref.timer) clearInterval(exam_ref.timer);
    exam_ref = null;
  }

  var exam_ref = null;
  function closeExitHandlers(exam) { exam_ref = exam; }

  /* ---------- Menu (mobile) ---------- */
  function openMenu() { $("sidebar").classList.add("open"); $("scrim").hidden = false; }
  function closeMenu() { $("sidebar").classList.remove("open"); $("scrim").hidden = true; }

  /* ---------- Events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target;

    var bm = t.closest("[data-bm]");
    if (bm) {
      var id = bm.getAttribute("data-bm");
      state.bookmarks[id] = !state.bookmarks[id];
      if (!state.bookmarks[id]) delete state.bookmarks[id];
      saveState();
      if (currentRoute().view === "bookmarks") renderBookmarks(); else render();
      return;
    }

    var rd = t.closest("[data-read]");
    if (rd) {
      var rid = rd.getAttribute("data-read");
      state.read[rid] = !state.read[rid];
      if (!state.read[rid]) delete state.read[rid];
      saveState();
      render();
      return;
    }

    var go_ = t.closest("[data-goto]");
    if (go_) {
      var sid = go_.getAttribute("data-goto");
      var chapId = null;
      sectionIndex.forEach(function (s) { if (s.sectionId === sid) chapId = s.chapterId; });
      $("searchInput").value = "";
      runSearch("");
      location.hash = "#/" + chapId;
      setTimeout(function () {
        var el = document.getElementById(sid);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return;
    }

    var sr = t.closest(".sr-item");
    if (sr) return;

    var ex = t.closest("[data-opt]");
    if (ex && !$("exam").hidden) {
      var ref = exam_ref;
      if (ref && !ref.submitted) {
        ref.answers[ref.index] = parseInt(ex.getAttribute("data-opt"), 10);
        drawExam(ref);
      }
      return;
    }

    var qg = t.closest("[data-go]");
    if (qg && exam_ref) {
      exam_ref.index = parseInt(qg.getAttribute("data-go"), 10);
      drawExam(exam_ref);
      return;
    }

    if (t.id === "examNext" && exam_ref) { exam_ref.index++; drawExam(exam_ref); return; }
    if (t.id === "examPrev" && exam_ref) { exam_ref.index--; drawExam(exam_ref); return; }
    if (t.id === "examSubmit" && exam_ref) { submitExam(exam_ref); return; }
    if (t.id === "examRetry" && exam_ref) {
      var which = exam_ref.which;
      closeExam();
      openExam(which);
      return;
    }
    if (t.id === "examClose") { closeExam(); location.hash = "#/"; render(); return; }
  });

  $("searchInput").addEventListener("input", function (e) { runSearch(e.target.value); });
  $("searchInput").addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.target.value = ""; runSearch(""); }
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search")) { $("searchResults").hidden = true; }
  });

  $("homeBtn").addEventListener("click", function () { go("#/"); });
  $("bmBtn").addEventListener("click", function () { go("#/bookmarks"); closeMenu(); });
  $("examNavBtn").addEventListener("click", function () { go("#/exam/all"); });
  $("examBtn").addEventListener("click", function () { go("#/exam/all"); });
  $("printBtn").addEventListener("click", function () { window.print(); });
  $("menuBtn").addEventListener("click", function () {
    if ($("sidebar").classList.contains("open")) closeMenu(); else openMenu();
  });
  $("scrim").addEventListener("click", closeMenu);

  window.addEventListener("hashchange", function () {
    if (currentRoute().view !== "exam") closeExam();
    render();
  });
  window.addEventListener("load", function () { renderMath(document.body); });

  render();
})();
