/* Học Vui Lớp 1 — ứng dụng học cho iPhone (chạy offline, không cần cài đặt) */
(function () {
  'use strict';

  const SUBJECTS = Array.isArray(window.LOP1_SUBJECTS) ? window.LOP1_SUBJECTS : [];
  const STORE_KEY = 'hoc_vui_lop1_v1';
  const PASS = 0.8;
  const PAGE_SIZE = 5;
  const LOCK_MS = 1200;
  const PRAISE = ['Giỏi quá!', 'Đúng rồi!', 'Tuyệt vời!', 'Con làm tốt lắm!', 'Chính xác!'];
  const TRY_AGAIN = 'Chưa đúng rồi, con thử lại nhé!';
  const appEl = document.getElementById('app');

  /* ---------- Tiện ích ---------- */
  const pad2 = n => String(n).padStart(2, '0');
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function viDate(key) { const p = String(key || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] : key; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function plain(s) {
    let t = String(s || '').replace(/<[^>]*>/g, ' ');
    try { t = t.replace(/\p{Extended_Pictographic}/gu, ' '); } catch (e) { /* máy cũ */ }
    return t.replace(/\s+/g, ' ').trim();
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const starsText = n => '★'.repeat(n) + '☆'.repeat(Math.max(0, 3 - n));

  /* ---------- Lưu tiến độ ---------- */
  function normalize(p) {
    p = p && typeof p === 'object' ? p : {};
    return {
      version: 1,
      results: p.results || {},
      mistakes: p.mistakes || {},
      starsTotal: Number(p.starsTotal) || 0,
      resetAt: Number(p.resetAt) || 0,
      days: p.days || {},
      log: Array.isArray(p.log) ? p.log.slice(-200) : [],
      settings: Object.assign({ name: '', autoRead: true, rate: 0.9, pin: '' }, p.settings || {})
    };
  }
  function load() {
    try { const raw = localStorage.getItem(STORE_KEY); if (raw) return normalize(JSON.parse(raw)); } catch (e) { }
    return normalize({});
  }
  let data = load();
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { } }
  function today() {
    const k = dayKey();
    if (!data.days[k]) data.days[k] = { sec: 0, q: 0, ok: 0 };
    return data.days[k];
  }
  function addLog(text) {
    const d = new Date();
    data.log.push(pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ' ' + viDate(dayKey(d)) + ' — ' + text);
    if (data.log.length > 200) data.log = data.log.slice(-200);
  }
  function streak() {
    let n = 0;
    const d = new Date();
    if (!(data.days[dayKey(d)] && data.days[dayKey(d)].q > 0)) d.setDate(d.getDate() - 1);
    while (data.days[dayKey(d)] && data.days[dayKey(d)].q > 0) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------- Tra cứu bài ---------- */
  const realSubjects = () => SUBJECTS.filter(s => !s.demo);
  const demoSubjects = () => SUBJECTS.filter(s => s.demo);
  const findSubject = id => SUBJECTS.find(s => s.id === id);
  function findLesson(lid) {
    for (const s of SUBJECTS) for (const l of (s.lessons || [])) if (l.id === lid) return { s, l };
    return null;
  }
  function findQuestion(qid) {
    for (const s of SUBJECTS) for (const l of (s.lessons || [])) for (const q of (l.questions || [])) if (q.id === qid) return { s, l, q };
    return null;
  }
  const redMistakes = () => Object.keys(data.mistakes).filter(id => data.mistakes[id].status !== 'green' && findQuestion(id));

  /* ---------- Giọng đọc ---------- */
  let voices = [];
  function loadVoices() { try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; } }
  if ('speechSynthesis' in window) { loadVoices(); window.speechSynthesis.onvoiceschanged = loadVoices; }
  function pickVoice(lang) {
    const low = lang.toLowerCase();
    return voices.find(v => v.lang && v.lang.toLowerCase().replace('_', '-') === low)
      || voices.find(v => v.lang && v.lang.toLowerCase().startsWith(low.slice(0, 2)));
  }
  function speak(text, lang) {
    if (!('speechSynthesis' in window) || !text) return;
    lang = lang || 'vi-VN';
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      const v = pickVoice(lang);
      if (v) u.voice = v;
      u.rate = lang.startsWith('en') ? Math.min(data.settings.rate, 0.85) : data.settings.rate;
      window.speechSynthesis.speak(u);
    } catch (e) { }
  }

  /* ---------- Trạng thái màn hình ---------- */
  const ui = { view: 'home', sid: null, lid: null, quiz: null, parentOk: false, pin: { buf: '', step: '', first: '', msg: '' }, mTab: 'red', mPage: 0, toast: '' };
  function go(view, extra) {
    if (view !== 'parent') { ui.parentOk = false; ui.pin = { buf: '', step: '', first: '', msg: '' }; }
    Object.assign(ui, { view }, extra || {});
    if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) { } }
    render();
    window.scrollTo(0, 0);
  }

  /* ---------- Chuẩn bị câu hỏi ---------- */
  function prepQuestion(q) {
    const c = Object.assign({}, q);
    if (c.type === 'truefalse') {
      c.opts = [{ v: 'Đúng', label: '😀 Đúng', right: c.answer === true }, { v: 'Sai', label: '🙁 Sai', right: c.answer === false }];
      c.answerText = c.answer ? 'Đúng' : 'Sai';
    } else if (c.type === 'number') {
      c.answerText = String(c.answer);
    } else {
      const list = (c.options || []).map(v => ({ v: String(v), label: String(v), right: String(v) === String(c.answer) }));
      c.opts = c.keepOrder ? list : shuffle(list);
      c.answerText = c.answerName || String(c.answer);
    }
    return c;
  }
  function newQState() { return { tries: 0, done: false, correct: false, firstTry: false, wrong: [], input: '', msg: '', msgType: '', lockUntil: Date.now() + LOCK_MS }; }
  function speakQuestion(item) {
    const q = item.q;
    if (q.listen) speak(q.listen, q.lang || 'en-US');
    else speak(q.speak || plain(q.prompt), q.lang && !q.listen ? q.lang : 'vi-VN');
  }
  function showQuestion() {
    render();
    window.scrollTo(0, 0);
    const it = ui.quiz.items[ui.quiz.idx];
    if (data.settings.autoRead || it.q.listen) speakQuestion(it);
  }

  /* ---------- Bắt đầu bài / ôn lại ---------- */
  function openLesson(lid) {
    const f = findLesson(lid);
    if (!f || !f.l.ready) return;
    if (Array.isArray(f.l.intro) && f.l.intro.length) go('intro', { sid: f.s.id, lid });
    else startLesson(lid);
  }
  function startLesson(lid) {
    const f = findLesson(lid);
    if (!f) return;
    const pool = shuffle((f.l.questions || []).slice());
    const n = Math.min(f.l.perRound || 6, pool.length);
    const items = pool.slice(0, n).map(q => ({ qid: q.id, sid: f.s.id, lid, q: prepQuestion(q), st: newQState() }));
    if (!items.length) return;
    ui.quiz = { mode: 'lesson', sid: f.s.id, lid, items, idx: 0, ok: 0, remembered: 0 };
    ui.view = 'quiz'; ui.parentOk = false;
    showQuestion();
  }
  function startReview() {
    const ids = shuffle(redMistakes()).slice(0, 8);
    if (!ids.length) return;
    const tk = dayKey();
    const items = ids.map(id => {
      const f = findQuestion(id);
      const m = data.mistakes[id];
      const useTwin = f.q.twin && m.wrongDay !== tk;
      const base = useTwin ? Object.assign({ type: f.q.type }, f.q.twin, { id }) : f.q;
      return { qid: id, sid: f.s.id, lid: f.l.id, q: prepQuestion(base), st: newQState() };
    });
    ui.quiz = { mode: 'review', items, idx: 0, ok: 0, remembered: 0 };
    ui.view = 'quiz'; ui.parentOk = false;
    showQuestion();
  }

  /* ---------- Chấm câu ---------- */
  function currentItem() { return ui.quiz && ui.quiz.items[ui.quiz.idx]; }
  function judge(right, optIdx) {
    const it = currentItem(); const st = it.st; const q = it.q;
    if (right) {
      st.done = true; st.correct = true; st.firstTry = st.tries === 0;
      st.msg = pick(PRAISE); st.msgType = 'ok';
      speak(st.msg, 'vi-VN');
    } else {
      st.tries++;
      if (optIdx != null) st.wrong.push(optIdx);
      const onlyOneLeft = q.opts && st.wrong.length >= q.opts.length - 1;
      if (st.tries >= 2 || onlyOneLeft) {
        st.done = true; st.correct = false; st.firstTry = false;
        st.msg = 'Đáp án đúng là: ' + q.answerText; st.msgType = 'bad';
        speak(q.explain ? plain(q.explain) : 'Đáp án đúng là ' + q.answerText, 'vi-VN');
      } else {
        st.msg = TRY_AGAIN; st.msgType = 'warn'; st.input = '';
        speak(TRY_AGAIN, 'vi-VN');
      }
    }
    if (st.done) record(it);
    render();
  }
  function record(it) {
    const st = it.st; const z = ui.quiz; const tk = dayKey();
    const d = today(); d.q++; if (st.firstTry) d.ok++;
    const m = data.mistakes[it.qid];
    if (z.mode === 'lesson') {
      if (st.firstTry) z.ok++;
      else data.mistakes[it.qid] = { sid: it.sid, lid: it.lid, count: ((m && m.count) || 0) + 1, wrongDay: tk, status: 'red' };
    } else if (m) {
      if (st.firstTry) {
        z.ok++;
        if (m.wrongDay !== tk) { m.status = 'green'; m.fixedDay = tk; z.remembered++; }
        else st.msg += ' Mai mình ôn lại lần nữa cho nhớ nhé.';
      } else { m.count = (m.count || 0) + 1; m.wrongDay = tk; m.status = 'red'; }
    }
    save();
  }
  function nextQuestion() {
    const z = ui.quiz;
    if (z.idx < z.items.length - 1) { z.idx++; showQuestion(); return; }
    finishQuiz();
  }
  function finishQuiz() {
    const z = ui.quiz; const n = z.items.length; const pct = n ? z.ok / n : 0;
    if (z.mode === 'lesson') {
      const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1;
      const r = data.results[z.lid] || { best: 0, stars: 0, attempts: 0 };
      r.attempts++; r.last = Math.round(pct * 100); r.best = Math.max(r.best, r.last); r.stars = Math.max(r.stars, stars);
      r.passed = r.passed || pct >= PASS; r.lastDay = dayKey();
      data.results[z.lid] = r;
      data.starsTotal += stars;
      z.stars = stars;
      const f = findLesson(z.lid);
      addLog((f ? f.s.name + ' — ' + f.l.title : z.lid) + ': ' + z.ok + '/' + n + ' câu đúng ngay (' + stars + ' sao)');
      speak('Con được ' + stars + ' sao. ' + (stars === 3 ? 'Giỏi quá!' : 'Cố lên nhé!'), 'vi-VN');
    } else {
      z.stars = z.remembered > 0 ? 2 : 1;
      data.starsTotal += z.stars;
      addLog('Ôn lại câu sai: ' + z.ok + '/' + n + ' câu đúng, ' + z.remembered + ' câu đã nhớ');
      speak('Con đã ôn xong. Giỏi lắm!', 'vi-VN');
    }
    save();
    ui.view = 'result';
    render();
    window.scrollTo(0, 0);
    syncNow();
  }

  /* ---------- Đồng bộ GitHub (xem sync.js) ---------- */
  const SYNC = window.LOP1_SYNC;
  const syncState = { busy: false, again: false, msg: '' };
  async function syncNow(manual) {
    if (!SYNC) return;
    if (syncState.busy) { syncState.again = true; return; }
    syncState.busy = true;
    if (manual) { syncState.msg = 'Đang đồng bộ…'; render(); }
    let changed = false;
    try {
      const how = await SYNC.sync(() => data, m => {
        const next = normalize(Object.assign({}, m, { settings: data.settings }));
        if (JSON.stringify(SYNC.clean(data)) !== JSON.stringify(m)) { data = next; changed = true; save(); }
      });
      const d = new Date();
      syncState.msg = (how === 'sent' ? 'Đã đồng bộ' : 'Đã tải kết quả về') + ' lúc ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + '.';
    } catch (e) {
      syncState.msg = e && e.status ? e.message : 'Chưa có mạng, sẽ đồng bộ sau.';
    }
    syncState.busy = false;
    /* Không vẽ lại khi con đang làm bài */
    if (manual || (changed && (ui.view === 'home' || ui.view === 'subject'))) render();
    if (syncState.again) { syncState.again = false; syncNow(); }
  }

  /* ---------- Giao diện: trang chính ---------- */
  function subjectCard(s) {
    const ready = (s.lessons || []).filter(l => l.ready);
    const passed = ready.filter(l => data.results[l.id] && data.results[l.id].passed).length;
    const sub = ready.length ? passed + '/' + ready.length + ' bài đã qua' : 'Chưa có bài';
    return '<button class="subject-card" style="--c:' + esc(s.color || '#4361ee') + '" data-act="subject" data-id="' + esc(s.id) + '">' +
      '<span class="subject-icon">' + s.icon + '</span><span class="subject-name">' + esc(s.name) + '</span>' +
      '<span class="subject-sub">' + sub + '</span></button>';
  }
  function viewHome() {
    const name = data.settings.name ? esc(data.settings.name) : 'bé';
    const reds = redMistakes().length;
    const empty = realSubjects().every(s => !(s.lessons || []).some(l => l.ready));
    const d = data.days[dayKey()];
    return '<header class="top"><div class="hello">👋 Chào ' + name + '!</div>' +
      '<div class="chips"><span class="chip">⭐ ' + data.starsTotal + '</span><span class="chip">🔥 ' + streak() + ' ngày</span>' +
      (d && d.q ? '<span class="chip">✅ Hôm nay ' + d.q + ' câu</span>' : '') + '</div></header>' +
      '<main class="pad">' +
      (reds ? '<button class="big-btn review" data-act="review">🔁 Ôn lại câu sai <b>(' + reds + ')</b></button>' : '') +
      '<div class="subject-grid">' + realSubjects().map(subjectCard).join('') + '</div>' +
      (empty ? '<p class="note">Chưa có bài theo sách. Bố mẹ gửi ảnh sách cho trợ lý để soạn bài nhé.</p>' : '') +
      (demoSubjects().length ? '<div class="demo-box"><div class="note">Dành cho bố mẹ thử app:</div><div class="subject-grid">' + demoSubjects().map(subjectCard).join('') + '</div></div>' : '') +
      '<button class="link-btn" data-act="parent">👨‍👩‍👧 Góc bố mẹ</button>' +
      '</main>';
  }

  /* ---------- Giao diện: danh sách bài ---------- */
  function viewSubject() {
    const s = findSubject(ui.sid);
    if (!s) return viewHome();
    const lessons = s.lessons || [];
    const cards = lessons.map(l => {
      const r = data.results[l.id];
      if (!l.ready) return '<div class="lesson-card locked"><div><div class="lesson-title">🔜 ' + esc(l.title) + '</div><div class="lesson-sub">Sắp học</div></div></div>';
      return '<button class="lesson-card" data-act="lesson" data-id="' + esc(l.id) + '"><div><div class="lesson-title">' + esc(l.title) + '</div>' +
        (l.sub ? '<div class="lesson-sub">' + esc(l.sub) + '</div>' : '') + '</div>' +
        '<div class="lesson-stars">' + (r ? starsText(r.stars) : '▶️') + '</div></button>';
    }).join('');
    return '<header class="top bar" style="--c:' + esc(s.color) + '"><button class="back" data-act="home">← Về</button><div class="bar-title">' + s.icon + ' ' + esc(s.name) + '</div></header>' +
      '<main class="pad">' + (cards || '<p class="note">Chưa có bài. Bố mẹ gửi ảnh sách cho trợ lý để soạn bài nhé.</p>') + '</main>';
  }

  /* ---------- Giao diện: nhớ lại kiến thức ---------- */
  function viewIntro() {
    const f = findLesson(ui.lid);
    if (!f) return viewHome();
    const items = f.l.intro.map((it, i) =>
      '<div class="intro-card">' + (it.picture ? '<div class="q-pic">' + it.picture + '</div>' : '') +
      '<div class="intro-text">' + it.text + '</div>' +
      '<button class="speak-btn" data-act="say-intro" data-i="' + i + '">🔊 Nghe</button></div>').join('');
    return '<header class="top bar" style="--c:' + esc(f.s.color) + '"><button class="back" data-act="subject" data-id="' + esc(f.s.id) + '">← Về</button><div class="bar-title">' + esc(f.l.title) + '</div></header>' +
      '<main class="pad"><div class="section-title">Cùng nhớ lại nhé</div>' + items +
      '<button class="big-btn go" data-act="start" data-id="' + esc(f.l.id) + '">Bắt đầu làm bài →</button></main>';
  }

  /* ---------- Giao diện: làm bài ---------- */
  function keypad(display, act) {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];
    return '<div class="num-display">' + (display ? esc(display) : '<span class="ph">?</span>') + '</div>' +
      '<div class="keypad">' + keys.map(k => {
        const label = k === 'del' ? '⌫' : k === 'ok' ? '✓' : k;
        return '<button class="key ' + (k === 'ok' ? 'key-ok' : k === 'del' ? 'key-del' : '') + '" data-act="' + act + '" data-k="' + k + '">' + label + '</button>';
      }).join('') + '</div>';
  }
  function viewQuiz() {
    const z = ui.quiz; const it = currentItem();
    if (!it) return viewHome();
    const q = it.q; const st = it.st;
    const f = z.mode === 'lesson' ? findLesson(z.lid) : null;
    const color = f ? f.s.color : '#f4a261';
    const title = f ? esc(f.l.title) : '🔁 Ôn lại câu sai';
    const dots = z.items.map((x, i) => '<span class="dot ' + (i < z.idx ? (x.st.firstTry ? 'g' : 'r') : i === z.idx ? 'cur' : '') + '"></span>').join('');
    let answers = '';
    if (q.type === 'number') {
      answers = st.done ? '<div class="num-display ' + (st.correct ? 'right' : 'wrong') + '">' + esc(st.correct ? st.input : q.answerText) + '</div>' : keypad(st.input, 'key');
    } else {
      answers = '<div class="opts ' + (q.opts.length === 2 ? 'two' : '') + '">' + q.opts.map((o, i) => {
        let cls = 'opt';
        if (st.wrong.includes(i)) cls += ' wrong';
        if (st.done && o.right) cls += ' right';
        if (q.rawOptions) cls += ' pic';
        else if (/^\p{Extended_Pictographic}/u.test(o.label) && o.label.length <= 4) cls += ' emoji';
        return '<button class="' + cls + '" data-act="choose" data-i="' + i + '"' + (st.done || st.wrong.includes(i) ? ' disabled' : '') + '>' + (q.rawOptions ? o.label : esc(o.label)) + '</button>';
      }).join('') + '</div>';
    }
    const feedback = st.msg ? '<div class="feedback ' + st.msgType + '">' + (st.msgType === 'ok' ? '🌟 ' : st.msgType === 'warn' ? '🤔 ' : '💡 ') + esc(st.msg) +
      (st.done && q.explain && st.msgType !== 'ok' ? '<div class="explain">' + esc(q.explain) + '</div>' : '') + '</div>' : '';
    const last = z.idx === z.items.length - 1;
    return '<header class="top bar" style="--c:' + esc(color) + '"><button class="back" data-act="quit">✕</button><div class="bar-title">' + title + '</div></header>' +
      '<main class="pad quiz"><div class="dots">' + dots + '</div>' +
      '<div class="q-card">' +
      (q.picture ? '<div class="q-pic">' + q.picture + '</div>' : '') +
      (q.listen ? '<button class="listen-btn" data-act="say">🔊<span>Bấm để nghe lại</span></button>' : '') +
      '<div class="q-prompt">' + q.prompt + '</div>' +
      (!q.listen ? '<button class="speak-btn" data-act="say">🔊 Nghe đọc đề</button>' : '') +
      '</div>' + answers + feedback +
      (st.done ? '<button class="big-btn go" data-act="next">' + (last ? 'Xem kết quả 🎉' : 'Câu tiếp →') + '</button>' : '') +
      '</main>';
  }

  /* ---------- Giao diện: kết quả ---------- */
  function viewResult() {
    const z = ui.quiz; const n = z.items.length;
    const f = z.mode === 'lesson' ? findLesson(z.lid) : null;
    const msg = z.mode === 'lesson'
      ? (z.ok / n >= PASS ? 'Con đã qua bài này rồi!' : 'Làm lại thêm lần nữa cho giỏi hơn nhé!')
      : (z.remembered ? 'Con đã nhớ thêm ' + z.remembered + ' câu!' : 'Con đã ôn xong, mai ôn tiếp nhé!');
    return '<main class="pad result"><div class="big-stars">' + starsText(z.stars) + '</div>' +
      '<div class="result-title">' + msg + '</div>' +
      '<div class="result-sub">Đúng ngay lần đầu: ' + z.ok + '/' + n + ' câu</div>' +
      (f ? '<button class="big-btn go" data-act="start" data-id="' + esc(f.l.id) + '">🔄 Làm lại bài này</button>' +
        '<button class="big-btn soft" data-act="subject" data-id="' + esc(f.s.id) + '">📚 Chọn bài khác</button>' : '') +
      '<button class="big-btn soft" data-act="home">🏠 Về trang chính</button></main>';
  }

  /* ---------- Góc bố mẹ ---------- */
  function viewPin() {
    const p = ui.pin;
    if (!p.step) p.step = data.settings.pin ? 'enter' : 'new';
    const title = p.step === 'enter' ? 'Nhập mã PIN của bố mẹ' : p.step === 'new' ? 'Tạo mã PIN 4 số cho Góc bố mẹ' : 'Nhập lại mã PIN để xác nhận';
    return '<header class="top bar" style="--c:#6c757d"><button class="back" data-act="home">← Về</button><div class="bar-title">👨‍👩‍👧 Góc bố mẹ</div></header>' +
      '<main class="pad"><div class="section-title center">' + title + '</div>' +
      (p.msg ? '<div class="feedback warn">' + esc(p.msg) + '</div>' : '') +
      keypad('•'.repeat(p.buf.length), 'pin') + '</main>';
  }
  function pinKey(k) {
    const p = ui.pin;
    if (k === 'del') { p.buf = p.buf.slice(0, -1); render(); return; }
    if (k !== 'ok') { if (p.buf.length < 4) p.buf += k; if (p.buf.length < 4) { render(); return; } }
    if (p.buf.length !== 4) { render(); return; }
    if (p.step === 'enter') {
      if (p.buf === data.settings.pin) { ui.parentOk = true; p.msg = ''; } else p.msg = 'Mã PIN chưa đúng.';
    } else if (p.step === 'new') { p.first = p.buf; p.step = 'confirm'; p.msg = ''; }
    else if (p.step === 'confirm') {
      if (p.buf === p.first) { data.settings.pin = p.buf; save(); ui.parentOk = true; p.msg = ''; ui.toast = 'Đã lưu mã PIN.'; }
      else { p.step = 'new'; p.msg = 'Hai lần nhập chưa khớp, bố mẹ tạo lại nhé.'; }
    }
    p.buf = '';
    render();
  }
  function lastDays(n) {
    const out = []; const d = new Date();
    for (let i = 0; i < n; i++) { const k = dayKey(d); out.push({ k, r: data.days[k] || { sec: 0, q: 0, ok: 0 } }); d.setDate(d.getDate() - 1); }
    return out;
  }
  const mins = sec => Math.round((sec || 0) / 60);
  const pctText = (ok, q) => q ? Math.round(ok * 100 / q) + '%' : '—';
  function buildReport() {
    const L = [];
    const t = data.days[dayKey()] || { sec: 0, q: 0, ok: 0 };
    const w = lastDays(7);
    const wq = w.reduce((a, x) => a + x.r.q, 0), wok = w.reduce((a, x) => a + x.r.ok, 0), wsec = w.reduce((a, x) => a + x.r.sec, 0);
    L.push('📊 BÁO CÁO HỌC VUI LỚP 1 (' + dayKey() + ')');
    L.push('- Hôm nay: ' + mins(t.sec) + ' phút, ' + t.q + ' câu, đúng ngay lần đầu ' + pctText(t.ok, t.q));
    L.push('- 7 ngày qua: ' + mins(wsec) + ' phút, ' + wq + ' câu, đúng ngay lần đầu ' + pctText(wok, wq) + ', học ' + w.filter(x => x.r.q > 0).length + '/7 ngày');
    L.push('- Sao: ' + data.starsTotal + ' | Chuỗi ngày học: ' + streak());
    L.push('', '📋 KẾT QUẢ TỪNG BÀI:');
    let any = false;
    SUBJECTS.forEach(s => (s.lessons || []).forEach(l => {
      const r = data.results[l.id]; if (!r) return; any = true;
      L.push('  • ' + s.name + ' — ' + l.title + ': cao nhất ' + r.best + '%, lần gần nhất ' + r.last + '%, ' + r.attempts + ' lượt, ' + r.stars + ' sao' + (r.passed ? ' (ĐÃ QUA)' : ''));
    }));
    if (!any) L.push('  (chưa làm bài nào)');
    const reds = redMistakes();
    L.push('', '🔴 CÂU ĐANG ÔN LẠI (' + reds.length + '):');
    reds.forEach(id => { const f = findQuestion(id); L.push('  • [' + f.s.name + ' — ' + f.l.title + '] "' + plain(f.q.prompt) + (f.q.listen ? ' (nghe: ' + f.q.listen + ')' : '') + '" | sai ' + data.mistakes[id].count + ' lần'); });
    if (!reds.length) L.push('  (không có)');
    L.push('', '🟢 Câu đã nhớ lại: ' + Object.keys(data.mistakes).filter(id => data.mistakes[id].status === 'green').length);
    L.push('', '🕒 HOẠT ĐỘNG GẦN ĐÂY:');
    data.log.slice(-10).forEach(x => L.push('  - ' + x));
    return L.join('\n');
  }
  function viewParent() {
    if (!ui.parentOk) return viewPin();
    const t = data.days[dayKey()] || { sec: 0, q: 0, ok: 0 };
    const days = lastDays(7).map(x => '<tr><td>' + viDate(x.k) + '</td><td>' + mins(x.r.sec) + 'p</td><td>' + x.r.q + '</td><td>' + pctText(x.r.ok, x.r.q) + '</td></tr>').join('');
    const results = SUBJECTS.map(s => {
      const rows = (s.lessons || []).filter(l => l.ready).map(l => {
        const r = data.results[l.id];
        return '<tr><td>' + esc(l.title) + '</td><td>' + (r ? r.best + '%' : '—') + '</td><td>' + (r ? r.attempts : 0) + '</td><td>' + (r ? starsText(r.stars) : '') + '</td></tr>';
      }).join('');
      return rows ? '<div class="sub-head">' + s.icon + ' ' + esc(s.name) + '</div><table><tr><th>Bài</th><th>Cao nhất</th><th>Lượt</th><th>Sao</th></tr>' + rows + '</table>' : '';
    }).join('') || '<p class="note">Chưa có bài.</p>';
    const ids = Object.keys(data.mistakes).filter(id => findQuestion(id) && (ui.mTab === 'red' ? data.mistakes[id].status !== 'green' : data.mistakes[id].status === 'green'));
    const pages = Math.max(1, Math.ceil(ids.length / PAGE_SIZE));
    ui.mPage = Math.min(ui.mPage, pages - 1);
    const mRows = ids.slice(ui.mPage * PAGE_SIZE, ui.mPage * PAGE_SIZE + PAGE_SIZE).map(id => {
      const f = findQuestion(id); const m = data.mistakes[id];
      return '<li><b>' + esc(f.s.name) + ' — ' + esc(f.l.title) + '</b><br>' + esc(plain(f.q.prompt)) + (f.q.listen ? ' (nghe: ' + esc(f.q.listen) + ')' : '') + (f.q.picture ? ' ' + f.q.picture : '') +
        '<br><span class="muted">Đáp án: ' + esc(f.q.type === 'truefalse' ? (f.q.answer ? 'Đúng' : 'Sai') : (f.q.answerName || f.q.answer)) + ' • sai ' + m.count + ' lần • lần cuối ' + viDate(m.wrongDay) + '</span></li>';
    }).join('');
    const rate = data.settings.rate;
    return '<header class="top bar" style="--c:#6c757d"><button class="back" data-act="home">← Về</button><div class="bar-title">👨‍👩‍👧 Góc bố mẹ</div><button class="back" data-act="lock">🔒</button></header>' +
      '<main class="pad parent">' + (ui.toast ? '<div class="feedback ok">' + esc(ui.toast) + '</div>' : '') +
      '<details open><summary>📅 Hôm nay & 7 ngày qua</summary><p>Hôm nay: <b>' + mins(t.sec) + ' phút</b>, ' + t.q + ' câu, đúng ngay lần đầu <b>' + pctText(t.ok, t.q) + '</b>. Chuỗi ' + streak() + ' ngày.</p>' +
      '<table><tr><th>Ngày</th><th>Thời gian</th><th>Câu</th><th>Đúng</th></tr>' + days + '</table></details>' +
      '<details><summary>📚 Kết quả từng bài</summary>' + results + '</details>' +
      '<details><summary>🔁 Câu con hay sai</summary><div class="tabs"><button class="tab ' + (ui.mTab === 'red' ? 'on' : '') + '" data-act="mtab" data-id="red">🔴 Đang ôn</button><button class="tab ' + (ui.mTab === 'green' ? 'on' : '') + '" data-act="mtab" data-id="green">🟢 Đã nhớ</button></div>' +
      (mRows ? '<ul class="mlist">' + mRows + '</ul>' : '<p class="note">Không có câu nào.</p>') +
      (pages > 1 ? '<div class="pager"><button data-act="mpage" data-id="-1"' + (ui.mPage === 0 ? ' disabled' : '') + '>‹</button><span>Trang ' + (ui.mPage + 1) + '/' + pages + '</span><button data-act="mpage" data-id="1"' + (ui.mPage >= pages - 1 ? ' disabled' : '') + '>›</button></div>' : '') + '</details>' +
      '<details><summary>📋 Báo cáo gửi trợ lý</summary><p class="note">Bấm sao chép rồi dán vào khung chat với trợ lý.</p><textarea id="reportBox" readonly>' + esc(buildReport()) + '</textarea><button class="big-btn soft" data-act="copy">📋 Sao chép báo cáo</button></details>' +
      '<details><summary>⚙️ Cài đặt</summary>' +
      '<label class="field">Tên gọi của con (chỉ lưu trên điện thoại này)<input id="setName" type="text" maxlength="20" autocomplete="off" value="' + esc(data.settings.name) + '" placeholder="VD: Bé Na"></label>' +
      '<label class="field row"><input id="setAuto" type="checkbox"' + (data.settings.autoRead ? ' checked' : '') + '> Tự đọc đề khi sang câu mới</label>' +
      '<label class="field">Tốc độ đọc<select id="setRate"><option value="0.75"' + (rate == 0.75 ? ' selected' : '') + '>Chậm</option><option value="0.9"' + (rate == 0.9 ? ' selected' : '') + '>Vừa</option><option value="1"' + (rate == 1 ? ' selected' : '') + '>Bình thường</option></select></label>' +
      '<button class="big-btn soft" data-act="test-voice">🔊 Thử giọng đọc</button>' +
      '<button class="big-btn soft" data-act="change-pin">🔑 Đổi mã PIN</button></details>' +
      (SYNC ? '<details' + (ui.syncOpen ? ' open' : '') + '><summary>☁️ Đồng bộ GitHub</summary>' +
        '<p class="note">' + (SYNC.token() ? 'Máy này <b>đang gửi</b> kết quả học lên mạng.' : 'Máy này <b>chỉ xem</b> được kết quả trên mạng. Nhập mã để gửi kết quả của máy này lên.') + ' Kết quả trên mạng là công khai, không có tên con.</p>' +
        (syncState.msg ? '<p class="note"><b>' + esc(syncState.msg) + '</b></p>' : '') +
        '<button class="big-btn soft" data-act="sync">🔄 Đồng bộ ngay</button>' +
        (SYNC.token() ? '<button class="big-btn soft" data-act="token-clear">Gỡ mã khỏi máy này</button>'
          : '<label class="field">Mã đồng bộ (bố mẹ tự dán)<input id="setToken" type="password" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="big-btn soft" data-act="token-save">💾 Lưu mã</button>') +
        '</details>' : '') +
      '<details><summary>💾 Sao lưu</summary><p class="note">Nên sao lưu mỗi tuần. File sao lưu không có ảnh, chỉ có kết quả học.</p>' +
      '<button class="big-btn soft" data-act="export">⬇️ Lưu file sao lưu</button><button class="big-btn soft" data-act="import">⬆️ Khôi phục từ file</button>' +
      '<button class="big-btn danger" data-act="reset">🗑️ Xóa toàn bộ kết quả học</button></details>' +
      '</main>';
  }

  /* ---------- Vẽ màn hình ---------- */
  function render() {
    let html;
    switch (ui.view) {
      case 'subject': html = viewSubject(); break;
      case 'intro': html = viewIntro(); break;
      case 'quiz': html = viewQuiz(); break;
      case 'result': html = viewResult(); break;
      case 'parent': html = viewParent(); break;
      default: html = viewHome();
    }
    appEl.innerHTML = html;
    if (ui.view === 'quiz') {
      const st = currentItem() && currentItem().st;
      if (st && !st.done && Date.now() < st.lockUntil) {
        appEl.classList.add('locking');
        const wait = st.lockUntil - Date.now();
        clearTimeout(render.t);
        render.t = setTimeout(() => appEl.classList.remove('locking'), wait);
      } else appEl.classList.remove('locking');
    } else appEl.classList.remove('locking');
  }

  /* ---------- Sao lưu ---------- */
  function exportBackup() {
    const json = JSON.stringify({ app: 'hoc-vui-lop-1', savedAt: new Date().toISOString(), data: Object.assign({}, data, { settings: Object.assign({}, data.settings, { pin: '' }) }) }, null, 1);
    const name = 'hoc-vui-lop1-' + dayKey() + '.json';
    try {
      const file = new File([json], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: name }).catch(() => { }); return; }
    } catch (e) { }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  document.getElementById('importFile').addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(reader.result);
        if (!obj || obj.app !== 'hoc-vui-lop-1' || !obj.data) throw new Error('bad');
        if (!confirm('Khôi phục sẽ thay toàn bộ kết quả hiện tại bằng file sao lưu. Tiếp tục?')) return;
        const pin = data.settings.pin;
        data = normalize(obj.data); data.settings.pin = pin; data.resetAt = Date.now(); save();
        ui.toast = 'Đã khôi phục từ file sao lưu.';
        syncNow();
      } catch (err) { ui.toast = 'File không đúng định dạng sao lưu của app này.'; }
      render();
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  /* ---------- Bấm nút ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const act = el.dataset.act; const id = el.dataset.id;
    if (act !== 'copy' && act !== 'export') ui.toast = '';
    switch (act) {
      case 'home': go('home'); break;
      case 'subject': go('subject', { sid: id }); break;
      case 'lesson': openLesson(id); break;
      case 'start': startLesson(id); break;
      case 'review': startReview(); break;
      case 'parent': go('parent'); break;
      case 'lock': go('home'); break;
      case 'say-intro': { const f = findLesson(ui.lid); const it = f && f.l.intro[Number(el.dataset.i)]; if (it) speak(it.speak || plain(it.text), 'vi-VN'); break; }
      case 'say': speakQuestion(currentItem()); break;
      case 'choose': {
        const it = currentItem(); if (!it || it.st.done) return;
        if (Date.now() < it.st.lockUntil) return;
        const i = Number(el.dataset.i);
        judge(it.q.opts[i].right, i);
        break;
      }
      case 'key': {
        const it = currentItem(); if (!it || it.st.done) return;
        const k = el.dataset.k; const st = it.st;
        if (k === 'del') { st.input = st.input.slice(0, -1); render(); }
        else if (k === 'ok') { if (st.input && Date.now() >= st.lockUntil) judge(Number(st.input) === Number(it.q.answer), null); }
        else if (st.input.length < 3) { st.input += k; if (st.msgType === 'warn') st.msg = ''; render(); }
        break;
      }
      case 'next': nextQuestion(); break;
      case 'quit': if (confirm('Con muốn dừng bài này à?')) { const z = ui.quiz; go(z && z.mode === 'lesson' ? 'subject' : 'home', z && z.sid ? { sid: z.sid } : {}); } break;
      case 'pin': pinKey(el.dataset.k); break;
      case 'mtab': ui.mTab = id; ui.mPage = 0; render(); break;
      case 'mpage': ui.mPage += Number(id); render(); break;
      case 'copy': {
        const box = document.getElementById('reportBox'); const text = box ? box.value : buildReport();
        const done = () => { ui.toast = 'Đã sao chép báo cáo — dán vào khung chat với trợ lý nhé.'; render(); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => { box.select(); document.execCommand('copy'); done(); });
        else { box.select(); document.execCommand('copy'); done(); }
        break;
      }
      case 'test-voice': speak('Chào con! Hôm nay mình cùng học nhé.', 'vi-VN'); setTimeout(() => speak('Hello! How are you?', 'en-US'), 2600); break;
      case 'change-pin': ui.parentOk = false; ui.pin = { buf: '', step: 'new', first: '', msg: '' }; render(); break;
      case 'export': exportBackup(); break;
      case 'import': document.getElementById('importFile').click(); break;
      case 'reset':
        if (confirm('Xóa toàn bộ kết quả học, sao và câu sai? Không lấy lại được (trừ khi có file sao lưu).') && confirm('Bố mẹ chắc chắn muốn xóa?')) {
          const s = data.settings; data = normalize({}); data.settings = s; data.resetAt = Date.now(); save(); ui.toast = 'Đã xóa toàn bộ kết quả học.'; render();
          syncNow();
        }
        break;
      case 'sync': ui.syncOpen = true; syncNow(true); break;
      case 'token-save': {
        const box = document.getElementById('setToken'); const v = box ? box.value.trim() : '';
        if (v) { SYNC.setToken(v); ui.syncOpen = true; syncNow(true); }
        break;
      }
      case 'token-clear':
        if (confirm('Gỡ mã đồng bộ khỏi máy này?')) { SYNC.setToken(''); syncState.msg = ''; ui.syncOpen = true; render(); }
        break;
    }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'setName') { data.settings.name = t.value.trim().slice(0, 20); save(); }
    else if (t.id === 'setAuto') { data.settings.autoRead = t.checked; save(); }
    else if (t.id === 'setRate') { data.settings.rate = Number(t.value) || 0.9; save(); }
  });

  /* ---------- Đếm thời gian học (chỉ khi đang làm bài) ---------- */
  setInterval(() => {
    if ((ui.view === 'quiz' || ui.view === 'intro') && !document.hidden) { today().sec += 5; save(); }
  }, 5000);

  /* ---------- Chạy offline khi mở từ trang web ---------- */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  }

  render();

  /* Đồng bộ khi mở app, khi quay lại/rời app và khi có mạng lại (chỉ chạy trên bản trên mạng) */
  if (location.protocol === 'https:') {
    syncNow();
    document.addEventListener('visibilitychange', () => syncNow());
    window.addEventListener('online', () => syncNow());
  }
})();
