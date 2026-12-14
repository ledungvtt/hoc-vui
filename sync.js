/* Đồng bộ kết quả học qua GitHub.
 * Dữ liệu nằm ở file tien-do.json trên nhánh "du-lieu" (không đụng tới nhánh chứa app).
 * Kho công khai: máy nào cũng XEM được; muốn GỬI kết quả lên phải có mã do bố mẹ tự nhập.
 * Chỉ gửi kết quả học — không gửi tên gọi, mã PIN hay cài đặt. */
(function () {
  'use strict';
  const URL_FILE = 'https://api.github.com/repos/ledungvtt/hoc-vui/contents/tien-do.json';
  const BRANCH = 'du-lieu';
  const TOKEN_KEY = 'hoc_vui_lop1_token';

  /* ---------- Làm sạch dữ liệu (chỉ giữ đúng kiểu, tránh dữ liệu lạ trên mạng) ---------- */
  const num = v => { const n = Number(v); return isFinite(n) && n > 0 ? n : 0; };
  const day = v => /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '';
  const txt = v => String(v == null ? '' : v).replace(/[<>&"']/g, '').slice(0, 200);
  const keys = o => (o && typeof o === 'object' ? Object.keys(o) : []).filter(k => /^[\w-]{1,40}$/.test(k) && k !== '__proto__').sort();

  function clean(d) {
    d = d && typeof d === 'object' ? d : {};
    const out = { resetAt: num(d.resetAt), starsTotal: num(d.starsTotal), results: {}, mistakes: {}, days: {}, log: [] };
    keys(d.results).forEach(k => {
      const r = d.results[k] || {};
      out.results[k] = { attempts: num(r.attempts), best: num(r.best), last: num(r.last), lastDay: day(r.lastDay), passed: !!r.passed, stars: Math.min(3, num(r.stars)) };
    });
    keys(d.mistakes).forEach(k => {
      const m = d.mistakes[k] || {};
      const x = { count: num(m.count), lid: txt(m.lid), sid: txt(m.sid), status: m.status === 'green' ? 'green' : 'red', wrongDay: day(m.wrongDay) };
      if (day(m.fixedDay)) x.fixedDay = m.fixedDay;
      out.mistakes[k] = x;
    });
    keys(d.days).forEach(k => {
      const x = d.days[k] || {};
      if (day(k)) out.days[k] = { ok: num(x.ok), q: num(x.q), sec: num(x.sec) };
    });
    out.log = (Array.isArray(d.log) ? d.log : []).map(txt).slice(-200);
    return out;
  }

  /* ---------- Gộp kết quả của hai máy ---------- */
  /* Sắp xếp nhật ký "giờ:phút ngày/tháng — ..." theo năm học (bắt đầu từ tháng 8) */
  function logOrder(line) {
    const m = /^(\d\d):(\d\d) (\d\d)\/(\d\d)/.exec(line);
    return m ? [(Number(m[4]) + 4) % 12, m[3], m[1], m[2]].map(x => String(x).padStart(2, '0')).join('') : '';
  }
  const stamp = m => [m.wrongDay || '', m.fixedDay || ''].sort()[1];

  function merge(a, b) {
    a = clean(a); b = clean(b);
    /* Bên nào xoá/khôi phục sau thì dùng nguyên bên đó */
    if (a.resetAt !== b.resetAt) return a.resetAt > b.resetAt ? a : b;
    const out = clean({ resetAt: a.resetAt, starsTotal: Math.max(a.starsTotal, b.starsTotal) });
    const both = f => Array.from(new Set(Object.keys(a[f]).concat(Object.keys(b[f])))).sort();
    both('results').forEach(k => {
      const x = a.results[k], y = b.results[k];
      if (!x || !y) { out.results[k] = x || y; return; }
      const newer = y.lastDay > x.lastDay || (y.lastDay === x.lastDay && y.attempts > x.attempts) ? y : x;
      out.results[k] = { attempts: Math.max(x.attempts, y.attempts), best: Math.max(x.best, y.best), last: newer.last, lastDay: newer.lastDay, passed: x.passed || y.passed, stars: Math.max(x.stars, y.stars) };
    });
    both('mistakes').forEach(k => {
      const x = a.mistakes[k], y = b.mistakes[k];
      if (!x || !y) { out.mistakes[k] = x || y; return; }
      let win;
      if (stamp(x) !== stamp(y)) win = stamp(x) > stamp(y) ? x : y;
      else win = y.status === 'red' && x.status !== 'red' ? y : x;
      out.mistakes[k] = Object.assign({}, win, { count: Math.max(x.count, y.count) });
    });
    both('days').forEach(k => {
      const x = a.days[k] || { ok: 0, q: 0, sec: 0 }, y = b.days[k] || { ok: 0, q: 0, sec: 0 };
      out.days[k] = { ok: Math.max(x.ok, y.ok), q: Math.max(x.q, y.q), sec: Math.max(x.sec, y.sec) };
    });
    out.log = Array.from(new Set(a.log.concat(b.log))).sort((p, q) => logOrder(p).localeCompare(logOrder(q))).slice(-200);
    return out;
  }

  /* ---------- Gọi GitHub ---------- */
  const token = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } };
  function setToken(t) {
    try { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); } catch (e) { }
  }
  function headers() {
    const h = { Accept: 'application/vnd.github+json' };
    if (token()) h.Authorization = 'Bearer ' + token();
    return h;
  }
  const encode = s => btoa(unescape(encodeURIComponent(s)));
  const decode = s => decodeURIComponent(escape(atob(s.replace(/\s/g, ''))));
  function fail(status) {
    const e = new Error(status === 401 ? 'Mã đồng bộ không đúng hoặc đã hết hạn.'
      : status === 403 || status === 404 ? 'Mã chưa có quyền ghi vào kho, hoặc GitHub đang giới hạn. Thử lại sau.'
        : 'GitHub báo lỗi ' + status + '.');
    e.status = status;
    return e;
  }

  async function read() {
    const res = await fetch(URL_FILE + '?ref=' + BRANCH + '&t=' + Date.now(), { headers: headers(), cache: 'no-store' });
    if (res.status === 404) return { sha: null, data: null };
    if (!res.ok) throw fail(res.status);
    const j = await res.json();
    return { sha: j.sha, data: JSON.parse(decode(j.content)).data };
  }

  /* getLocal: lấy dữ liệu trên máy; setLocal: nhận dữ liệu đã gộp. Trả về 'sent' | 'received' */
  async function sync(getLocal, setLocal) {
    for (let attempt = 0; ; attempt++) {
      const remote = await read();
      const merged = remote.data ? merge(getLocal(), remote.data) : clean(getLocal());
      setLocal(merged);
      if (!token()) return 'received';
      if (remote.data && JSON.stringify(clean(remote.data)) === JSON.stringify(merged)) return 'sent';
      const body = { message: 'Cap nhat tien do', branch: BRANCH, content: encode(JSON.stringify({ app: 'hoc-vui-lop-1', data: merged }, null, 1)) };
      if (remote.sha) body.sha = remote.sha;
      const res = await fetch(URL_FILE, { method: 'PUT', headers: headers(), body: JSON.stringify(body) });
      if (res.ok) return 'sent';
      /* 409/422: máy khác vừa gửi trước — đọc lại rồi gộp */
      if ((res.status === 409 || res.status === 422) && attempt < 2) continue;
      throw fail(res.status);
    }
  }

  window.LOP1_SYNC = { sync, merge, clean, token, setToken };
})();
