/* =========================================================================
   GÓC NGHỀ — Bộ máy trò chơi
   Không cần cài đặt hay build: mở index.html là chạy.
   ========================================================================= */
(function () {
  'use strict';

  var CAREERS = window.GOCNGHE_CAREERS;
  var CONFIG = window.GOCNGHE_CONFIG || {};
  var ART = window.GN_ART;
  var SAVE_KEY = 'gocnghe-save-v1';
  var START_VALUE = 50;
  var PASS_AVG = 55;
  var app = document.getElementById('app');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Trạng thái ---------------- */
  var state = loadSave() || freshState();
  var run = { queue: [], idx: 0, mode: 'intro', typing: null, snapshot: null, lastChoice: null, portrait: null, drawer: null };

  function freshState() {
    return { player: { name: '', pr: 'chị' }, careerId: null, chapter: 0, scene: 0, phase: 'home',
      stats: {}, flags: {}, log: [], notes: [], checkpoints: [], chapterStart: {}, rewinds: 0, done: {} };
  }
  function loadSave() {
    try { var raw = localStorage.getItem(SAVE_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* bỏ qua khi trình duyệt chặn lưu */ }
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function career(id) { id = id || state.careerId; for (var i = 0; i < CAREERS.length; i++) if (CAREERS[i].id === id) return CAREERS[i]; return null; }
  function chapter() { return career().chapters[state.chapter]; }
  function scene() { return chapter().scenes[state.scene]; }
  function countScenes(c) { return c.chapters.reduce(function (n, ch) { return n + ch.scenes.length; }, 0); }

  /* ---------------- Tiện ích ---------------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function T(s) {
    var xung = state.player.pr || 'chị';
    var thay = xung === 'anh' ? 'thầy' : 'cô';
    var ten = state.player.name || 'bạn';
    return String(s).replace(/\{ten\}/g, ten).replace(/\{xung\}/g, xung).replace(/\{Xung\}/g, cap(xung))
      .replace(/\{thay\}/g, thay).replace(/\{Thay\}/g, cap(thay));
  }
  function hasAny(key) {
    var list = Array.isArray(key) ? key : [key];
    for (var i = 0; i < list.length; i++) if (state.flags[list[i]]) return true;
    return false;
  }
  function visible(lines) {
    return (lines || []).filter(function (l) {
      if (l.if && !hasAny(l.if)) return false;
      if (l.not && hasAny(l.not)) return false;
      return true;
    });
  }
  function avg(stats) {
    var keys = Object.keys(stats); if (!keys.length) return 0;
    return keys.reduce(function (s, k) { return s + stats[k]; }, 0) / keys.length;
  }
  function level(v) { return v >= 65 ? 'hi' : v >= 45 ? 'mid' : 'lo'; }
  function clamp(v) { return Math.max(0, Math.min(100, v)); }
  function statName(id) { var s = career().stats.filter(function (x) { return x.id === id; })[0]; return s ? s.name : id; }
  function speakerName(w) {
    if (w === 'n') return '';
    if (w === 'me') return state.player.name || 'Bạn';
    var c = career().cast[w]; return c ? c.name : w;
  }
  function setTheme(c) {
    document.body.classList.remove('in-game');
    document.documentElement.style.setProperty('--accent', c ? c.color : '#f2c14e');
    document.documentElement.style.setProperty('--accent-ink', c ? c.ink : '#3a2a00');
  }
  function scrollTop() { try { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }

  var ICON_BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h11"/></svg>';
  var ICON_HOME = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';

  /* =======================================================================
     TRANG CHỦ
     ======================================================================= */
  function renderHome() {
    setTheme(null);
    state.phase = state.careerId ? state.phase : 'home';
    var inProgress = state.careerId && state.phase !== 'home' && state.phase !== 'ending';
    var books = CAREERS.map(function (c) {
      var done = state.done[c.id];
      return '<button class="book" data-career="' + c.id + '">' +
        '<div class="book-cover" style="background:' + c.color + ';color:' + c.ink + '">' +
          '<span class="book-icon">' + ART.coverIcon(c.id) + '</span>' +
          (done ? '<span class="stamp">Đã thử<br>' + esc(done) + '</span>' : '') +
          '<div class="book-label"><strong>' + esc(c.name) + '</strong>' +
            (done ? '<span class="done-note">Đã thử: ' + esc(done) + '</span>' : '') +
            '<div class="book-more"><div><span class="field">' + esc(c.field) + ' — ' + c.chapters.length + ' chương, ' + countScenes(c) + ' tình huống</span>' +
            '<p>' + esc(c.blurb) + '</p></div></div></div>' +
        '</div></button>';
    }).join('');

    app.innerHTML =
      '<div class="home wrap">' +
        '<section class="cover">' +
          '<div class="cover-grid">' +
            '<div class="brand"><h1>Góc Nghề</h1>' +
              '<p class="slogan">Chơi ảo – Định hướng thật</p>' + '</div>' +
            '<form class="label" id="nameForm" autocomplete="off">' +
              '<h2>Vở thử nghề</h2>' +
              '<div class="row"><span>Họ và tên:</span><input type="text" id="pname" maxlength="24" placeholder="viết tên bạn" value="' + esc(state.player.name) + '" aria-label="Họ và tên"></div>' +
              '<div class="row"><span>Mọi người gọi bạn là:</span>' +
                '<div class="pron" role="radiogroup" aria-label="Xưng hô">' +
                  '<label><input type="radio" name="pr" value="anh"' + (state.player.pr === 'anh' ? ' checked' : '') + '><span>anh</span></label>' +
                  '<label><input type="radio" name="pr" value="chị"' + (state.player.pr !== 'anh' ? ' checked' : '') + '><span>chị</span></label>' +
                '</div></div>' +
            '</form>' +
          '</div>' +
        '</section>' +
        (inProgress ? '<div class="resume"><p>Bạn đang chơi dở <b>' + esc(career().name) + '</b>, chương ' + (state.chapter + 1) + '.</p>' +
          '<button class="btn chalk" id="resumeBtn">Chơi tiếp</button></div>' : '') +
        '<h2 class="section-title">Chọn một nghề để thử</h2>' +
        '<div class="shelf">' + books + '</div>' +
        '<div class="home-links"><button class="btn chalk" id="lookupBtn">Tra cứu ngành và tuyển sinh</button>' +
          (CONFIG.feedbackUrl ? '<a class="btn chalk" href="' + esc(CONFIG.feedbackUrl) + '" target="_blank" rel="noopener">Góp ý cho nhóm</a>' : '') + '</div>'  +
      '</div>';

    function readPlayer() {
      state.player.name = document.getElementById('pname').value.trim();
      var r = app.querySelector('input[name=pr]:checked'); state.player.pr = r ? r.value : 'chị';
      save();
    }
    document.getElementById('nameForm').addEventListener('submit', function (e) { e.preventDefault(); readPlayer(); });
    document.getElementById('pname').addEventListener('change', readPlayer);
    app.querySelectorAll('input[name=pr]').forEach(function (r) { r.addEventListener('change', readPlayer); });
    app.querySelectorAll('.book').forEach(function (b) {
      b.addEventListener('click', function () { readPlayer(); startCareer(b.getAttribute('data-career')); });
    });
    var rb = document.getElementById('resumeBtn');
    if (rb) rb.addEventListener('click', function () { readPlayer(); resume(); });
    document.getElementById('lookupBtn').addEventListener('click', function () { renderLookup(); });
  }

  /* =======================================================================
     BẮT ĐẦU / TIẾP TỤC
     ======================================================================= */
  function startCareer(id) {
    var c = career(id);
    state.careerId = id; state.chapter = 0; state.scene = 0; state.phase = 'scene';
    state.stats = {}; c.stats.forEach(function (s) { state.stats[s.id] = START_VALUE; });
    state.flags = {}; state.log = []; state.notes = []; state.checkpoints = []; state.rewinds = 0;
    checkpoint();
    renderGame(); playScene();
  }
  function checkpoint() {
    state.checkpoints[state.chapter] = clone({ stats: state.stats, flags: state.flags, log: state.log, notes: state.notes });
    state.chapterStart = clone(state.stats);
  }
  function resume() {
    if (!state.careerId) return renderHome();
    if (state.phase === 'report') return renderReport();
    if (state.phase === 'ending') return renderEnding();
    renderGame(); playScene();
  }
  function replayFrom(ch) {
    var cp = state.checkpoints[ch]; if (!cp) return;
    state.stats = clone(cp.stats); state.flags = clone(cp.flags); state.log = clone(cp.log); state.notes = clone(cp.notes);
    state.checkpoints = state.checkpoints.slice(0, ch + 1);
    state.chapter = ch; state.scene = 0; state.phase = 'scene'; state.chapterStart = clone(state.stats);
    renderGame(); playScene();
  }

  /* =======================================================================
     MÀN CHƠI
     ======================================================================= */
  function renderGame() {
    var c = career(); setTheme(c);
    document.body.classList.add('in-game');
    app.innerHTML =
      '<div class="game wrap">' +
        '<header class="topbar">' +
          '<button class="iconbtn" id="homeBtn" aria-label="Về trang chủ">' + ICON_HOME + '<span>Góc Nghề</span></button>' +
          '<div class="where"><strong id="whereTitle"></strong><span id="whereRole"></span></div>' +
          '<button class="iconbtn" id="notebookBtn" aria-label="Mở sổ tay">' + ICON_BOOK + '<span>Sổ tay</span></button>' +
        '</header>' +
        '<div class="stage" id="stage"><div class="bg" id="bg"></div><div class="portrait hidden" id="portrait"></div><div class="scene-tag" id="sceneTag"></div></div>' +
        '<div class="meters" id="meters"></div>' +
        '<section class="dialog paper paper-pad" id="dialog"></section>' +
      '</div>';
    document.getElementById('homeBtn').addEventListener('click', function () { stopTyping(); save(); renderHome(); });
    document.getElementById('notebookBtn').addEventListener('click', openNotebook);
    renderMeters();
  }

  function renderMeters(changed) {
    var el = document.getElementById('meters'); if (!el) return;
    el.innerHTML = career().stats.map(function (s) {
      var v = state.stats[s.id], cls = '';
      if (changed && changed[s.id] > 0) cls = ' up'; else if (changed && changed[s.id] < 0) cls = ' down';
      return '<div class="meter' + cls + '"><div class="m-top"><b>' + esc(s.name) + '</b><span>' + v + '</span></div>' +
        '<div class="bar" role="progressbar" aria-label="' + esc(s.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + v + '"><i style="width:' + v + '%"></i></div></div>';
    }).join('');
  }

  function setBg(key) {
    var el = document.getElementById('bg'); if (!el || !ART.bg[key]) return;
    if (el.getAttribute('data-bg') === key) return;
    el.setAttribute('data-bg', key);
    el.innerHTML = ART.bg[key]();
  }
  function setPortrait(id, listening) {
    var el = document.getElementById('portrait'); if (!el) return;
    if (!id) { el.classList.add('hidden'); run.portrait = null; return; }
    var who = career().cast[id]; if (!who) return;
    if (run.portrait !== id) { el.innerHTML = ART.avatar(who.look); el.setAttribute('aria-label', who.name); run.portrait = id; }
    el.classList.remove('hidden');
    el.classList.toggle('listening', !!listening);
  }

  function playScene() {
    var c = career(), ch = chapter(), sc = scene();
    state.phase = 'scene'; save();
    document.getElementById('whereTitle').textContent = 'Chương ' + (state.chapter + 1) + '/' + c.chapters.length + ': ' + ch.title;
    document.getElementById('whereRole').textContent = T(ch.role) + ', ' + c.place;
    document.getElementById('sceneTag').textContent = sc.title;
    setBg(sc.bg); setPortrait(null);
    run.queue = visible(sc.lines); run.idx = 0; run.mode = 'intro';
    if (!run.queue.length) return showChoices();
    showLine();
  }

  function showLine() {
    var line = run.queue[run.idx];
    if (line.bg) setBg(line.bg);
    if (line.note) addNote(line.note);
    if (line.show) setPortrait(line.show);
    else if (line.w !== 'n' && line.w !== 'me') setPortrait(line.w);
    else if (line.w === 'me') setPortrait(run.portrait, true);

    var name = speakerName(line.w);
    var cls = line.w === 'n' ? 'narr' : (line.w === 'me' ? 'me' : '');
    var last = run.idx === run.queue.length - 1;
    var label = last ? (run.mode === 'intro' ? 'Đến lượt bạn' : 'Xem nhận xét') : 'Tiếp';
    var dlg = document.getElementById('dialog');
    dlg.innerHTML =
      (name ? '<div class="nametag' + (line.w === 'me' ? ' me' : '') + '">' + esc(name) + '</div>' : '') +
      '<p class="line-text ' + cls + '" id="lineText"></p>' +
      '<div class="next-row"><span class="next-hint"><span class="hint-mouse">Bấm vào khung thoại hoặc phím cách để đi tiếp</span><span class="hint-touch">Chạm vào khung thoại để đi tiếp</span></span>' +
      '<button class="btn" id="nextBtn">' + label + '</button></div>';
    dlg.scrollTop = 0;
    typeText(document.getElementById('lineText'), T(line.t));
    document.getElementById('nextBtn').addEventListener('click', function (e) { e.stopPropagation(); advance(); });
    dlg.onclick = function (e) { if (e.target.closest('button')) return; advance(); };
    document.getElementById('nextBtn').focus({ preventScroll: true });
  }

  function typeText(el, text) {
    stopTyping();
    if (reduceMotion) { el.textContent = text; return; }
    var i = 0; el.textContent = '';
    run.typing = { el: el, text: text, timer: setInterval(function () {
      i += 2; el.textContent = text.slice(0, i);
      if (i >= text.length) stopTyping();
    }, 16) };
  }
  function stopTyping(finish) {
    if (!run.typing) return;
    clearInterval(run.typing.timer);
    if (finish) run.typing.el.textContent = run.typing.text;
    run.typing = null;
  }

  function advance() {
    if (run.typing) { stopTyping(true); return; }
    if (run.idx < run.queue.length - 1) { run.idx++; showLine(); return; }
    if (run.mode === 'intro') showChoices(); else showInsight();
  }

  function showChoices() {
    var sc = scene();
    run.snapshot = clone({ stats: state.stats, flags: state.flags, log: state.log, notes: state.notes });
    var dlg = document.getElementById('dialog'); dlg.onclick = null;
    dlg.innerHTML = '<p class="prompt">' + esc(T(sc.q)) + '</p><ol class="choices">' +
      sc.choices.map(function (ch, i) {
        return '<li><button class="choice" data-i="' + i + '" data-key="' + (i + 1) + '">' + esc(T(ch.t)) + '</button></li>';
      }).join('') + '</ol>';
    dlg.scrollTop = 0;
    dlg.querySelectorAll('.choice').forEach(function (b) {
      b.addEventListener('click', function () { choose(+b.getAttribute('data-i')); });
    });
    var first = dlg.querySelector('.choice'); if (first) first.focus({ preventScroll: true });
  }

  function choose(i) {
    var sc = scene(), ch = sc.choices[i], fx = ch.fx || {};
    Object.keys(fx).forEach(function (k) { if (k in state.stats) state.stats[k] = clamp(state.stats[k] + fx[k]); });
    (ch.set || []).forEach(function (f) { state.flags[f] = true; });
    state.log.push({ chapter: state.chapter, scene: sc.title, choice: T(ch.t) });
    run.lastChoice = ch;
    renderMeters(fx);
    run.queue = visible(ch.r); run.idx = 0; run.mode = 'result';
    if (!run.queue.length) return showInsight();
    showLine();
  }

  function showInsight() {
    var ch = run.lastChoice, fx = ch.fx || {};
    var deltas = Object.keys(fx).filter(function (k) { return fx[k] !== 0; }).map(function (k) {
      var v = fx[k];
      return '<li class="' + (v > 0 ? 'pos' : 'neg') + '">' + (v > 0 ? '+' : '−') + Math.abs(v) + ' ' + esc(statName(k)) + '</li>';
    }).join('') || '<li class="none">Không thay đổi chỉ số</li>';
    var remembers = (ch.set || []).length ? '<p class="memory">Các nhân vật sẽ nhớ lựa chọn này ở những chương sau.</p>' : '';
    var lastScene = state.scene === chapter().scenes.length - 1;
    var dlg = document.getElementById('dialog'); dlg.onclick = null;
    dlg.innerHTML =
      '<div class="insight">' +
        '<ul class="deltas" aria-label="Thay đổi chỉ số">' + deltas + '</ul>' +
        '<div class="tip"><h3>Góc nhìn nghề</h3><p>' + esc(T(ch.tip || '')) + '</p></div>' + remembers +
        '<div class="actions"><button class="btn ghost" id="rewindBtn">Chọn lại tình huống này</button>' +
        '<button class="btn" id="contBtn">' + (lastScene ? 'Xem phiếu nhận xét' : 'Tình huống tiếp theo') + '</button></div>' +
      '</div>';
    dlg.scrollTop = 0;
    document.getElementById('rewindBtn').addEventListener('click', rewind);
    document.getElementById('contBtn').addEventListener('click', nextScene);
    document.getElementById('contBtn').focus({ preventScroll: true });
    save();
  }

  function rewind() {
    var s = run.snapshot; if (!s) return;
    state.stats = clone(s.stats); state.flags = clone(s.flags); state.log = clone(s.log); state.notes = clone(s.notes);
    state.rewinds++;
    renderMeters(); save();
    showChoices();
  }

  function nextScene() {
    if (state.scene < chapter().scenes.length - 1) { state.scene++; playScene(); return; }
    state.phase = 'report'; save(); renderReport();
  }

  function addNote(text) {
    var t = T(text);
    if (state.notes.indexOf(t) === -1) state.notes.push(t);
  }

  /* =======================================================================
     PHIẾU NHẬN XÉT CUỐI CHƯƠNG
     ======================================================================= */
  function renderReport() {
    var c = career(), ch = chapter(), isLast = state.chapter === c.chapters.length - 1;
    setTheme(c); stopTyping();
    var start = state.chapterStart || {};
    var rows = c.stats.map(function (s) {
      var v = state.stats[s.id], d = v - (start[s.id] != null ? start[s.id] : START_VALUE);
      var dTxt = d === 0 ? '0' : (d > 0 ? '+' + d : '−' + Math.abs(d));
      return '<tr><td class="name">' + esc(s.name) + '</td>' +
        '<td class="val"><div class="bar"><i style="width:' + v + '%"></i></div></td>' +
        '<td class="chg" style="color:' + (d > 0 ? 'var(--green)' : d < 0 ? 'var(--red)' : 'var(--ink-2)') + '">' + dTxt + '</td>' +
        '<td class="cmt">' + esc(s[level(v)]) + '</td></tr>';
    }).join('');
    var mentor = c.cast[c.mentor];
    var pass = avg(state.stats) >= PASS_AVG;
    var outcome = isLast ? '' :
      '<div class="outcome"><h2>Kết quả chặng này</h2><p>' + esc(T(pass ? ch.pass : ch.retry)) + '</p></div>';

    app.innerHTML =
      '<div class="sheet-page wrap">' +
        '<p class="kicker">' + esc(c.name) + ', chương ' + (state.chapter + 1) + ' / ' + c.chapters.length + '</p>' +
        '<h1>Phiếu nhận xét: ' + esc(ch.title) + '</h1>' +
        '<section class="paper paper-pad">' +
          '<table class="report-table"><thead><tr><th>Năng lực</th><th>Mức hiện tại</th><th>Thay đổi</th><th class="cmt">Nhận xét</th></tr></thead><tbody>' + rows + '</tbody></table>' +
          '<div class="mentor-note"><p>“' + esc(T(c.mentorWords[level(state.stats.tn)])) + '”</p><p class="sig">— ' + esc(mentor.name) + '</p></div>' +
          outcome +
          '<div class="actions">' +
            '<button class="btn ghost" id="redoCh">Chơi lại chương này</button>' +
            '<button class="btn" id="goOn">' + (isLast ? 'Xem kết thúc của bạn' : 'Sang chương ' + (state.chapter + 2)) + '</button>' +
          '</div>' +
        '</section>' +
      '</div>';
    scrollTop();
    document.getElementById('redoCh').addEventListener('click', function () { replayFrom(state.chapter); });
    document.getElementById('goOn').addEventListener('click', function () {
      if (isLast) { state.phase = 'ending'; save(); renderEnding(); return; }
      state.chapter++; state.scene = 0; state.phase = 'scene'; checkpoint(); save();
      renderGame(); playScene();
    });
    document.getElementById('goOn').focus({ preventScroll: true });
  }

  /* =======================================================================
     KẾT THÚC + TRA CỨU
     ======================================================================= */
  function pickEnding(c) {
    var a = avg(state.stats);
    for (var i = 0; i < c.endings.length; i++) if (a >= c.endings[i].min) return c.endings[i];
    return c.endings[c.endings.length - 1];
  }

  function admissionsHTML(c) {
    var a = c.admissions;
    return '<div class="adm">' +
      '<h2>Tra cứu tuyển sinh tham khảo</h2>' +
      '<p class="meta">Nhóm ngành: ' + esc(a.group) + '. Cập nhật theo ' + esc(CONFIG.admissionsUpdated || '') + '.</p>' +
      '<h3>Ngành học liên quan</h3><ul>' + a.majors.map(function (m) { return '<li>' + esc(m.name) + ' (mã ngành ' + esc(m.code) + ')</li>'; }).join('') + '</ul>' +
      '<h3>Tổ hợp xét tuyển hay gặp</h3><ul class="combos">' + a.combos.map(function (x) { return '<li><b>' + esc(x.code) + '</b>' + esc(x.subjects) + '</li>'; }).join('') + '</ul>' +
      '<h3>Một số trường đào tạo</h3><ul>' + a.schools.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a></li>'; }).join('') + '</ul>' +
      '<h3>Lưu ý</h3><ul>' + a.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
      '<h3>Chuẩn bị từ cấp 3</h3><ul>' + a.prep.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
      '<div class="general"><h3>Quy định chung cần biết</h3><ul>' + (CONFIG.generalNotes || []).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') +
        (CONFIG.officialPortal ? '<li>Đăng ký và tra cứu nguyện vọng chính thức tại <a href="' + esc(CONFIG.officialPortal.url) + '" target="_blank" rel="noopener">' + esc(CONFIG.officialPortal.name) + '</a>.</li>' : '') +
      '</ul></div>' +
    '</div>';
  }

  function renderEnding() {
    var c = career(); setTheme(c); stopTyping();
    var end = pickEnding(c);
    state.done[c.id] = end.title; save();
    var stats = c.stats.map(function (s) {
      var v = state.stats[s.id];
      return '<div class="meter"><div class="m-top"><b>' + esc(s.name) + '</b><span>' + v + '</span></div><div class="bar"><i style="width:' + v + '%"></i></div></div>';
    }).join('');
    var replays = c.chapters.map(function (ch, i) {
      return state.checkpoints[i] ? '<button class="btn chalk" data-ch="' + i + '">Chơi lại từ chương ' + (i + 1) + '</button>' : '';
    }).join('');
    var tried = state.rewinds ? 'Bạn đã thử lại ' + state.rewinds + ' lựa chọn trong lượt chơi này.' : 'Bạn đi một mạch, không chọn lại lần nào.';

    app.innerHTML =
      '<div class="sheet-page wrap">' +
        '<div class="ending-hero"><p class="kicker">' + esc(c.name) + ', kết thúc của ' + esc(state.player.name || 'bạn') + '</p>' +
          '<h1>' + esc(end.title) + '</h1><p>' + esc(T(end.text)) + '</p>' +
          '<div class="meters stats-mini">' + stats + '</div>' +
          '<p style="margin-top:14px;color:var(--chalk-dim)">' + tried + '</p></div>' +
        '<div class="grid2">' +
          '<section class="paper paper-pad card"><h2>Nghề này có thể hợp với bạn nếu</h2><ul>' + c.fit.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>' +
          '<section class="paper paper-pad card"><h2>Những điều ít ai kể</h2><ul>' + c.reality.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>' +
        '</div>' +
        '<section class="paper paper-pad" style="margin-top:22px">' + admissionsHTML(c) + '</section>' +
        '<div class="replay">' + replays +
          '<button class="btn chalk" id="otherBtn">Thử nghề khác</button>' +
          (CONFIG.feedbackUrl ? '<a class="btn chalk" href="' + esc(CONFIG.feedbackUrl) + '" target="_blank" rel="noopener">Góp ý cho nhóm</a>' : '') +
        '</div>' +
        '<p class="premium">Bản demo hiện có nhận xét tổng quan cuối chương. Phân tích năng lực chuyên sâu và gợi ý trường, ngành theo cá nhân đang được phát triển cho các phiên bản sau.</p>' +
      '</div>';
    scrollTop();
    app.querySelectorAll('[data-ch]').forEach(function (b) { b.addEventListener('click', function () { replayFrom(+b.getAttribute('data-ch')); }); });
    document.getElementById('otherBtn').addEventListener('click', function () {
      state.careerId = null; state.phase = 'home'; save(); renderHome(); scrollTop();
    });
  }

  function renderLookup(activeId) {
    setTheme(null);
    var active = career(activeId || CAREERS[0].id);
    app.innerHTML =
      '<div class="sheet-page wrap">' +
        '<header class="topbar"><button class="iconbtn" id="backBtn">' + ICON_HOME + '<span>Góc Nghề</span></button></header>' +
        '<h1>Tra cứu ngành và tuyển sinh</h1>' +
        '<div class="tabs" role="tablist">' + CAREERS.map(function (c) {
          return '<button role="tab" aria-selected="' + (c.id === active.id) + '" data-id="' + c.id + '">' + esc(c.name) + '</button>';
        }).join('') + '</div>' +
        '<section class="paper paper-pad" role="tabpanel">' + admissionsHTML(active) + '</section>' +
      '</div>';
    document.getElementById('backBtn').addEventListener('click', renderHome);
    app.querySelectorAll('[role=tab]').forEach(function (b) { b.addEventListener('click', function () { renderLookup(b.getAttribute('data-id')); }); });
  }

  /* =======================================================================
     SỔ TAY
     ======================================================================= */
  function openNotebook(tab) {
    tab = typeof tab === 'string' ? tab : 'notes';
    closeNotebook();
    var c = career();
    var body;
    if (tab === 'notes') {
      body = state.notes.length ? '<ol>' + state.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ol>'
        : '<p class="empty">Những lời dặn quan trọng sẽ được ghi lại ở đây.</p>';
    } else if (tab === 'log') {
      body = state.log.length ? '<ol>' + state.log.map(function (l) { return '<li><small>Chương ' + (l.chapter + 1) + ': ' + esc(l.scene) + '</small>' + esc(l.choice) + '</li>'; }).join('') + '</ol>'
        : '<p class="empty">Bạn chưa đưa ra lựa chọn nào.</p>';
    } else {
      body = c.stats.map(function (s) {
        var v = state.stats[s.id];
        return '<div class="statrow"><div class="meter"><div class="m-top"><b>' + esc(s.name) + '</b><span>' + v + '</span></div><div class="bar" style="background:var(--rule-strong)"><i style="width:' + v + '%;background:var(--ink)"></i></div></div><p>' + esc(s[level(v)]) + '</p></div>';
      }).join('');
    }
    var back = document.createElement('div'); back.className = 'drawer-back';
    var d = document.createElement('aside'); d.className = 'drawer paper'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Sổ tay');
    d.innerHTML =
      '<div class="drawer-head"><h2>Sổ tay</h2><button class="btn ghost" id="closeNb">Đóng</button></div>' +
      '<div class="tabs" role="tablist">' +
        '<button role="tab" data-tab="notes" aria-selected="' + (tab === 'notes') + '">Ghi nhớ</button>' +
        '<button role="tab" data-tab="log" aria-selected="' + (tab === 'log') + '">Lựa chọn của bạn</button>' +
        '<button role="tab" data-tab="stats" aria-selected="' + (tab === 'stats') + '">Năng lực</button>' +
      '</div>' + body;
    document.body.appendChild(back); document.body.appendChild(d);
    run.drawer = [back, d];
    back.addEventListener('click', closeNotebook);
    d.querySelector('#closeNb').addEventListener('click', closeNotebook);
    d.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { openNotebook(b.getAttribute('data-tab')); }); });
    var sel = d.querySelector('[aria-selected=true]'); if (sel) sel.focus();
  }
  function closeNotebook() {
    if (!run.drawer) return;
    run.drawer.forEach(function (n) { n.remove(); }); run.drawer = null;
    var nb = document.getElementById('notebookBtn'); if (nb) nb.focus({ preventScroll: true });
  }

  /* ---------------- Phím tắt ---------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && run.drawer) { closeNotebook(); return; }
    if (run.drawer) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    var choices = app.querySelectorAll('.choice');
    if (choices.length && /^[1-9]$/.test(e.key)) {
      var b = choices[+e.key - 1]; if (b) { e.preventDefault(); b.click(); }
      return;
    }
    if ((e.key === ' ' || e.key === 'Enter') && document.getElementById('lineText')) {
      if (tag === 'button' && e.target.id !== 'nextBtn') return;
      e.preventDefault(); advance();
    }
  });

  /* ---------------- Khởi động ---------------- */
  renderHome();
})();
