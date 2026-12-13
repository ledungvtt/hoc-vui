/* Toán 1 — Tập một (Kết nối tri thức với cuộc sống)
 * Soạn theo ảnh SGK phụ huynh gửi; số trang ghi ở "sub" và trong tien-do.md. */
(function () {
  const { c, n, tf } = window.Q;
  /* Vẽ hình phẳng nhỏ: vuong, tron, tg (tam giác), cn (chữ nhật) */
  const SHAPE = { vuong: '<rect x="5" y="5" width="30" height="30"/>', tron: '<circle cx="20" cy="20" r="16"/>', tg: '<polygon points="20,4 37,35 3,35"/>', cn: '<rect x="1" y="11" width="38" height="18"/>' };
  const H = (kind, col) => '<svg class="shp" viewBox="0 0 40 40" fill="' + col + '">' + SHAPE[kind] + '</svg>';
  const SHAPE_NAME = { vuong: 'hình vuông', tron: 'hình tròn', tg: 'hình tam giác', cn: 'hình chữ nhật' };
  /* Phép tính: calc(id, 3, '+', 2, hình) → "3 + 2 = ?" bấm số; miss(...) → tìm số còn thiếu "3 + ? = 5" */
  const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  const OPW = { '+': 'cộng', '-': 'trừ' };
  const res = (a, op, b) => op === '+' ? a + b : a - b;
  const calc = (id, a, op, b, pic, x) => {
    const r = res(a, op, b);
    return n(id, a + ' ' + op + ' ' + b + ' = ?', pic || '', r, SO[a] + ' ' + OPW[op] + ' ' + SO[b] + ' bằng ' + SO[r] + '.',
      Object.assign({ speak: SO[a] + ' ' + OPW[op] + ' ' + SO[b] + ' bằng mấy?' }, x));
  };
  const miss = (id, a, op, b, pic, x) => {
    const r = res(a, op, b);
    return n(id, a + ' ' + op + ' ? = ' + r, pic || '', b, SO[a] + ' ' + OPW[op] + ' ' + SO[b] + ' bằng ' + SO[r] + '. Số cần tìm là ' + SO[b] + '.',
      Object.assign({ speak: SO[a] + ' ' + OPW[op] + ' mấy bằng ' + SO[r] + '?' }, x));
  };
  /* Hình khối: klp (khối lập phương), hcn (khối hộp chữ nhật), tru (khối trụ — để so sánh) */
  const KHOI = (kind, col) => {
    const f = { klp: [[6, 18, 30, 30], 10], hcn: [[3, 24, 38, 20], 8], hcnd: [[12, 12, 18, 34], 8] }[kind];
    if (kind === 'tru') return '<svg class="shp" viewBox="0 0 50 50"><rect x="12" y="10" width="26" height="32" fill="' + col + '"/><ellipse cx="25" cy="42" rx="13" ry="5" fill="' + col + '"/><ellipse cx="25" cy="10" rx="13" ry="5" fill="' + col + '"/><ellipse cx="25" cy="10" rx="13" ry="5" fill="#fff" opacity=".35"/></svg>';
    const [x, y, w, h] = f[0]; const d = f[1];
    const top = x + ',' + y + ' ' + (x + d) + ',' + (y - d) + ' ' + (x + w + d) + ',' + (y - d) + ' ' + (x + w) + ',' + y;
    const side = (x + w) + ',' + y + ' ' + (x + w + d) + ',' + (y - d) + ' ' + (x + w + d) + ',' + (y + h - d) + ' ' + (x + w) + ',' + (y + h);
    return '<svg class="shp" viewBox="0 0 50 50"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + col + '"/>' +
      '<polygon points="' + top + '" fill="' + col + '"/><polygon points="' + top + '" fill="#fff" opacity=".4"/>' +
      '<polygon points="' + side + '" fill="' + col + '"/><polygon points="' + side + '" fill="#000" opacity=".22"/></svg>';
  };
  const KHOI_NAME = { klp: 'khối lập phương', hcn: 'khối hộp chữ nhật', hcnd: 'khối hộp chữ nhật', tru: 'khối trụ' };
  const pickKhoi = (id, p, pic, kinds, ansIdx, ex, x) => {
    const cols = ['#80b918', '#f4a261', '#4cc9f0', '#f72585'];
    const opts = kinds.map((k, i) => KHOI(k, cols[i % cols.length]));
    return c(id, p, pic, opts, opts[ansIdx], ex, Object.assign({ rawOptions: true, answerName: KHOI_NAME[kinds[ansIdx]] }, x));
  };
  /* Câu chọn hình: các ô trả lời là hình vẽ */
  const pickShape = (id, p, pic, kinds, ans, ex, x) => {
    const cols = ['#f4a261', '#4cc9f0', '#e63946', '#80b918'];
    const opts = kinds.map((k, i) => H(k, cols[i % cols.length]));
    return c(id, p, pic, opts, opts[kinds.indexOf(ans)], ex, Object.assign({ rawOptions: true, answerName: SHAPE_NAME[ans] }, x));
  };
  Q_add('toan', [
    /* ===== Chủ đề 1: Các số từ 0 đến 10 ===== */
    {
      id: 'toan-b1', title: 'Bài 1. Các số 0, 1, 2, 3, 4, 5', sub: 'SGK trang 8–13', ready: true, perRound: 6,
      intro: [{ picture: '0 1 2 3 4 5', text: 'Không, một, hai, ba, bốn, năm', speak: 'Không, một, hai, ba, bốn, năm.' }],
      questions: [
        n('toan-b1-q1', 'Có mấy củ cà rốt?', '🥕🥕🥕', 3, 'Con đếm: một, hai, ba. Có ba củ cà rốt.',
          { twin: n(null, 'Có mấy quả bóng?', '⚽🏀🎾🏐', 4, 'Con đếm: một, hai, ba, bốn. Có bốn quả bóng.') }),
        c('toan-b1-q2', 'Có mấy con chó?', '🐶🐶🐶🐶🐶', ['3', '4', '5'], '5', 'Một, hai, ba, bốn, năm. Có năm con chó.',
          { twin: c(null, 'Có mấy con vịt?', '🦆🦆', ['1', '2', '3'], '2', 'Một, hai. Có hai con vịt.') }),
        c('toan-b1-q3', 'Lọ này có mấy con cá?', '🫙', ['0', '1', '2'], '0', 'Lọ trống, không có con cá nào. Ta viết số không.',
          { twin: c(null, 'Đĩa này có mấy quả táo?', '🍽️', ['0', '1', '3'], '0', 'Đĩa trống, không có quả táo nào. Ta viết số không.') }),
        c('toan-b1-q4', 'Số nào còn thiếu?', '0 &nbsp;1 &nbsp;❓ &nbsp;3 &nbsp;4 &nbsp;5', ['2', '4', '5'], '2', 'Đếm: không, một, hai, ba. Số còn thiếu là hai.',
          { speak: 'Số nào còn thiếu: không, một, ..., ba, bốn, năm?', twin: c(null, 'Số nào còn thiếu?', '0 &nbsp;1 &nbsp;2 &nbsp;3 &nbsp;❓ &nbsp;5', ['1', '4', '3'], '4', 'Sau ba là bốn. Số còn thiếu là bốn.', { speak: 'Số nào còn thiếu: không, một, hai, ba, ..., năm?' }) }),
        c('toan-b1-q5', 'Đếm ngược. Số nào còn thiếu?', '5 &nbsp;4 &nbsp;❓ &nbsp;2 &nbsp;1 &nbsp;0', ['3', '1', '5'], '3', 'Đếm ngược: năm, bốn, ba, hai, một, không. Số thiếu là ba.',
          { speak: 'Đếm ngược: năm, bốn, ..., hai, một, không. Số nào còn thiếu?', twin: c(null, 'Đếm ngược. Số nào còn thiếu?', '5 &nbsp;❓ &nbsp;3 &nbsp;2 &nbsp;1 &nbsp;0', ['4', '2', '0'], '4', 'Đếm ngược: năm, bốn, ba. Số thiếu là bốn.', { speak: 'Đếm ngược: năm, ..., ba, hai, một, không. Số nào còn thiếu?' }) }),
        n('toan-b1-q6', 'Có mấy chú gà con?', '🐥🐥🐥🐥', 4, 'Một, hai, ba, bốn. Có bốn chú gà con.',
          { twin: n(null, 'Có mấy con ong?', '🐝🐝🐝🐝🐝', 5, 'Một, hai, ba, bốn, năm. Có năm con ong.') }),
        c('toan-b1-q7', 'Có mấy con thỏ?', '🐰', ['0', '1', '2'], '1', 'Chỉ có một con thỏ.',
          { twin: c(null, 'Có mấy con vẹt?', '🦜', ['1', '2', '3'], '1', 'Chỉ có một con vẹt.') }),
        c('toan-b1-q8', 'Xe có 2 thùng. Thêm mấy thùng để có 3 thùng?', '🚚 📦📦', ['1', '2'], '1', 'Hai thùng thêm một thùng là ba thùng.',
          { speak: 'Trên xe có hai thùng. Cần thêm mấy thùng để có ba thùng?', twin: c(null, 'Xe có 3 thùng. Thêm mấy thùng để có 5 thùng?', '🚚 📦📦📦', ['1', '2'], '2', 'Ba thùng thêm hai thùng là năm thùng: bốn, năm.', { speak: 'Trên xe có ba thùng. Cần thêm mấy thùng để có năm thùng?' }) }),
        c('toan-b1-q9', 'Có mấy chấm tròn?', '🔴🔴🔴', ['2', '3', '4'], '3', 'Một, hai, ba. Có ba chấm tròn.',
          { twin: c(null, 'Có mấy chấm tròn?', '🔴🔴', ['1', '2', '3'], '2', 'Một, hai. Có hai chấm tròn.') }),
        tf('toan-b1-q10', 'Có 3 con bò. Đúng hay sai?', '🐄🐄', false, 'Chỉ có hai con bò, không phải ba.',
          { speak: 'Trong hình có ba con bò. Đúng hay sai?', twin: tf(null, 'Có 4 con ong. Đúng hay sai?', '🐝🐝🐝🐝', true, 'Một, hai, ba, bốn. Đúng là có bốn con ong.', { speak: 'Trong hình có bốn con ong. Đúng hay sai?' }) })
      ]
    },
    {
      id: 'toan-b2', title: 'Bài 2. Các số 6, 7, 8, 9, 10', sub: 'SGK trang 14–19', ready: true, perRound: 6,
      intro: [{ picture: '6 7 8 9 10', text: 'Sáu, bảy, tám, chín, mười', speak: 'Sáu, bảy, tám, chín, mười.' }],
      questions: [
        n('toan-b2-q1', 'Có mấy con ong?', '🐝🐝🐝<br>🐝🐝🐝', 6, 'Con đếm từng con: một đến sáu. Có sáu con ong.',
          { twin: n(null, 'Có mấy con chim?', '🐦🐦🐦🐦<br>🐦🐦🐦', 7, 'Đếm từ một đến bảy. Có bảy con chim.') }),
        n('toan-b2-q2', 'Có mấy bông hoa?', '🌸🌸🌸🌸<br>🌸🌸🌸🌸', 8, 'Đếm từ một đến tám. Có tám bông hoa.',
          { twin: n(null, 'Có mấy ngôi sao?', '⭐⭐⭐⭐⭐<br>⭐⭐⭐⭐', 9, 'Đếm từ một đến chín. Có chín ngôi sao.') }),
        c('toan-b2-q3', 'Có mấy con bọ rùa?', '🐞🐞🐞🐞🐞<br>🐞🐞🐞🐞🐞', ['8', '9', '10'], '10', 'Hai hàng, mỗi hàng năm con. Đếm đến mười. Có mười con bọ rùa.',
          { twin: c(null, 'Có mấy quả táo?', '🍎🍎🍎🍎🍎<br>🍎🍎🍎🍎', ['8', '9', '10'], '9', 'Đếm từ một đến chín. Có chín quả táo.') }),
        c('toan-b2-q4', 'Số nào còn thiếu?', '5 &nbsp;6 &nbsp;❓ &nbsp;8 &nbsp;9 &nbsp;10', ['7', '4', '9'], '7', 'Sau sáu là bảy. Số còn thiếu là bảy.',
          { speak: 'Số nào còn thiếu: năm, sáu, ..., tám, chín, mười?', twin: c(null, 'Số nào còn thiếu?', '6 &nbsp;7 &nbsp;8 &nbsp;❓ &nbsp;10', ['5', '9', '7'], '9', 'Sau tám là chín. Số còn thiếu là chín.', { speak: 'Số nào còn thiếu: sáu, bảy, tám, ..., mười?' }) }),
        c('toan-b2-q5', 'Đếm ngược. Số nào còn thiếu?', '10 &nbsp;❓ &nbsp;8 &nbsp;7 &nbsp;6', ['9', '5', '7'], '9', 'Đếm ngược: mười, chín, tám. Số thiếu là chín.',
          { speak: 'Đếm ngược: mười, ..., tám, bảy, sáu. Số nào còn thiếu?', twin: c(null, 'Đếm ngược. Số nào còn thiếu?', '8 &nbsp;7 &nbsp;❓ &nbsp;5 &nbsp;4', ['6', '9', '3'], '6', 'Đếm ngược: tám, bảy, sáu. Số thiếu là sáu.', { speak: 'Đếm ngược: tám, bảy, ..., năm, bốn. Số nào còn thiếu?' }) }),
        c('toan-b2-q6', 'Đĩa có 4 cái bánh. Thêm mấy cái để có 6 cái?', '🍪🍪🍪🍪', ['1', '2'], '2', 'Bốn cái thêm hai cái: năm, sáu. Có sáu cái bánh.',
          { speak: 'Trên đĩa có bốn cái bánh. Cần thêm mấy cái để có sáu cái?', twin: c(null, 'Khay có 6 quả trứng. Thêm mấy quả để có 8 quả?', '🥚🥚🥚🥚🥚🥚', ['2', '3'], '2', 'Sáu quả thêm hai quả: bảy, tám. Có tám quả.', { speak: 'Trong khay có sáu quả trứng. Cần thêm mấy quả để có tám quả?' }) }),
        c('toan-b2-q7', 'Có mấy con vịt?', '🦆🦆🦆🦆🦆<br>🦆🦆🦆', ['7', '8', '9'], '8', 'Năm con hàng trên, ba con hàng dưới. Đếm đến tám.',
          { twin: c(null, 'Có mấy cái cây?', '🌳🌳🌳🌳🌳<br>🌳🌳🌳🌳🌳', ['9', '10', '8'], '10', 'Hai hàng, mỗi hàng năm cây. Có mười cái cây.') }),
        n('toan-b2-q8', 'Có mấy con thỏ?', '🐇🐇🐇🐇<br>🐇🐇🐇', 7, 'Bốn con hàng trên, ba con hàng dưới. Đếm đến bảy.',
          { twin: n(null, 'Có mấy đám mây?', '☁️☁️☁️☁️☁️☁️', 6, 'Đếm từ một đến sáu. Có sáu đám mây.') }),
        tf('toan-b2-q9', 'Có 10 chấm tròn. Đúng hay sai?', '🔵🔵🔵🔵🔵<br>🔵🔵🔵🔵🔵', true, 'Hai hàng, mỗi hàng năm chấm. Đúng là có mười chấm.',
          { speak: 'Trong hình có mười chấm tròn. Đúng hay sai?', twin: tf(null, 'Có 9 con cá. Đúng hay sai?', '🐟🐟🐟🐟🐟<br>🐟🐟🐟', false, 'Chỉ có tám con cá, không phải chín.', { speak: 'Trong hình có chín con cá. Đúng hay sai?' }) }),
        c('toan-b2-q10', 'Số mười viết thế nào?', '', ['10', '01', '1'], '10', 'Số mười viết bằng chữ số một đứng trước, số không đứng sau.',
          { twin: c(null, 'Số tám viết thế nào?', '', ['6', '8', '9'], '8', 'Số tám viết là 8.') })
      ]
    },
    {
      id: 'toan-b3', title: 'Bài 3. Nhiều hơn, ít hơn, bằng nhau', sub: 'SGK trang 20–23', ready: true, perRound: 6,
      intro: [
        { picture: '🐸🐸🐸<br>🍃🍃', text: 'Số ếch nhiều hơn số lá. Số lá ít hơn số ếch.', speak: 'Số ếch nhiều hơn số lá. Số lá ít hơn số ếch.' },
        { picture: '🐰🐰🐰🐰<br>🥕🥕🥕🥕', text: 'Số thỏ bằng số cà rốt.', speak: 'Mỗi con thỏ một củ cà rốt. Số thỏ bằng số cà rốt.' }
      ],
      questions: [
        c('toan-b3-q1', 'Con nào nhiều hơn?', '🐸🐸🐸<br>🍃🍃', ['🐸', '🍃'], '🐸', 'Ba con ếch, hai cái lá. Số ếch nhiều hơn.',
          { speak: 'Số ếch nhiều hơn hay số lá nhiều hơn?', twin: c(null, 'Cái nào nhiều hơn?', '🐟🐟<br>🐱🐱🐱', ['🐟', '🐱'], '🐱', 'Ba con mèo, hai con cá. Số mèo nhiều hơn.', { speak: 'Số cá nhiều hơn hay số mèo nhiều hơn?' }) }),
        c('toan-b3-q2', 'Số bướm hay số hoa nhiều hơn?', '🦋🦋🦋🦋🦋<br>🌹🌹🌹🌹', ['🦋', '🌹'], '🦋', 'Năm con bướm, bốn bông hoa. Số bướm nhiều hơn.',
          { twin: c(null, 'Số nấm hay số nhím nhiều hơn?', '🍄🍄🍄🍄🍄🍄<br>🦔🦔🦔🦔', ['🍄', '🦔'], '🍄', 'Sáu cái nấm, bốn con nhím. Số nấm nhiều hơn.') }),
        c('toan-b3-q3', 'Cái nào ít hơn?', '🍃🍃🍃🍃🍃🍃<br>🐛🐛🐛🐛', ['🍃', '🐛'], '🐛', 'Bốn con sâu, sáu cái lá. Số sâu ít hơn.',
          { speak: 'Số lá ít hơn hay số sâu ít hơn?', twin: c(null, 'Cái nào ít hơn?', '🔌🔌🔌🔌🔌<br>💻📱🚗🤖', ['🔌', '💻📱🚗🤖'], '💻📱🚗🤖', 'Bốn đồ vật, năm ổ cắm. Số đồ vật ít hơn.', { speak: 'Số ổ cắm ít hơn hay số đồ vật ít hơn?' }) }),
        c('toan-b3-q4', 'Số thỏ và số cà rốt thế nào?', '🐰🐰🐰🐰<br>🥕🥕🥕🥕', ['Bằng nhau', 'Thỏ nhiều hơn', 'Cà rốt nhiều hơn'], 'Bằng nhau', 'Mỗi con thỏ một củ cà rốt, không thừa. Số thỏ bằng số cà rốt.',
          { speak: 'Số thỏ và số cà rốt: bằng nhau, thỏ nhiều hơn, hay cà rốt nhiều hơn?', twin: c(null, 'Số chim và số cá thế nào?', '🐦🐦🐦<br>🐟🐟🐟', ['Bằng nhau', 'Chim nhiều hơn', 'Cá nhiều hơn'], 'Bằng nhau', 'Ba con chim, ba con cá. Bằng nhau.', { speak: 'Số chim và số cá: bằng nhau, chim nhiều hơn, hay cá nhiều hơn?' }) }),
        c('toan-b3-q5', 'Thêm mấy củ cà rốt để bằng số bắp cải?', '🥕🥕<br>🥬🥬🥬🥬', ['1', '2', '3'], '2', 'Có hai cà rốt, bốn bắp cải. Thêm hai củ nữa là bốn, bằng nhau.',
          { speak: 'Có hai củ cà rốt và bốn cây bắp cải. Thêm mấy củ cà rốt để bằng số bắp cải?', twin: c(null, 'Thêm mấy cái bát để bằng số thìa?', '🥣🥣🥣<br>🥄🥄🥄🥄🥄', ['1', '2', '3'], '2', 'Ba cái bát, năm cái thìa. Thêm hai cái bát là năm, bằng nhau.', { speak: 'Có ba cái bát và năm cái thìa. Thêm mấy cái bát để bằng số thìa?' }) }),
        tf('toan-b3-q6', 'Số vịt dưới nước nhiều hơn vịt trên bờ.', '🌊 🦆🦆🦆<br>🌿 🐥🐥', true, 'Dưới nước ba con, trên bờ hai con. Dưới nước nhiều hơn. Đúng.',
          { speak: 'Số vịt dưới nước nhiều hơn số vịt trên bờ. Đúng hay sai?', twin: tf(null, 'Số chim ít hơn số cá.', '🐦🐦🐦<br>🐟🐟', false, 'Ba con chim, hai con cá. Số chim nhiều hơn, nên câu này sai.', { speak: 'Số chim ít hơn số cá. Đúng hay sai?' }) }),
        tf('toan-b3-q7', 'Số mèo bằng số vịt.', '🐱<br>🦆🦆🦆🦆🦆', false, 'Một con mèo, năm con vịt. Không bằng nhau. Sai.',
          { speak: 'Số mèo bằng số vịt. Đúng hay sai?', twin: tf(null, 'Số cốc bằng số đĩa.', '🥛🥛🥛<br>🍽️🍽️🍽️', true, 'Ba cái cốc, ba cái đĩa. Bằng nhau. Đúng.', { speak: 'Số cốc bằng số đĩa. Đúng hay sai?' }) }),
        c('toan-b3-q8', 'Cái nào nhiều hơn?', '🧢🧢<br>👦👦👦👦', ['🧢', '👦'], '👦', 'Bốn bạn, hai cái mũ. Số bạn nhiều hơn, còn hai bạn chưa có mũ.',
          { speak: 'Số mũ nhiều hơn hay số bạn nhiều hơn?', twin: c(null, 'Cái nào nhiều hơn?', '🪑🪑🪑🪑🪑<br>🧒🧒🧒', ['🪑', '🧒'], '🪑', 'Năm cái ghế, ba bạn. Số ghế nhiều hơn.', { speak: 'Số ghế nhiều hơn hay số bạn nhiều hơn?' }) }),
        c('toan-b3-q9', 'Thêm mấy cà rốt để cà rốt nhiều hơn bắp cải?', '🥕🥕🥕<br>🥬🥬🥬🥬', ['1', '2'], '2', 'Thêm một là bốn, mới bằng. Thêm hai là năm, nhiều hơn bốn bắp cải.',
          { speak: 'Có ba củ cà rốt và bốn cây bắp cải. Thêm một củ hay hai củ thì số cà rốt nhiều hơn số bắp cải?', twin: c(null, 'Thêm mấy quả để số táo nhiều hơn số lê?', '🍎🍎<br>🍐🍐🍐', ['1', '2'], '2', 'Thêm một là ba quả, mới bằng. Thêm hai là bốn quả, nhiều hơn ba quả lê.', { speak: 'Có hai quả táo và ba quả lê. Thêm một hay hai quả táo thì số táo nhiều hơn số lê?' }) })
      ]
    },
    {
      id: 'toan-b4', title: 'Bài 4. So sánh số', sub: 'SGK trang 24–31', ready: true, perRound: 6,
      intro: [
        { picture: '4 &gt; 3', text: 'Bốn lớn hơn ba.', speak: 'Bốn lớn hơn ba. Miệng dấu lớn hơn há về phía số lớn.' },
        { picture: '2 &lt; 3', text: 'Hai bé hơn ba.', speak: 'Hai bé hơn ba.' },
        { picture: '4 = 4', text: 'Bốn bằng bốn.', speak: 'Bốn bằng bốn.' }
      ],
      questions: [
        c('toan-b4-q1', 'Chọn dấu đúng', '5 &nbsp;❓&nbsp; 2', ['>', '<', '='], '>', 'Năm lớn hơn hai, nên dùng dấu lớn hơn.',
          { keepOrder: true, speak: 'Năm và hai. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '6 &nbsp;❓&nbsp; 5', ['>', '<', '='], '>', 'Sáu lớn hơn năm, nên dùng dấu lớn hơn.', { keepOrder: true, speak: 'Sáu và năm. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b4-q2', 'Chọn dấu đúng', '3 &nbsp;❓&nbsp; 5', ['>', '<', '='], '<', 'Ba bé hơn năm, nên dùng dấu bé hơn.',
          { keepOrder: true, speak: 'Ba và năm. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '6 &nbsp;❓&nbsp; 8', ['>', '<', '='], '<', 'Sáu bé hơn tám, nên dùng dấu bé hơn.', { keepOrder: true, speak: 'Sáu và tám. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b4-q3', 'Chọn dấu đúng', '3 &nbsp;❓&nbsp; 3', ['>', '<', '='], '=', 'Ba bằng ba, nên dùng dấu bằng.',
          { keepOrder: true, speak: 'Ba và ba. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '5 &nbsp;❓&nbsp; 5', ['>', '<', '='], '=', 'Năm bằng năm, nên dùng dấu bằng.', { keepOrder: true, speak: 'Năm và năm. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b4-q4', 'Số nào lớn hơn 3?', '❓ &gt; 3', ['2', '4'], '4', 'Bốn lớn hơn ba. Hai thì bé hơn ba.',
          { speak: 'Số nào lớn hơn ba: hai hay bốn?', twin: c(null, 'Số nào lớn hơn 7?', '❓ &gt; 7', ['8', '6'], '8', 'Tám lớn hơn bảy. Sáu thì bé hơn bảy.', { speak: 'Số nào lớn hơn bảy: tám hay sáu?' }) }),
        c('toan-b4-q5', 'Ba bé hơn số nào?', '3 &lt; ❓', ['4', '2'], '4', 'Ba bé hơn bốn. Đếm: ba, rồi mới đến bốn.',
          { speak: 'Ba bé hơn số nào: bốn hay hai?', twin: c(null, 'Bốn bé hơn số nào?', '4 &lt; ❓', ['9', '3'], '9', 'Bốn bé hơn chín. Ba thì bé hơn bốn.', { speak: 'Bốn bé hơn số nào: chín hay ba?' }) }),
        c('toan-b4-q6', 'Chọn dấu đúng', '🔴🔴🔴🔴<br>🍎🍎🍎🍎🍎<br>4 &nbsp;❓&nbsp; 5', ['>', '<', '='], '<', 'Bốn quả đỏ, năm quả xanh. Bốn bé hơn năm.',
          { keepOrder: true, speak: 'Bốn và năm. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '🐞🐞🐞🐞🐞🐞<br>🐟🐟🐟🐟<br>6 &nbsp;❓&nbsp; 4', ['>', '<', '='], '>', 'Sáu con bọ rùa, bốn con cá. Sáu lớn hơn bốn.', { keepOrder: true, speak: 'Sáu và bốn. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b4-q7', 'Số nào lớn hơn 9?', '❓ &gt; 9', ['10', '8', '5'], '10', 'Sau chín là mười. Mười lớn hơn chín.',
          { speak: 'Số nào lớn hơn chín?', twin: c(null, 'Số nào bé hơn 1?', '❓ &lt; 1', ['0', '2', '3'], '0', 'Không bé hơn một.', { speak: 'Số nào bé hơn một?' }) }),
        c('toan-b4-q8', 'Số nào bằng 4?', '4 = ❓', ['4', '3', '5'], '4', 'Bốn bằng bốn.',
          { speak: 'Bốn bằng số nào?', twin: c(null, 'Số nào bằng 2?', '2 = ❓', ['1', '2', '3'], '2', 'Hai bằng hai.', { speak: 'Hai bằng số nào?' }) }),
        c('toan-b4-q9', 'Ô nào có số lớn hơn 4?', '', ['3', '8', '1', '2'], '8', 'Tám lớn hơn bốn. Các số một, hai, ba đều bé hơn bốn.',
          { speak: 'Bạn Mai đi qua ô có số lớn hơn bốn. Ô nào có số lớn hơn bốn?', twin: c(null, 'Ô nào có số lớn hơn 4?', '', ['0', '2', '6', '4'], '6', 'Sáu lớn hơn bốn. Số bốn thì bằng bốn, không lớn hơn.', { speak: 'Ô nào có số lớn hơn bốn?' }) }),
        c('toan-b4-q10', 'Tàu nào chở nhiều thùng nhất?', 'A 📦📦📦📦<br>B 📦📦📦📦📦📦<br>C 📦📦📦', ['A', 'B', 'C'], 'B', 'Tàu B có sáu thùng, nhiều nhất.',
          { keepOrder: true, speak: 'Tàu A chở bốn thùng, tàu B chở sáu thùng, tàu C chở ba thùng. Tàu nào chở nhiều thùng nhất?', twin: c(null, 'Chuồng nào có ít gà nhất?', 'A 🐔🐔🐔<br>B 🐔<br>C 🐔🐔', ['A', 'B', 'C'], 'B', 'Chuồng B có một con gà, ít nhất.', { keepOrder: true, speak: 'Chuồng A có ba con gà, chuồng B có một con, chuồng C có hai con. Chuồng nào có ít gà nhất?' }) })
      ]
    },
    {
      id: 'toan-b5', title: 'Bài 5. Mấy và mấy', sub: 'SGK trang 32–37', ready: true, perRound: 6,
      intro: [
        { picture: '🐟🐟🐟 và 🐟🐟', text: '3 và 2 được 5', speak: 'Ba con cá và hai con cá được năm con cá.' },
        { picture: '5', text: '5 gồm 2 và 3', speak: 'Năm gồm hai và ba. Năm gồm một và bốn.' }
      ],
      questions: [
        c('toan-b5-q1', '3 và 2 được mấy?', '🐟🐟🐟 &nbsp;và&nbsp; 🐟🐟', ['4', '5', '6'], '5', 'Ba con cá và hai con cá. Đếm tất cả: năm con.',
          { speak: 'Bể thứ nhất có ba con cá, bể thứ hai có hai con cá. Ba và hai được mấy?', twin: c(null, '2 và 2 được mấy?', '🐠🐠 &nbsp;và&nbsp; 🐠🐠', ['3', '4', '5'], '4', 'Hai và hai được bốn.', { speak: 'Hai con cá và hai con cá. Hai và hai được mấy?' }) }),
        n('toan-b5-q2', '4 và 3 được mấy?', '🔵🔵🔵🔵 &nbsp;và&nbsp; 🔵🔵🔵', 7, 'Đếm tất cả các chấm: bảy chấm. Bốn và ba được bảy.',
          { speak: 'Bốn chấm và ba chấm được mấy chấm?', twin: n(null, '5 và 1 được mấy?', '🔵🔵🔵🔵🔵 &nbsp;và&nbsp; 🔵', 6, 'Năm và một được sáu.', { speak: 'Năm chấm và một chấm được mấy chấm?' }) }),
        c('toan-b5-q3', '5 gồm 1 và mấy?', '🐟 &nbsp;🐠🐠🐠🐠', ['3', '4', '5'], '4', 'Năm con cá gồm một con cá to và bốn con cá nhỏ.',
          { speak: 'Năm gồm một và mấy?', twin: c(null, '5 gồm 2 và mấy?', '🐟🐟 &nbsp;🐠🐠🐠', ['2', '3', '4'], '3', 'Năm gồm hai và ba.', { speak: 'Năm gồm hai và mấy?' }) }),
        c('toan-b5-q4', '6 gồm 3 và mấy?', '6 = 3 và ❓', ['2', '3', '4'], '3', 'Sáu que tính chia hai nhóm: ba và ba.',
          { speak: 'Sáu gồm ba và mấy?', twin: c(null, '6 gồm 2 và mấy?', '6 = 2 và ❓', ['3', '4', '5'], '4', 'Sáu gồm hai và bốn.', { speak: 'Sáu gồm hai và mấy?' }) }),
        c('toan-b5-q5', '4 gồm 1 và mấy?', '🐟 &nbsp;🐠🐠🐠', ['2', '3', '4'], '3', 'Bốn gồm một và ba.',
          { speak: 'Bốn gồm một và mấy?', twin: c(null, '4 gồm 2 và mấy?', '🐟🐟 &nbsp;🐠🐠', ['1', '2', '3'], '2', 'Bốn gồm hai và hai.', { speak: 'Bốn gồm hai và mấy?' }) }),
        n('toan-b5-q6', 'Có tất cả mấy cái bánh?', '🍪🍪🍪🍪 &nbsp;&nbsp; 🍪🍪🍪🍪', 8, 'Bốn cái và bốn cái được tám cái bánh.',
          { speak: 'Đĩa thứ nhất có bốn cái bánh, đĩa thứ hai có bốn cái bánh. Có tất cả mấy cái bánh?', twin: n(null, 'Có tất cả mấy viên kẹo?', '🍬🍬🍬 &nbsp;&nbsp; 🍬🍬🍬🍬🍬', 8, 'Ba và năm được tám viên kẹo.', { speak: 'Có ba viên kẹo và năm viên kẹo. Có tất cả mấy viên kẹo?' }) }),
        c('toan-b5-q7', 'Có 3 quả đỏ. Mấy quả vàng?', '🔴🔴🔴🟡🟡', ['1', '2', '3'], '2', 'Năm quả gồm ba quả đỏ và hai quả vàng.',
          { speak: 'Trong bình có năm quả: ba quả đỏ và mấy quả vàng?', twin: c(null, 'Có 4 quả đỏ. Mấy quả vàng?', '🔴🔴🔴🔴🟡🟡🟡', ['2', '3', '4'], '3', 'Bảy quả gồm bốn quả đỏ và ba quả vàng.', { speak: 'Trong bình có bảy quả: bốn quả đỏ và mấy quả vàng?' }) }),
        c('toan-b5-q8', '6 gồm 1 và mấy?', '6 = 1 và ❓', ['4', '5', '6'], '5', 'Sáu gồm một và năm.',
          { speak: 'Sáu gồm một và mấy?', twin: c(null, '7 gồm 2 và mấy?', '7 = 2 và ❓', ['4', '5', '6'], '5', 'Bảy gồm hai và năm.', { speak: 'Bảy gồm hai và mấy?' }) }),
        tf('toan-b5-q9', '2 và 3 được 5.', '🐱🐱 &nbsp;và&nbsp; 🐱🐱🐱', true, 'Hai con mèo và ba con mèo được năm con mèo. Đúng.',
          { speak: 'Hai và ba được năm. Đúng hay sai?', twin: tf(null, '3 và 3 được 5.', '🐶🐶🐶 &nbsp;và&nbsp; 🐶🐶🐶', false, 'Ba và ba được sáu, không phải năm.', { speak: 'Ba và ba được năm. Đúng hay sai?' }) })
      ]
    },
    {
      id: 'toan-b6', title: 'Bài 6. Luyện tập chung', sub: 'SGK trang 38–45', ready: true, perRound: 6,
      questions: [
        n('toan-b6-q1', 'Bể này có mấy con cá?', '🐠🐟🐡🐠🐟', 5, 'Đếm: một, hai, ba, bốn, năm con cá.',
          { twin: n(null, 'Bể này có mấy con cá?', '🐠🐟🐡', 3, 'Đếm: một, hai, ba con cá.') }),
        c('toan-b6-q2', 'Số nào còn thiếu?', '7 &nbsp;❓ &nbsp;9', ['6', '8', '10'], '8', 'Bảy, tám, chín. Số thiếu là tám.',
          { speak: 'Bảy, ..., chín. Số nào còn thiếu?', twin: c(null, 'Số nào còn thiếu?', '0 &nbsp;❓ &nbsp;2', ['1', '3', '4'], '1', 'Không, một, hai. Số thiếu là một.', { speak: 'Không, ..., hai. Số nào còn thiếu?' }) }),
        c('toan-b6-q3', 'Số nào còn thiếu?', '8 &nbsp;❓ &nbsp;10', ['7', '9', '6'], '9', 'Tám, chín, mười. Số thiếu là chín.',
          { speak: 'Tám, ..., mười. Số nào còn thiếu?', twin: c(null, 'Số nào còn thiếu?', '4 &nbsp;❓ &nbsp;6', ['5', '3', '7'], '5', 'Bốn, năm, sáu. Số thiếu là năm.', { speak: 'Bốn, ..., sáu. Số nào còn thiếu?' }) }),
        c('toan-b6-q4', 'Chậu số 4 hợp với khóm hoa nào?', '', ['🌻🌻🌻🌻', '🌻🌻', '🌻🌻🌻🌻🌻'], '🌻🌻🌻🌻', 'Chậu số bốn hợp với khóm có bốn bông hoa.',
          { speak: 'Chậu số bốn hợp với khóm có mấy bông hoa? Con chọn nhé.', twin: c(null, 'Chậu số 3 hợp với khóm hoa nào?', '', ['🌷', '🌷🌷🌷', '🌷🌷🌷🌷🌷'], '🌷🌷🌷', 'Chậu số ba hợp với khóm có ba bông hoa.', { speak: 'Chậu số ba hợp với khóm có mấy bông hoa? Con chọn nhé.' }) }),
        c('toan-b6-q5', 'Chọn dấu đúng', '8 &nbsp;❓&nbsp; 7', ['>', '<', '='], '>', 'Tám lớn hơn bảy.',
          { keepOrder: true, speak: 'Tám và bảy. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '1 &nbsp;❓&nbsp; 2', ['>', '<', '='], '<', 'Một bé hơn hai.', { keepOrder: true, speak: 'Một và hai. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b6-q6', 'Chọn dấu đúng', '10 &nbsp;❓&nbsp; 5', ['>', '<', '='], '>', 'Mười lớn hơn năm.',
          { keepOrder: true, speak: 'Mười và năm. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '4 &nbsp;❓&nbsp; 4', ['>', '<', '='], '=', 'Bốn bằng bốn.', { keepOrder: true, speak: 'Bốn và bốn. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b6-q7', 'Số mèo so với số cá thế nào?', '🐱🐱<br>🐟🐟🐟<br>2 &nbsp;❓&nbsp; 3', ['>', '<', '='], '<', 'Hai con mèo, ba con cá. Hai bé hơn ba.',
          { keepOrder: true, speak: 'Hai con mèo, ba con cá. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Số mèo so với số cá thế nào?', '🐱🐱🐱🐱🐱🐱<br>🐟🐟🐟🐟🐟🐟<br>6 &nbsp;❓&nbsp; 6', ['>', '<', '='], '=', 'Sáu con mèo, sáu con cá. Bằng nhau.', { keepOrder: true, speak: 'Sáu con mèo, sáu con cá. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b6-q8', 'Hàng nào có nhiều đồ chơi hơn?', 'A 🏐⚽🧸🧸🎲🪀🚀<br>B 🪀🎲🚀🧸⚽🧸', ['A', 'B'], 'A', 'Hàng A có bảy đồ chơi, hàng B có sáu. Hàng A nhiều hơn.',
          { keepOrder: true, speak: 'Hàng A và hàng B, hàng nào có nhiều đồ chơi hơn?', twin: c(null, 'Hàng nào có ít bóng hơn?', 'A ⚽⚽⚽⚽<br>B ⚽⚽⚽⚽⚽', ['A', 'B'], 'A', 'Hàng A có bốn quả, hàng B có năm quả. Hàng A ít hơn.', { keepOrder: true, speak: 'Hàng A và hàng B, hàng nào có ít bóng hơn?' }) }),
        c('toan-b6-q9', 'Số ô tô so với số máy bay?', '✈️✈️✈️✈️✈️✈️<br>🚚🚚🚚🚚🚚', ['Ít hơn', 'Bằng', 'Nhiều hơn'], 'Ít hơn', 'Năm ô tô, sáu máy bay. Số ô tô ít hơn.',
          { keepOrder: true, speak: 'Số ô tô ít hơn, bằng, hay nhiều hơn số máy bay?', twin: c(null, 'Số mèo so với số chó?', '🐱🐱🐱🐱<br>🐶🐶', ['Ít hơn', 'Bằng', 'Nhiều hơn'], 'Nhiều hơn', 'Bốn con mèo, hai con chó. Số mèo nhiều hơn.', { keepOrder: true, speak: 'Số mèo ít hơn, bằng, hay nhiều hơn số chó?' }) }),
        c('toan-b6-q10', '6 gồm 1 và mấy?', '🐱 🐶🐶🐶🐶🐶', ['4', '5', '6'], '5', 'Sáu con vật gồm một con mèo và năm con chó.',
          { speak: 'Sáu gồm một và mấy?', twin: c(null, '9 gồm 3 và mấy?', '9 = 3 và ❓', ['5', '6', '7'], '6', 'Chín gồm ba và sáu.', { speak: 'Chín gồm ba và mấy?' }) }),
        n('toan-b6-q11', 'Có mấy con trâu?', '🐃🐃🐃🐃🐃', 5, 'Đếm: một, hai, ba, bốn, năm con trâu.',
          { twin: n(null, 'Có mấy cái cây?', '🌳🌳🌳🌳🌳🌳🌳', 7, 'Đếm từ một đến bảy. Có bảy cái cây.') })
      ]
    },

    /* ===== Chủ đề 2: Làm quen với một số hình phẳng ===== */
    {
      id: 'toan-b7', title: 'Bài 7. Hình vuông, hình tròn, hình tam giác, hình chữ nhật', sub: 'SGK trang 46–49', ready: true, perRound: 6,
      intro: [
        { picture: H('vuong', '#f4a261') + H('tron', '#4cc9f0'), text: 'Hình vuông, hình tròn', speak: 'Đây là hình vuông. Đây là hình tròn.' },
        { picture: H('tg', '#e63946') + H('cn', '#f72585'), text: 'Hình tam giác, hình chữ nhật', speak: 'Đây là hình tam giác. Đây là hình chữ nhật.' }
      ],
      questions: [
        pickShape('toan-b7-q1', 'Hình nào là hình tròn?', '', ['tg', 'tron', 'cn', 'vuong'], 'tron', 'Hình tròn tròn như cái đĩa, không có góc.',
          { twin: pickShape(null, 'Hình nào là hình tròn?', '', ['vuong', 'tg', 'tron'], 'tron', 'Hình tròn không có góc, giống mặt đồng hồ.') }),
        pickShape('toan-b7-q2', 'Hình nào là hình tam giác?', '', ['tron', 'vuong', 'tg', 'cn'], 'tg', 'Hình tam giác có ba cạnh, ba góc.',
          { twin: pickShape(null, 'Hình nào là hình tam giác?', '', ['tg', 'cn', 'tron'], 'tg', 'Hình tam giác có ba cạnh, giống biển báo.') }),
        pickShape('toan-b7-q3', 'Hình nào là hình vuông?', '', ['cn', 'tg', 'vuong', 'tron'], 'vuong', 'Hình vuông có bốn cạnh dài bằng nhau.',
          { twin: pickShape(null, 'Hình nào là hình vuông?', '', ['vuong', 'tron', 'tg'], 'vuong', 'Hình vuông có bốn cạnh bằng nhau.') }),
        pickShape('toan-b7-q4', 'Hình nào là hình chữ nhật?', '', ['vuong', 'cn', 'tron', 'tg'], 'cn', 'Hình chữ nhật dài, có hai cạnh dài và hai cạnh ngắn.',
          { twin: pickShape(null, 'Hình nào là hình chữ nhật?', '', ['tron', 'tg', 'cn'], 'cn', 'Hình chữ nhật có hai cạnh dài, hai cạnh ngắn.') }),
        pickShape('toan-b7-q5', 'Mặt đồng hồ có dạng hình gì?', '🕒', ['tron', 'vuong', 'tg'], 'tron', 'Mặt đồng hồ tròn, có dạng hình tròn.',
          { twin: pickShape(null, 'Biển báo này có dạng hình gì?', '⚠️', ['cn', 'tron', 'tg'], 'tg', 'Biển báo có ba cạnh, dạng hình tam giác.') }),
        n('toan-b7-q6', 'Có mấy hình tròn?', H('tron', '#e63946') + H('vuong', '#ffd60a') + H('tron', '#e63946') + H('tg', '#80b918') + H('tron', '#e63946'), 3, 'Đếm hình tròn màu đỏ: một, hai, ba.',
          { twin: n(null, 'Có mấy hình vuông?', H('vuong', '#ffd60a') + H('tron', '#e63946') + H('vuong', '#ffd60a') + H('vuong', '#ffd60a') + H('vuong', '#ffd60a'), 4, 'Đếm hình vuông màu vàng: một, hai, ba, bốn.') }),
        n('toan-b7-q7', 'Có mấy hình tam giác?', H('tg', '#80b918') + H('cn', '#4cc9f0') + H('tg', '#80b918') + '<br>' + H('tron', '#e63946') + H('tg', '#80b918'), 3, 'Đếm hình tam giác màu xanh lá: một, hai, ba.',
          { twin: n(null, 'Có mấy hình chữ nhật?', H('cn', '#4cc9f0') + H('tg', '#80b918') + '<br>' + H('cn', '#4cc9f0') + H('tron', '#e63946'), 2, 'Đếm hình chữ nhật màu xanh dương: một, hai.') }),
        pickShape('toan-b7-q8', 'Hình nào không phải hình vuông?', '', ['vuong', 'tron', 'vuong'], 'tron', 'Hình tròn không phải hình vuông.',
          { speak: 'Hình nào không phải là hình vuông?', twin: pickShape(null, 'Hình nào không phải hình tròn?', '', ['tron', 'tron', 'tg'], 'tg', 'Hình tam giác không phải hình tròn.', { speak: 'Hình nào không phải là hình tròn?' }) }),
        tf('toan-b7-q9', 'Đây là hình tam giác.', H('tg', '#e63946'), true, 'Hình có ba cạnh là hình tam giác. Đúng.',
          { speak: 'Đây là hình tam giác. Đúng hay sai?', twin: tf(null, 'Đây là hình vuông.', H('cn', '#4cc9f0'), false, 'Đây là hình chữ nhật, không phải hình vuông.', { speak: 'Đây là hình vuông. Đúng hay sai?' }) }),
        tf('toan-b7-q10', 'Đây là hình tròn.', H('vuong', '#80b918'), false, 'Đây là hình vuông, không phải hình tròn.',
          { speak: 'Đây là hình tròn. Đúng hay sai?', twin: tf(null, 'Đây là hình chữ nhật.', H('cn', '#f72585'), true, 'Hình có hai cạnh dài, hai cạnh ngắn là hình chữ nhật. Đúng.', { speak: 'Đây là hình chữ nhật. Đúng hay sai?' }) })
      ]
    },
    {
      id: 'toan-b8', title: 'Bài 8. Thực hành lắp ghép, xếp hình', sub: 'SGK trang 50–53', ready: true, perRound: 5,
      questions: [
        c('toan-b8-q1', 'Cắt hình vuông theo hai đường chéo được mấy tam giác?', H('vuong', '#e63946'), ['2', '3', '4'], '4', 'Bạn Việt cắt miếng bìa hình vuông thành bốn miếng tam giác.',
          { speak: 'Cắt hình vuông theo hai đường chéo thì được mấy hình tam giác?', twin: c(null, 'Cắt hình vuông theo một đường chéo được mấy tam giác?', H('vuong', '#80b918'), ['1', '2', '4'], '2', 'Cắt theo một đường chéo được hai hình tam giác.', { speak: 'Cắt hình vuông theo một đường chéo thì được mấy hình tam giác?' }) }),
        pickShape('toan-b8-q2', 'Ghép hai tam giác này được hình gì?', H('tg', '#80b918') + H('tg', '#80b918'), ['vuong', 'tron'], 'vuong', 'Hai miếng tam giác ghép lại được hình vuông.',
          { speak: 'Ghép hai miếng bìa tam giác từ một hình vuông thì được hình gì?', twin: pickShape(null, 'Ghép hai hình vuông cạnh nhau được hình gì?', H('vuong', '#ffd60a') + H('vuong', '#ffd60a'), ['cn', 'tron', 'tg'], 'cn', 'Hai hình vuông ghép cạnh nhau được hình chữ nhật.', { speak: 'Ghép hai hình vuông cạnh nhau thì được hình gì?' }) }),
        n('toan-b8-q3', 'Ngôi nhà có mấy hình tam giác?', H('tg', '#e63946') + '<br>' + H('vuong', '#ffd60a'), 1, 'Mái nhà là một hình tam giác.',
          { speak: 'Ngôi nhà ghép từ hình vuông và hình tam giác. Có mấy hình tam giác?', twin: n(null, 'Có mấy hình vuông?', H('tg', '#e63946') + '<br>' + H('vuong', '#4cc9f0') + H('vuong', '#4cc9f0'), 2, 'Có hai hình vuông màu xanh.', { speak: 'Hình ghép này có mấy hình vuông?' }) }),
        c('toan-b8-q4', 'Ghép mấy hình vuông để được hình này?', H('vuong', '#4cc9f0') + H('vuong', '#4cc9f0') + H('vuong', '#4cc9f0'), ['2', '3', '4'], '3', 'Đếm từng hình vuông: một, hai, ba.',
          { speak: 'Phải ghép mấy hình vuông để được hình này?', twin: c(null, 'Ghép mấy hình tam giác để được hình này?', H('tg', '#e63946') + H('tg', '#e63946'), ['1', '2', '3'], '2', 'Đếm: một, hai hình tam giác.', { speak: 'Phải ghép mấy hình tam giác để được hình này?' }) }),
        pickShape('toan-b8-q5', 'Hình nào dùng để làm bánh xe?', '🚗', ['vuong', 'tron', 'tg'], 'tron', 'Bánh xe có dạng hình tròn nên lăn được.',
          { speak: 'Khi xếp hình ô tô, con chọn hình nào làm bánh xe?', twin: pickShape(null, 'Hình nào dùng làm mái nhà?', '🏠', ['tron', 'tg', 'cn'], 'tg', 'Mái nhà thường xếp bằng hình tam giác.', { speak: 'Khi xếp hình ngôi nhà, con chọn hình nào làm mái nhà?' }) }),
        tf('toan-b8-q6', 'Hai hình chữ nhật ghép được hình vuông.', H('cn', '#ffd60a') + '<br>' + H('cn', '#ffd60a'), true, 'Hai miếng chữ nhật chồng lên nhau ghép được hình vuông. Đúng.',
          { speak: 'Hai miếng bìa hình chữ nhật này ghép lại được hình vuông. Đúng hay sai?', twin: tf(null, 'Hai hình tròn ghép được hình vuông.', H('tron', '#e63946') + H('tron', '#e63946'), false, 'Hình tròn không có cạnh thẳng nên không ghép được hình vuông.', { speak: 'Hai hình tròn ghép lại được hình vuông. Đúng hay sai?' }) }),
        n('toan-b8-q7', 'Có mấy miếng bìa?', H('vuong', '#4cc9f0') + H('tg', '#e63946') + H('tg', '#e63946') + '<br>' + H('cn', '#ffd60a') + H('cn', '#ffd60a'), 5, 'Một hình vuông, hai tam giác, hai chữ nhật. Tất cả năm miếng bìa.',
          { twin: n(null, 'Có mấy miếng bìa?', H('vuong', '#80b918') + H('tg', '#80b918') + H('tg', '#80b918'), 3, 'Một hình vuông và hai tam giác. Tất cả ba miếng bìa.') }),
        tf('toan-b8-q8', 'Hình mái nhà và thân nhà ghép thành ngôi nhà.', H('tg', '#e63946') + '<br>' + H('vuong', '#4cc9f0'), true, 'Tam giác làm mái, hình vuông làm thân nhà. Đúng.',
          { speak: 'Hình tam giác làm mái, hình vuông làm thân, ghép thành ngôi nhà. Đúng hay sai?', twin: tf(null, 'Hình này có 2 hình tròn.', H('tron', '#ffd60a') + H('vuong', '#4cc9f0') + H('tron', '#ffd60a'), true, 'Có hai hình tròn màu vàng. Đúng.', { speak: 'Hình này có hai hình tròn. Đúng hay sai?' }) })
      ]
    },
    {
      id: 'toan-b9', title: 'Bài 9. Luyện tập chung', sub: 'SGK trang 54–55', ready: true, perRound: 6,
      questions: [
        pickShape('toan-b9-q1', 'Bánh xe đạp có dạng hình gì?', '🛞', ['tron', 'vuong', 'tg'], 'tron', 'Bánh xe có dạng hình tròn.',
          { twin: pickShape(null, 'Cái đĩa có dạng hình gì?', '💿', ['cn', 'tron', 'tg'], 'tron', 'Cái đĩa có dạng hình tròn.') }),
        pickShape('toan-b9-q2', 'Bảng lớp có dạng hình gì?', '🧑‍🏫', ['cn', 'tron', 'tg'], 'cn', 'Bảng lớp dài, có dạng hình chữ nhật.',
          { speak: 'Cái bảng lớp học có dạng hình gì?', twin: pickShape(null, 'Bìa sách có dạng hình gì?', '📗', ['tron', 'cn', 'tg'], 'cn', 'Bìa sách có dạng hình chữ nhật.') }),
        pickShape('toan-b9-q3', 'Biển báo giao thông này có dạng hình gì?', '⚠️', ['tron', 'vuong', 'tg'], 'tg', 'Biển báo có ba cạnh, dạng hình tam giác.',
          { twin: pickShape(null, 'Cái ê ke có dạng hình gì?', '📐', ['tg', 'tron', 'vuong'], 'tg', 'Ê ke có ba cạnh, dạng hình tam giác.') }),
        pickShape('toan-b9-q4', 'Cái bánh pizza có dạng hình gì?', '🍕', ['vuong', 'tron', 'cn'], 'tron', 'Cái bánh pizza cả cái có dạng hình tròn.',
          { speak: 'Cái bánh pizza tròn có dạng hình gì?', twin: pickShape(null, 'Khung cửa sổ có dạng hình gì?', '🪟', ['vuong', 'tron', 'tg'], 'vuong', 'Khung cửa sổ có dạng hình vuông.') }),
        c('toan-b9-q5', 'Màu nào đặt vào dấu hỏi?', '🔴🟡🔵🔴🟡🔵❓🟡🔵', ['🔴', '🟡', '🔵'], '🔴', 'Cứ đỏ, vàng, xanh rồi lặp lại. Sau xanh là đỏ.',
          { speak: 'Đỏ, vàng, xanh, đỏ, vàng, xanh, dấu hỏi, vàng, xanh. Màu nào đặt vào dấu hỏi?', twin: c(null, 'Màu nào đặt vào dấu hỏi?', '🟢🟣🟢🟣🟢❓', ['🟢', '🟣'], '🟣', 'Xanh, tím lặp lại. Sau xanh là tím.', { speak: 'Xanh, tím, xanh, tím, xanh, dấu hỏi. Màu nào đặt vào dấu hỏi?' }) }),
        pickShape('toan-b9-q6', 'Hình nào đặt vào dấu hỏi?', H('tg', '#f72585') + H('tron', '#f72585') + H('vuong', '#f72585') + H('tg', '#f72585') + H('tron', '#f72585') + H('vuong', '#f72585') + ' ❓', ['tg', 'tron', 'vuong'], 'tg', 'Tam giác, tròn, vuông lặp lại. Sau vuông là tam giác.',
          { speak: 'Tam giác, tròn, vuông, tam giác, tròn, vuông, dấu hỏi. Hình nào đặt vào dấu hỏi?', twin: pickShape(null, 'Hình nào đặt vào dấu hỏi?', H('tron', '#80b918') + H('vuong', '#4cc9f0') + H('tron', '#80b918') + H('vuong', '#4cc9f0') + ' ❓', ['tg', 'tron', 'vuong'], 'tron', 'Tròn, vuông lặp lại. Sau vuông là tròn.', { speak: 'Tròn, vuông, tròn, vuông, dấu hỏi. Hình nào đặt vào dấu hỏi?' }) }),
        n('toan-b9-q7', 'Có mấy hình tam giác?', H('tg', '#ffd60a') + H('tg', '#e63946') + H('tg', '#ffd60a') + '<br>' + H('vuong', '#4cc9f0') + H('cn', '#80b918'), 3, 'Mái nhà có ba hình tam giác: hai vàng, một đỏ.',
          { twin: n(null, 'Có mấy hình tròn?', H('tron', '#ffd60a') + H('vuong', '#4cc9f0') + H('tron', '#ffd60a') + '<br>' + H('tg', '#e63946'), 2, 'Có hai hình tròn màu vàng.') }),
        tf('toan-b9-q8', 'Con tem có dạng hình vuông.', '✉️', true, 'Con tem có bốn cạnh bằng nhau, dạng hình vuông. Đúng.',
          { speak: 'Con tem có dạng hình vuông. Đúng hay sai?', twin: tf(null, 'Bánh xe có dạng hình tam giác.', '🛞', false, 'Bánh xe có dạng hình tròn, không phải tam giác.', { speak: 'Bánh xe có dạng hình tam giác. Đúng hay sai?' }) })
      ]
    },

    /* ===== Chủ đề 3: Phép cộng, phép trừ trong phạm vi 10 ===== */
    {
      id: 'toan-b10', title: 'Bài 10. Phép cộng trong phạm vi 10', sub: 'SGK trang 56–67', ready: true, perRound: 6,
      intro: [
        { picture: '🔴🔴🔴 🔵🔵', text: '3 + 2 = 5', speak: 'Gộp ba quả bóng và hai quả bóng được năm quả bóng. Ba cộng hai bằng năm.' },
        { picture: '🍊🍊🍊🍊 &nbsp;🍽️', text: '4 + 0 = 4', speak: 'Bốn cộng không bằng bốn. Số nào cộng với không cũng bằng chính số đó.' }
      ],
      questions: [
        calc('toan-b10-q1', 3, '+', 2, '🎈🎈🎈 &nbsp;🎈🎈', { twin: calc(null, 1, '+', 3, '🚕 &nbsp;🚗🚗🚗') }),
        calc('toan-b10-q2', 2, '+', 2, '🧸🧸 &nbsp;🧸🧸', { twin: calc(null, 4, '+', 1, '🦆🦆🦆🦆 &nbsp;🦆') }),
        calc('toan-b10-q3', 5, '+', 2, '🌷🌷🌷🌷🌷 &nbsp;🌷🌷', { twin: calc(null, 6, '+', 1, '🐟🐟🐟🐟🐟🐟 &nbsp;🐟') }),
        calc('toan-b10-q4', 4, '+', 3, '', { twin: calc(null, 3, '+', 3, '') }),
        calc('toan-b10-q5', 6, '+', 4, '', { twin: calc(null, 7, '+', 3, '') }),
        calc('toan-b10-q6', 4, '+', 0, '🍊🍊🍊🍊 &nbsp;🍽️', { twin: calc(null, 0, '+', 2, '🪹 &nbsp;🐦🐦') }),
        miss('toan-b10-q7', 3, '+', 2, '', { twin: miss(null, 2, '+', 2, '') }),
        miss('toan-b10-q8', 4, '+', 6, '', { twin: miss(null, 3, '+', 5, '') }),
        c('toan-b10-q9', 'Quả bóng nào có kết quả bằng 10?', '🎈', ['5 + 5', '5 + 3', '1 + 6'], '5 + 5', 'Năm cộng năm bằng mười.',
          { speak: 'Phép tính nào có kết quả bằng mười: năm cộng năm, năm cộng ba, hay một cộng sáu?', twin: c(null, 'Phép tính nào có kết quả bằng 10?', '🎈', ['3 + 6', '8 + 2', '1 + 7'], '8 + 2', 'Tám cộng hai bằng mười.', { speak: 'Phép tính nào có kết quả bằng mười: ba cộng sáu, tám cộng hai, hay một cộng bảy?' }) }),
        tf('toan-b10-q10', '6 + 2 = 2 + 6', '🍊🍊🍊🍊🍊🍊<br>🍏🍏', true, 'Đổi chỗ hai số trong phép cộng, kết quả không đổi. Đều bằng tám.',
          { speak: 'Sáu cộng hai bằng hai cộng sáu. Đúng hay sai?', twin: tf(null, '5 + 4 = 4 + 5', '🍊🍊🍊🍊🍊<br>🍏🍏🍏🍏', true, 'Đều bằng chín. Đúng.', { speak: 'Năm cộng bốn bằng bốn cộng năm. Đúng hay sai?' }) }),
        n('toan-b10-q11', '3 + 1 + 2 = ?', '🌹🌹🌹 &nbsp;🌹 &nbsp;🌹🌹', 6, 'Ba cộng một bằng bốn, bốn cộng hai bằng sáu.',
          { speak: 'Ba cộng một cộng hai bằng mấy?', twin: n(null, '1 + 2 + 2 = ?', '', 5, 'Một cộng hai bằng ba, ba cộng hai bằng năm.', { speak: 'Một cộng hai cộng hai bằng mấy?' }) }),
        c('toan-b10-q12', 'Thỏ 3 + 2 vào chuồng số mấy?', '🐰 3 + 2', ['4', '5', '6'], '5', 'Ba cộng hai bằng năm. Thỏ vào chuồng số năm.',
          { speak: 'Chú thỏ ghi ba cộng hai. Thỏ vào chuồng số mấy?', twin: c(null, 'Thỏ 6 + 3 vào chuồng số mấy?', '🐰 6 + 3', ['8', '9', '7'], '9', 'Sáu cộng ba bằng chín. Thỏ vào chuồng số chín.', { speak: 'Chú thỏ ghi sáu cộng ba. Thỏ vào chuồng số mấy?' }) })
      ]
    },
    {
      id: 'toan-b11', title: 'Bài 11. Phép trừ trong phạm vi 10', sub: 'SGK trang 68–79', ready: true, perRound: 6,
      intro: [
        { picture: '🍊🍊🍊🍊🍊<s>🍊</s>', text: '6 − 1 = 5', speak: 'Có sáu quả, bớt một quả, còn lại năm quả. Sáu trừ một bằng năm.' },
        { picture: '🐟🐟🐟', text: '3 − 3 = 0 &nbsp; 3 − 0 = 3', speak: 'Ba trừ ba bằng không. Ba trừ không bằng ba.' }
      ],
      questions: [
        calc('toan-b11-q1', 6, '-', 1, '🍊🍊🍊🍊🍊 ✋🍊', { twin: calc(null, 5, '-', 2, '🎈🎈🎈 💨🎈🎈') }),
        calc('toan-b11-q2', 7, '-', 2, '', { twin: calc(null, 8, '-', 5, '') }),
        calc('toan-b11-q3', 9, '-', 4, '', { twin: calc(null, 6, '-', 4, '') }),
        calc('toan-b11-q4', 9, '-', 3, '🌼🌼🌼 🌺🌺🌺🌺🌺🌺', { speak: 'Có chín bông hoa, ba bông màu vàng. Chín trừ ba bằng mấy?', twin: calc(null, 8, '-', 3, '🍎🍎🍎🍎🍎 🍏🍏🍏', { speak: 'Có tám quả táo, ba quả màu xanh. Tám trừ ba bằng mấy?' }) }),
        calc('toan-b11-q5', 10, '-', 2, '', { twin: calc(null, 10, '-', 8, '') }),
        calc('toan-b11-q6', 3, '-', 3, '🐟🐟🐟 🥅', { speak: 'Có ba con cá, vớt ra cả ba con. Ba trừ ba bằng mấy?', twin: calc(null, 3, '-', 0, '🐟🐟🐟', { speak: 'Có ba con cá, không vớt con nào. Ba trừ không bằng mấy?' }) }),
        calc('toan-b11-q7', 7, '-', 7, '', { twin: calc(null, 5, '-', 0, '') }),
        miss('toan-b11-q8', 7, '-', 5, '', { twin: miss(null, 3, '-', 3, '') }),
        c('toan-b11-q9', 'Thỏ nào có kết quả bằng 4?', '🐰🐰🐰', ['5 - 1', '7 - 2', '6 - 1'], '5 - 1', 'Năm trừ một bằng bốn.',
          { speak: 'Phép tính nào có kết quả bằng bốn: năm trừ một, bảy trừ hai, hay sáu trừ một?', twin: c(null, 'Thỏ nào có kết quả bằng 4?', '🐰🐰🐰', ['9 - 4', '8 - 4', '7 - 2'], '8 - 4', 'Tám trừ bốn bằng bốn.', { speak: 'Phép tính nào có kết quả bằng bốn: chín trừ bốn, tám trừ bốn, hay bảy trừ hai?' }) }),
        c('toan-b11-q10', 'Bông hoa nào có kết quả lớn hơn 3?', '🌻', ['7 - 2', '8 - 5', '4 - 4'], '7 - 2', 'Bảy trừ hai bằng năm, năm lớn hơn ba.',
          { speak: 'Phép tính nào có kết quả lớn hơn ba: bảy trừ hai, tám trừ năm, hay bốn trừ bốn?', twin: c(null, 'Bông hoa nào có kết quả lớn hơn 3?', '🌻', ['7 - 4', '4 - 0', '5 - 5'], '4 - 0', 'Bốn trừ không bằng bốn, bốn lớn hơn ba.', { speak: 'Phép tính nào có kết quả lớn hơn ba: bảy trừ bốn, bốn trừ không, hay năm trừ năm?' }) }),
        n('toan-b11-q11', '9 - 3 - 2 = ?', '🐟🐟🐟🐟🐟🐟🐟🐟🐟', 4, 'Chín trừ ba bằng sáu, sáu trừ hai bằng bốn.',
          { speak: 'Có chín con cá, vớt ra ba con, rồi vớt tiếp hai con. Chín trừ ba trừ hai bằng mấy?', twin: n(null, '10 - 5 - 2 = ?', '', 3, 'Mười trừ năm bằng năm, năm trừ hai bằng ba.', { speak: 'Mười trừ năm trừ hai bằng mấy?' }) }),
        tf('toan-b11-q12', '7 - 4 = 3', '', true, 'Bảy trừ bốn bằng ba. Đúng.',
          { speak: 'Bảy trừ bốn bằng ba. Đúng hay sai?', twin: tf(null, '6 - 2 = 3', '', false, 'Sáu trừ hai bằng bốn, không phải ba.', { speak: 'Sáu trừ hai bằng ba. Đúng hay sai?' }) })
      ]
    },
    {
      id: 'toan-b12', title: 'Bài 12. Bảng cộng, bảng trừ trong phạm vi 10', sub: 'SGK trang 80–85', ready: true, perRound: 6,
      intro: [
        { picture: '🌺🌼🌼🌼🌼🌼🌼', text: '1 + 6 = 7 &nbsp; 2 + 5 = 7 &nbsp; 3 + 4 = 7', speak: 'Một cộng sáu bằng bảy. Hai cộng năm bằng bảy. Ba cộng bốn bằng bảy.' },
        { picture: '🌸🌸🌸🌸🌸🌸🌸🌸', text: '8 − 1 = 7 &nbsp; 8 − 2 = 6 &nbsp; 8 − 3 = 5', speak: 'Tám trừ một bằng bảy. Tám trừ hai bằng sáu. Tám trừ ba bằng năm.' }
      ],
      questions: [
        calc('toan-b12-q1', 2, '+', 8, '', { twin: calc(null, 3, '+', 7, '') }),
        calc('toan-b12-q2', 4, '+', 5, '', { twin: calc(null, 6, '+', 3, '') }),
        calc('toan-b12-q3', 6, '+', 2, '', { twin: calc(null, 2, '+', 6, '') }),
        calc('toan-b12-q4', 6, '-', 3, '', { twin: calc(null, 6, '-', 5, '') }),
        calc('toan-b12-q5', 9, '-', 7, '', { twin: calc(null, 10, '-', 3, '') }),
        calc('toan-b12-q6', 7, '-', 4, '🔴🔴🔴🔴 🔵🔵🔵', { twin: calc(null, 4, '+', 3, '🔴🔴🔴🔴 🔵🔵🔵') }),
        c('toan-b12-q7', 'Chú ong 7 + 3 đậu cánh hoa số mấy?', '🐝 7 + 3', ['5', '6', '9', '10'], '10', 'Bảy cộng ba bằng mười.',
          { speak: 'Chú ong ghi bảy cộng ba. Chú ong đậu vào cánh hoa số mấy?', twin: c(null, 'Chú ong 3 + 3 đậu cánh hoa số mấy?', '🐝 3 + 3', ['5', '6', '9', '10'], '6', 'Ba cộng ba bằng sáu.', { speak: 'Chú ong ghi ba cộng ba. Chú ong đậu vào cánh hoa số mấy?' }) }),
        c('toan-b12-q8', 'Lá cờ nào có kết quả bằng 3?', '🏺', ['6 - 3', '6 - 1', '4 - 0'], '6 - 3', 'Sáu trừ ba bằng ba.',
          { speak: 'Phép tính nào có kết quả bằng ba: sáu trừ ba, sáu trừ một, hay bốn trừ không?', twin: c(null, 'Lá cờ nào có kết quả bằng 5?', '🏺', ['10 - 5', '7 - 3', '5 - 2'], '10 - 5', 'Mười trừ năm bằng năm.', { speak: 'Phép tính nào có kết quả bằng năm: mười trừ năm, bảy trừ ba, hay năm trừ hai?' }) }),
        n('toan-b12-q9', '5 + 4 - 4 = ?', '5 ➜ +4 ➜ ❓ ➜ −4 ➜ ❓', 5, 'Năm cộng bốn bằng chín, chín trừ bốn bằng năm.',
          { speak: 'Năm cộng bốn rồi trừ bốn thì bằng mấy?', twin: n(null, '8 - 2 + 2 = ?', '', 8, 'Tám trừ hai bằng sáu, sáu cộng hai bằng tám.', { speak: 'Tám trừ hai rồi cộng hai thì bằng mấy?' }) }),
        miss('toan-b12-q10', 5, '+', 3, '🚗🚗🚗🚗🚗 🚙🚙🚙', { twin: miss(null, 8, '-', 3, '🚗🚗🚗🚗🚗 🚙🚙🚙') })
      ]
    },
    {
      id: 'toan-b13', title: 'Bài 13. Luyện tập chung', sub: 'SGK trang 86–91', ready: true, perRound: 6,
      questions: [
        calc('toan-b13-q1', 8, '-', 3, '', { speak: 'Biết ba cộng năm bằng tám. Vậy tám trừ ba bằng mấy?', twin: calc(null, 10, '-', 8, '', { speak: 'Biết tám cộng hai bằng mười. Vậy mười trừ tám bằng mấy?' }) }),
        calc('toan-b13-q2', 5, '-', 0, '', { twin: calc(null, 5, '-', 5, '') }),
        calc('toan-b13-q3', 6, '+', 4, '●●●●●●○○○○', { twin: calc(null, 10, '-', 7, '●●●●●●●○○○') }),
        calc('toan-b13-q4', 4, '+', 6, '', { twin: calc(null, 9, '+', 0, '') }),
        miss('toan-b13-q5', 6, '+', 3, '', { speak: 'Chín gồm sáu và mấy?', twin: miss(null, 5, '+', 3, '', { speak: 'Tám gồm năm và mấy?' }) }),
        c('toan-b13-q6', 'Con ong nào có kết quả bằng 4?', '🐝', ['5 + 1', '4 - 0', '2 + 4'], '4 - 0', 'Bốn trừ không bằng bốn.',
          { speak: 'Phép tính nào có kết quả bằng bốn: năm cộng một, bốn trừ không, hay hai cộng bốn?', twin: c(null, 'Con ong nào có kết quả bằng 4?', '🐝', ['6 - 2', '3 + 3', '5 + 1'], '6 - 2', 'Sáu trừ hai bằng bốn.', { speak: 'Phép tính nào có kết quả bằng bốn: sáu trừ hai, ba cộng ba, hay năm cộng một?' }) }),
        miss('toan-b13-q7', 10, '-', 5, '🌺 5', { speak: 'Mười trừ mấy bằng năm?', twin: miss(null, 4, '+', 1, '🌺 5', { speak: 'Bốn cộng mấy bằng năm?' }) }),
        c('toan-b13-q8', 'Chọn dấu đúng', '9 &nbsp;❓&nbsp; 4 + 1', ['>', '<', '='], '>', 'Bốn cộng một bằng năm. Chín lớn hơn năm.',
          { keepOrder: true, speak: 'Chín và bốn cộng một. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '8 &nbsp;❓&nbsp; 10 - 2', ['>', '<', '='], '=', 'Mười trừ hai bằng tám. Tám bằng tám.', { keepOrder: true, speak: 'Tám và mười trừ hai. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b13-q9', 'Chọn dấu đúng', '7 &nbsp;❓&nbsp; 2 + 6', ['>', '<', '='], '<', 'Hai cộng sáu bằng tám. Bảy bé hơn tám.',
          { keepOrder: true, speak: 'Bảy và hai cộng sáu. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '3 + 4 &nbsp;❓&nbsp; 7', ['>', '<', '='], '=', 'Ba cộng bốn bằng bảy.', { keepOrder: true, speak: 'Ba cộng bốn và bảy. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        n('toan-b13-q10', 'Có tất cả mấy bông hoa?', '🌺🌺🌺🌺<br>🌼🌼🌼🌼🌼🌼', 10, 'Bốn bông đỏ cộng sáu bông xanh bằng mười bông.',
          { speak: 'Có bốn bông hoa đỏ và sáu bông hoa xanh. Có tất cả mấy bông hoa?', twin: n(null, 'Có tất cả mấy bạn?', '🧒🧒🧒🧒 🧒🧒🧒🧒', 8, 'Bốn bạn và bốn bạn là tám bạn.', { speak: 'Bên trái có bốn bạn, bên phải có bốn bạn. Có tất cả mấy bạn?' }) }),
        n('toan-b13-q11', 'Còn lại mấy xe buýt?', '🚌🚌🚌🚌🚌🚌🚌🚌<br>3 xe đi ra', 5, 'Tám xe, đi ra ba xe, còn năm xe.',
          { speak: 'Bến xe có tám xe buýt, ba xe đi ra. Còn lại mấy xe buýt?', twin: n(null, 'Còn lại mấy quả bưởi?', '🍈🍈🍈🍈🍈🍈🍈🍈<br>2 quả rụng', 6, 'Tám quả, rụng hai quả, còn sáu quả trên cây.', { speak: 'Trên cây có tám quả bưởi, rụng hai quả. Còn lại mấy quả?' }) })
      ]
    },

    /* ===== Chủ đề 4: Làm quen với một số hình khối ===== */
    {
      id: 'toan-b14', title: 'Bài 14. Khối lập phương, khối hộp chữ nhật', sub: 'SGK trang 92–95', ready: true, perRound: 6,
      intro: [
        { picture: KHOI('klp', '#e63946') + ' 🎲🎁', text: 'Khối lập phương', speak: 'Đây là khối lập phương. Con xúc xắc, hộp quà có dạng khối lập phương.' },
        { picture: KHOI('hcn', '#4cc9f0') + ' 🐠📦', text: 'Khối hộp chữ nhật', speak: 'Đây là khối hộp chữ nhật. Bể cá, cái loa có dạng khối hộp chữ nhật.' }
      ],
      questions: [
        pickKhoi('toan-b14-q1', 'Hình nào là khối lập phương?', '', ['klp', 'hcnd', 'tru'], 0, 'Khối lập phương có các mặt đều là hình vuông, giống con xúc xắc.',
          { twin: pickKhoi(null, 'Hình nào là khối lập phương?', '', ['tru', 'hcn', 'klp'], 2, 'Khối lập phương giống con xúc xắc.') }),
        pickKhoi('toan-b14-q2', 'Hình nào là khối hộp chữ nhật?', '', ['tru', 'hcn', 'klp'], 1, 'Khối hộp chữ nhật dài, giống bể cá.',
          { twin: pickKhoi(null, 'Hình nào là khối hộp chữ nhật?', '', ['hcnd', 'tru', 'klp'], 0, 'Khối hộp chữ nhật cao và dài, giống cái loa.') }),
        pickKhoi('toan-b14-q3', 'Con xúc xắc có dạng khối gì?', '🎲', ['klp', 'hcn'], 0, 'Con xúc xắc có dạng khối lập phương.',
          { twin: pickKhoi(null, 'Khối ru-bích có dạng khối gì?', '🧊', ['hcn', 'klp'], 1, 'Khối ru-bích có dạng khối lập phương.') }),
        pickKhoi('toan-b14-q4', 'Hộp bánh dài có dạng khối gì?', '🍪📦', ['klp', 'hcn'], 1, 'Hộp bánh dài có dạng khối hộp chữ nhật.',
          { twin: pickKhoi(null, 'Bể cá có dạng khối gì?', '🐠', ['hcn', 'klp'], 0, 'Bể cá có dạng khối hộp chữ nhật.') }),
        n('toan-b14-q5', 'Có mấy khối lập phương?', KHOI('klp', '#ffd60a') + KHOI('hcn', '#e63946') + KHOI('klp', '#ffd60a') + KHOI('klp', '#ffd60a'), 3, 'Đếm khối lập phương màu vàng: một, hai, ba.',
          { twin: n(null, 'Có mấy khối hộp chữ nhật?', KHOI('hcn', '#e63946') + KHOI('klp', '#ffd60a') + KHOI('hcn', '#e63946'), 2, 'Đếm khối hộp chữ nhật màu đỏ: một, hai.') }),
        c('toan-b14-q6', 'Khối nào đặt vào dấu hỏi?', '🟥🟨🟦🟥🟨🟦❓🟨🟦', ['🟥', '🟨', '🟦'], '🟥', 'Đỏ, vàng, xanh lặp lại. Dấu hỏi là khối màu đỏ.',
          { speak: 'Đỏ, vàng, xanh, đỏ, vàng, xanh, dấu hỏi, vàng, xanh. Khối nào đặt vào dấu hỏi?', twin: c(null, 'Khối nào đặt vào dấu hỏi?', '🟩🟧🟩🟧🟩❓', ['🟩', '🟧'], '🟧', 'Xanh, cam lặp lại. Dấu hỏi là khối màu cam.', { speak: 'Xanh, cam, xanh, cam, xanh, dấu hỏi. Khối nào đặt vào dấu hỏi?' }) }),
        tf('toan-b14-q7', 'Đây là khối lập phương.', KHOI('klp', '#f72585'), true, 'Đúng, đây là khối lập phương.',
          { speak: 'Đây là khối lập phương. Đúng hay sai?', twin: tf(null, 'Đây là khối lập phương.', KHOI('hcn', '#4cc9f0'), false, 'Đây là khối hộp chữ nhật, không phải khối lập phương.', { speak: 'Đây là khối lập phương. Đúng hay sai?' }) }),
        tf('toan-b14-q8', 'Hộp quà vuông có dạng khối lập phương.', '🎁', true, 'Hộp quà vuông có dạng khối lập phương. Đúng.',
          { speak: 'Hộp quà vuông có dạng khối lập phương. Đúng hay sai?', twin: tf(null, 'Bể cá có dạng khối lập phương.', '🐠', false, 'Bể cá dài, có dạng khối hộp chữ nhật.', { speak: 'Bể cá dài có dạng khối lập phương. Đúng hay sai?' }) })
      ]
    },
    {
      id: 'toan-b15', title: 'Bài 15. Vị trí, định hướng trong không gian', sub: 'SGK trang 96–99', ready: false, perRound: 6,
      intro: [
        { picture: '🥕🐇🐰🐇', text: 'Trước – sau, ở giữa', speak: 'Thỏ nâu ở trước. Thỏ xám ở sau. Thỏ khoang ở giữa.' },
        { picture: '🪆<br>🪑<br>🐱', text: 'Trên – dưới', speak: 'Búp bê ở trên bàn. Con mèo ở dưới bàn.' }
      ],
      questions: [
        c('toan-b15-q1', 'Đèn trên cùng màu gì?', '🔴<br>🟡<br>🟢', ['🔴', '🟡', '🟢'], '🔴', 'Đèn trên cùng màu đỏ.',
          { speak: 'Đèn giao thông: đèn trên cùng màu gì?', twin: c(null, 'Đèn dưới cùng màu gì?', '🔴<br>🟡<br>🟢', ['🔴', '🟡', '🟢'], '🟢', 'Đèn dưới cùng màu xanh.', { speak: 'Đèn giao thông: đèn dưới cùng màu gì?' }) }),
        c('toan-b15-q2', 'Đèn ở giữa màu gì?', '🔴<br>🟡<br>🟢', ['🔴', '🟡', '🟢'], '🟡', 'Đèn ở giữa màu vàng.',
          { speak: 'Đèn giao thông: đèn ở giữa màu gì?', twin: c(null, 'Quả nào ở giữa?', '🍎🍌🍇', ['🍎', '🍌', '🍇'], '🍌', 'Quả chuối ở giữa quả táo và chùm nho.', { speak: 'Quả táo, quả chuối, chùm nho. Quả nào ở giữa?' }) }),
        c('toan-b15-q3', 'Toa nào ở giữa toa 1 và toa 3?', '🚂 1 &nbsp;2 &nbsp;3 &nbsp;4', ['2', '4'], '2', 'Toa số hai ở giữa toa một và toa ba.',
          { speak: 'Đoàn tàu có toa một, hai, ba, bốn. Toa nào ở giữa toa một và toa ba?', twin: c(null, 'Toa nào ở sau toa 3?', '🚂 1 &nbsp;2 &nbsp;3 &nbsp;4', ['2', '4'], '4', 'Toa số bốn ở sau toa ba.', { speak: 'Đoàn tàu có toa một, hai, ba, bốn. Toa nào ở sau toa ba?' }) }),
        c('toan-b15-q4', 'Con gì ở dưới bàn?', '🧸<br>🟫🟫🟫<br>🐱', ['🧸', '🐱'], '🐱', 'Con mèo ở dưới bàn, búp bê ở trên bàn.',
          { speak: 'Búp bê và con mèo, con gì ở dưới bàn?', twin: c(null, 'Cái gì ở trên bàn?', '🎂<br>🟫🟫🟫<br>🐶', ['🎂', '🐶'], '🎂', 'Cái bánh ở trên bàn, con chó ở dưới bàn.', { speak: 'Cái bánh và con chó, cái gì ở trên bàn?' }) }),
        c('toan-b15-q5', 'Bên phải là con gì?', '🐰 &nbsp; 🐢', ['🐰', '🐢'], '🐢', 'Bên phải là rùa, bên trái là thỏ.',
          { speak: 'Thỏ và rùa đứng cạnh nhau. Bên phải là con gì?', twin: c(null, 'Bên trái là con gì?', '🐱 &nbsp; 🐶', ['🐱', '🐶'], '🐱', 'Bên trái là mèo, bên phải là chó.', { speak: 'Mèo và chó đứng cạnh nhau. Bên trái là con gì?' }) }),
        pickShape('toan-b15-q6', 'Hình nào ở giữa hình tròn và hình tam giác?', H('tron', '#e63946') + H('vuong', '#ffd60a') + H('tg', '#4cc9f0'), ['tron', 'vuong', 'tg'], 'vuong', 'Hình vuông màu vàng ở giữa hình tròn và hình tam giác.',
          { twin: pickShape(null, 'Hình thứ nhất từ trái sang là hình gì?', H('tg', '#80b918') + H('vuong', '#ffd60a') + H('tron', '#f4a261'), ['tg', 'vuong', 'tron'], 'tg', 'Từ trái sang, hình thứ nhất là hình tam giác.', { speak: 'Từ trái sang phải, hình thứ nhất là hình gì?' }) }),
        n('toan-b15-q7', 'Hàng trên có mấy viên gạch?', '🧱🧱<br>🧱🧱🧱<br>🧱🧱🧱🧱', 2, 'Hàng trên cùng có hai viên gạch.',
          { speak: 'Các viên gạch xếp thành ba hàng. Hàng trên cùng có mấy viên gạch?', twin: n(null, 'Hàng dưới có mấy viên gạch?', '🧱🧱<br>🧱🧱🧱<br>🧱🧱🧱🧱', 4, 'Hàng dưới cùng có bốn viên gạch.', { speak: 'Hàng dưới cùng có mấy viên gạch?' }) }),
        n('toan-b15-q8', 'Có tất cả mấy bạn?', 'Hàng sau: 🧒🧒🧒🧒🧒<br>Hàng trước: 🧒🧒🧒', 8, 'Hàng trước ba bạn, hàng sau năm bạn. Ba cộng năm bằng tám.',
          { speak: 'Hàng trước có ba bạn, hàng sau có năm bạn. Có tất cả mấy bạn?', twin: n(null, 'Hàng trước có mấy bạn?', 'Hàng sau: 🧒🧒🧒🧒<br>Hàng trước: 🧒🧒', 2, 'Hàng trước có hai bạn.', { speak: 'Hàng trước có mấy bạn?' }) })
      ]
    },
    {
      id: 'toan-b16', title: 'Bài 16. Luyện tập chung', sub: 'SGK trang 100–101', ready: false, perRound: 6,
      questions: [
        pickKhoi('toan-b16-q1', 'Hình nào là khối lập phương?', '', ['tru', 'hcnd', 'klp', 'hcn'], 2, 'Khối lập phương có các mặt đều vuông.',
          { twin: pickKhoi(null, 'Hình nào là khối hộp chữ nhật?', '', ['klp', 'tru', 'hcn'], 2, 'Khối hộp chữ nhật dài hơn khối lập phương.') }),
        pickKhoi('toan-b16-q2', 'Hình nào không phải khối lập phương?', '', ['klp', 'hcn', 'klp'], 1, 'Khối hộp chữ nhật không phải khối lập phương.',
          { twin: pickKhoi(null, 'Hình nào không phải khối hộp chữ nhật?', '', ['hcn', 'tru', 'hcnd'], 1, 'Khối trụ tròn, không phải khối hộp chữ nhật.') }),
        c('toan-b16-q3', 'Xúc xắc có mấy mặt?', '🎲', ['4', '6', '8'], '6', 'Con xúc xắc là khối lập phương, có sáu mặt: trước, sau, trên, dưới, trái, phải.',
          { speak: 'Con xúc xắc có mấy mặt?', twin: c(null, 'Mặt này có mấy chấm?', '⚫ &nbsp;⚫<br>⚫<br>⚫ &nbsp;⚫', ['4', '5', '6'], '5', 'Đếm: một, hai, ba, bốn, năm chấm.', { speak: 'Mặt xúc xắc này có mấy chấm?' }) }),
        n('toan-b16-q4', 'Ghép mấy khối lập phương nhỏ thành khối lớn?', '🧊🧊🧊🧊<br>🧊🧊🧊🧊', 8, 'Dùng tám khối lập phương nhỏ xếp được một khối lập phương lớn.',
          { speak: 'Bạn xếp một khối lập phương lớn từ các khối nhỏ như hình. Có mấy khối nhỏ?', twin: n(null, 'Có mấy khối lập phương nhỏ?', '🧊🧊🧊<br>🧊🧊🧊', 6, 'Hai hàng, mỗi hàng ba khối. Có sáu khối.') }),
        tf('toan-b16-q5', 'Hai hình có số khối bằng nhau.', '🧊🧊🧊🧊<br>🧊🧊🧊🧊 &nbsp;|&nbsp; 🧊🧊🧊🧊🧊🧊🧊🧊', true, 'Bên trái tám khối, bên phải tám khối. Bằng nhau. Đúng.',
          { speak: 'Hai hình có số khối lập phương nhỏ bằng nhau. Đúng hay sai?', twin: tf(null, 'Hai hình có số khối bằng nhau.', '🧊🧊🧊 &nbsp;|&nbsp; 🧊🧊🧊🧊🧊', false, 'Bên trái ba khối, bên phải năm khối. Không bằng nhau.', { speak: 'Hai hình có số khối bằng nhau. Đúng hay sai?' }) }),
        c('toan-b16-q6', 'Bên trái là khối gì?', KHOI('klp', '#e63946') + ' ' + KHOI('hcn', '#80b918'), ['Khối lập phương', 'Khối hộp chữ nhật'], 'Khối lập phương', 'Bên trái là khối lập phương màu đỏ.',
          { speak: 'Bên trái là khối lập phương hay khối hộp chữ nhật?', twin: c(null, 'Bên phải là khối gì?', KHOI('klp', '#e63946') + ' ' + KHOI('hcn', '#80b918'), ['Khối lập phương', 'Khối hộp chữ nhật'], 'Khối hộp chữ nhật', 'Bên phải là khối hộp chữ nhật màu xanh.', { speak: 'Bên phải là khối lập phương hay khối hộp chữ nhật?' }) }),
        c('toan-b16-q7', 'Con gì ở giữa?', '🐇🐢🐿️', ['🐇', '🐢', '🐿️'], '🐢', 'Con rùa ở giữa con thỏ và con sóc.',
          { speak: 'Thỏ, rùa, sóc xếp hàng. Con gì ở giữa?', twin: c(null, 'Con gì ở đầu tiên bên trái?', '🐥🐶🐱', ['🐥', '🐶', '🐱'], '🐥', 'Bên trái đầu tiên là chú gà con.', { speak: 'Gà con, chó, mèo xếp hàng. Con gì ở đầu tiên bên trái?' }) }),
        n('toan-b16-q8', 'Có mấy khối hộp chữ nhật?', KHOI('hcn', '#e63946') + KHOI('hcn', '#e63946') + KHOI('klp', '#ffd60a') + '<br>' + KHOI('hcn', '#e63946') + KHOI('klp', '#4cc9f0'), 3, 'Đếm khối hộp chữ nhật màu đỏ: một, hai, ba.',
          { twin: n(null, 'Có mấy khối lập phương?', KHOI('klp', '#ffd60a') + KHOI('hcn', '#e63946') + KHOI('klp', '#4cc9f0') + '<br>' + KHOI('klp', '#ffd60a'), 3, 'Đếm khối lập phương: một, hai, ba.') })
      ]
    },

    /* ===== Chủ đề 5: Ôn tập học kì 1 ===== */
    {
      id: 'toan-b17', title: 'Bài 17. Ôn tập các số trong phạm vi 10', sub: 'SGK trang 102–105', ready: false, perRound: 6,
      questions: [
        n('toan-b17-q1', 'Bể có mấy con cá?', '🐠🐠🐠🐠🐠🐠<br>🐠🐠🐠', 9, 'Sáu con hàng trên, ba con hàng dưới. Có chín con cá.',
          { twin: n(null, 'Bể có mấy con cá?', '🐟🐟🐟🐟🐟<br>🐟🐟', 7, 'Năm con và hai con. Có bảy con cá.') }),
        c('toan-b17-q2', 'Bể này có mấy con cá?', '🫙', ['0', '1', '10'], '0', 'Bể trống, không có con cá nào.',
          { twin: c(null, 'Bể này có mấy con cá?', '🐡', ['0', '1', '2'], '1', 'Chỉ có một con cá.') }),
        n('toan-b17-q3', 'Có mấy con chim?', '🐦🐦🐦🐦<br>🐦🐦🐦🐦', 8, 'Bốn con và bốn con. Có tám con chim.',
          { twin: n(null, 'Có mấy con thỏ?', '🐇🐇🐇🐇🐇🐇', 6, 'Đếm từ một đến sáu. Có sáu con thỏ.') }),
        c('toan-b17-q4', 'Chọn dấu đúng', '9 &nbsp;❓&nbsp; 9 - 1', ['>', '<', '='], '>', 'Chín trừ một bằng tám. Chín lớn hơn tám.',
          { keepOrder: true, speak: 'Chín và chín trừ một. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '10 &nbsp;❓&nbsp; 8 + 2', ['>', '<', '='], '=', 'Tám cộng hai bằng mười.', { keepOrder: true, speak: 'Mười và tám cộng hai. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b17-q5', 'Chọn dấu đúng', '5 + 1 &nbsp;❓&nbsp; 8', ['>', '<', '='], '<', 'Năm cộng một bằng sáu. Sáu bé hơn tám.',
          { keepOrder: true, speak: 'Năm cộng một và tám. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '3 + 0 &nbsp;❓&nbsp; 2', ['>', '<', '='], '>', 'Ba cộng không bằng ba. Ba lớn hơn hai.', { keepOrder: true, speak: 'Ba cộng không và hai. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        c('toan-b17-q6', 'Số nào lớn nhất?', '6 &nbsp;8 &nbsp;5 &nbsp;7', ['6', '8', '5', '7'], '8', 'Trong các số sáu, tám, năm, bảy, số tám lớn nhất.',
          { speak: 'Trong các số sáu, tám, năm, bảy, số nào lớn nhất?', twin: c(null, 'Số nào bé nhất?', '6 &nbsp;8 &nbsp;5 &nbsp;7', ['6', '8', '5', '7'], '5', 'Số năm bé nhất.', { speak: 'Trong các số sáu, tám, năm, bảy, số nào bé nhất?' }) }),
        c('toan-b17-q7', 'Số nào lớn hơn 5 và bé hơn 7?', '', ['6', '8', '4'], '6', 'Sáu lớn hơn năm và bé hơn bảy.',
          { speak: 'Số nào vừa lớn hơn năm, vừa bé hơn bảy?', twin: c(null, 'Số nào lớn hơn 7 và bé hơn 9?', '', ['6', '8', '10'], '8', 'Tám lớn hơn bảy và bé hơn chín.', { speak: 'Số nào vừa lớn hơn bảy, vừa bé hơn chín?' }) }),
        c('toan-b17-q8', 'Số nào còn thiếu?', '1 &nbsp;❓ &nbsp;3 &nbsp;4 &nbsp;5', ['2', '6', '0'], '2', 'Một, hai, ba. Số còn thiếu là hai.',
          { speak: 'Một, ..., ba, bốn, năm. Số nào còn thiếu?', twin: c(null, 'Số nào còn thiếu?', '7 &nbsp;❓ &nbsp;9 &nbsp;10', ['6', '8', '5'], '8', 'Bảy, tám, chín. Số còn thiếu là tám.', { speak: 'Bảy, ..., chín, mười. Số nào còn thiếu?' }) }),
        c('toan-b17-q9', 'Rùa đỏ chen vào giữa. Rùa nâu đi thứ mấy?', '🐢🟢 🐢🔴 🐢🟡 🐢🟤', ['2', '3', '4'], '4', 'Xanh thứ nhất, đỏ thứ hai, vàng thứ ba, nâu thứ tư.',
          { speak: 'Rùa xanh đi thứ nhất, rùa vàng thứ hai, rùa nâu thứ ba. Rùa đỏ chen vào giữa rùa xanh và rùa vàng. Rùa nâu đi thứ mấy?', twin: c(null, 'Bạn đứng thứ mấy từ trái sang?', '🧒🧒👧🧒', ['2', '3', '4'], '3', 'Đếm từ trái sang: một, hai, ba.', { speak: 'Bạn gái đứng thứ mấy tính từ trái sang?' }) }),
        c('toan-b17-q10', '3 thỏ vào 2 chuồng, chuồng A nhiều hơn. Chuồng A mấy con?', '🐰🐰🐰 &nbsp;🏠A 🏠B', ['1', '2', '3'], '2', 'Ba gồm hai và một. Chuồng A nhiều hơn nên có hai con, chuồng B một con.',
          { speak: 'Ba con thỏ chạy vào hai chuồng A và B. Chuồng A nhiều thỏ hơn chuồng B. Chuồng A có mấy con?', twin: c(null, '4 quả chia 2 đĩa bằng nhau. Mỗi đĩa mấy quả?', '🍎🍎🍎🍎', ['1', '2', '3'], '2', 'Bốn gồm hai và hai. Mỗi đĩa hai quả.', { speak: 'Bốn quả táo chia vào hai đĩa bằng nhau. Mỗi đĩa mấy quả?' }) })
      ]
    },
    {
      id: 'toan-b18', title: 'Bài 18. Ôn tập phép cộng, phép trừ trong phạm vi 10', sub: 'SGK trang 106–109', ready: false, perRound: 6,
      questions: [
        calc('toan-b18-q1', 3, '+', 6, '', { twin: calc(null, 2, '+', 7, '') }),
        calc('toan-b18-q2', 4, '+', 5, '', { twin: calc(null, 5, '+', 2, '') }),
        calc('toan-b18-q3', 10, '-', 4, '', { twin: calc(null, 9, '-', 6, '') }),
        calc('toan-b18-q4', 8, '-', 0, '', { twin: calc(null, 6, '-', 3, '') }),
        n('toan-b18-q5', '5 + 3 - 4 = ?', '5 ➜ +3 ➜ ❓ ➜ −4 ➜ ❓', 4, 'Năm cộng ba bằng tám, tám trừ bốn bằng bốn.',
          { speak: 'Năm cộng ba rồi trừ bốn thì bằng mấy?', twin: n(null, '4 + 6 = ?', '', 10, 'Bốn cộng sáu bằng mười.', { speak: 'Bốn cộng sáu bằng mấy?' }) }),
        c('toan-b18-q6', 'Bông hoa nào có kết quả bằng 5?', '🌸', ['4 + 1', '2 + 4', '8 - 2'], '4 + 1', 'Bốn cộng một bằng năm.',
          { speak: 'Phép tính nào có kết quả bằng năm: bốn cộng một, hai cộng bốn, hay tám trừ hai?', twin: c(null, 'Bông hoa nào có kết quả bằng 5?', '🌸', ['10 - 6', '5 - 0', '7 - 4'], '5 - 0', 'Năm trừ không bằng năm.', { speak: 'Phép tính nào có kết quả bằng năm: mười trừ sáu, năm trừ không, hay bảy trừ bốn?' }) }),
        c('toan-b18-q7', 'Chọn dấu đúng', '5 + 4 &nbsp;❓&nbsp; 9', ['>', '<', '='], '=', 'Năm cộng bốn bằng chín.',
          { keepOrder: true, speak: 'Năm cộng bốn và chín. Chọn dấu lớn hơn, bé hơn, hay bằng.', twin: c(null, 'Chọn dấu đúng', '3 &nbsp;❓&nbsp; 9 - 7', ['>', '<', '='], '>', 'Chín trừ bảy bằng hai. Ba lớn hơn hai.', { keepOrder: true, speak: 'Ba và chín trừ bảy. Chọn dấu lớn hơn, bé hơn, hay bằng.' }) }),
        tf('toan-b18-q8', '2 + 7 = 9', '', true, 'Hai cộng bảy bằng chín. Đúng.',
          { speak: 'Hai cộng bảy bằng chín. Đúng hay sai?', twin: tf(null, '9 - 2 = 6', '', false, 'Chín trừ hai bằng bảy, không phải sáu.', { speak: 'Chín trừ hai bằng sáu. Đúng hay sai?' }) }),
        n('toan-b18-q9', 'Còn mấy bóng đèn sáng?', '💡💡💡💡💡💡💡<br>3 bóng tắt', 4, 'Bảy bóng, tắt ba bóng, còn bốn bóng sáng. Bảy trừ ba bằng bốn.',
          { speak: 'Có bảy bóng đèn, ba bóng tắt. Còn mấy bóng đèn sáng?', twin: n(null, 'Có tất cả mấy bạn?', '🧒🧒🧒🧒 &nbsp;🧒🧒', 6, 'Bốn bạn nhảy dây và hai bạn chạy tới. Bốn cộng hai bằng sáu.', { speak: 'Bốn bạn đang nhảy dây, hai bạn chạy tới. Có tất cả mấy bạn?' }) }),
        c('toan-b18-q10', 'Toa tàu nào có kết quả bằng 2?', '🚂', ['10 - 8', '6 - 1', '4 + 2'], '10 - 8', 'Mười trừ tám bằng hai.',
          { speak: 'Toa nào có kết quả bằng hai: mười trừ tám, sáu trừ một, hay bốn cộng hai?', twin: c(null, 'Toa tàu nào có kết quả bằng 6?', '🚂', ['9 - 3', '3 - 0', '2 + 3'], '9 - 3', 'Chín trừ ba bằng sáu.', { speak: 'Toa nào có kết quả bằng sáu: chín trừ ba, ba trừ không, hay hai cộng ba?' }) })
      ]
    },
    {
      id: 'toan-b19', title: 'Bài 19. Ôn tập hình học', sub: 'SGK trang 110–111', ready: false, perRound: 6,
      questions: [
        pickShape('toan-b19-q1', 'Hình nào là hình vuông?', '', ['tron', 'vuong', 'cn', 'tg'], 'vuong', 'Hình vuông có bốn cạnh bằng nhau.',
          { twin: pickShape(null, 'Hình nào là hình tròn?', '', ['vuong', 'tg', 'tron', 'cn'], 'tron', 'Hình tròn không có góc.') }),
        pickShape('toan-b19-q2', 'Hình nào là hình tam giác?', '', ['cn', 'tron', 'tg'], 'tg', 'Hình tam giác có ba cạnh.',
          { twin: pickShape(null, 'Hình nào là hình chữ nhật?', '', ['tg', 'cn', 'vuong'], 'cn', 'Hình chữ nhật có hai cạnh dài, hai cạnh ngắn.') }),
        pickKhoi('toan-b19-q3', 'Hình nào là khối lập phương?', '', ['hcn', 'klp', 'tru'], 1, 'Khối lập phương có các mặt đều vuông.',
          { twin: pickKhoi(null, 'Hình nào là khối hộp chữ nhật?', '', ['klp', 'tru', 'hcn'], 2, 'Khối hộp chữ nhật dài như hộp bánh.') }),
        pickShape('toan-b19-q4', 'Hình nào đặt vào dấu hỏi?', H('tron', '#80b918') + H('tg', '#4cc9f0') + H('vuong', '#e63946') + H('tron', '#80b918') + H('tg', '#4cc9f0') + H('vuong', '#e63946') + H('tron', '#80b918') + ' ❓', ['tron', 'tg', 'vuong'], 'tg', 'Tròn, tam giác, vuông lặp lại. Sau tròn là tam giác.',
          { speak: 'Tròn, tam giác, vuông, tròn, tam giác, vuông, tròn, dấu hỏi. Hình nào đặt vào dấu hỏi?', twin: pickShape(null, 'Hình nào đặt vào dấu hỏi?', H('vuong', '#e63946') + H('tron', '#80b918') + H('vuong', '#e63946') + H('tron', '#80b918') + ' ❓', ['tron', 'vuong', 'tg'], 'vuong', 'Vuông, tròn lặp lại. Sau tròn là vuông.', { speak: 'Vuông, tròn, vuông, tròn, dấu hỏi. Hình nào đặt vào dấu hỏi?' }) }),
        n('toan-b19-q5', 'Có mấy hình tròn?', H('tron', '#ffd60a') + H('vuong', '#80b918') + H('tron', '#80b918') + '<br>' + H('tg', '#e63946') + H('cn', '#e63946'), 2, 'Có hai hình tròn: một vàng, một xanh.',
          { twin: n(null, 'Có mấy hình tam giác?', H('tg', '#e63946') + H('tg', '#80b918') + H('tron', '#ffd60a') + '<br>' + H('tg', '#80b918'), 3, 'Có ba hình tam giác.') }),
        c('toan-b19-q6', 'Ghép mấy hình tam giác để được hình này?', H('tg', '#80b918') + H('tg', '#80b918') + H('tg', '#80b918') + H('tg', '#80b918'), ['2', '3', '4'], '4', 'Đếm: một, hai, ba, bốn hình tam giác.',
          { speak: 'Từ các hình tam giác như nhau, bạn ghép thành hình mới. Có mấy hình tam giác?', twin: c(null, 'Có mấy hình tam giác?', H('tg', '#80b918') + H('tg', '#80b918'), ['1', '2', '3'], '2', 'Có hai hình tam giác.') }),
        tf('toan-b19-q7', 'Đây là khối hộp chữ nhật.', KHOI('hcn', '#f4a261'), true, 'Đúng, đây là khối hộp chữ nhật.',
          { speak: 'Đây là khối hộp chữ nhật. Đúng hay sai?', twin: tf(null, 'Đây là hình tròn.', H('tg', '#80b918'), false, 'Đây là hình tam giác.', { speak: 'Đây là hình tròn. Đúng hay sai?' }) }),
        tf('toan-b19-q8', 'Đây là hình vuông.', H('vuong', '#80b918'), true, 'Đúng, đây là hình vuông.',
          { speak: 'Đây là hình vuông. Đúng hay sai?', twin: tf(null, 'Đây là khối lập phương.', KHOI('tru', '#e63946'), false, 'Đây không phải khối lập phương.', { speak: 'Đây là khối lập phương. Đúng hay sai?' }) })
      ]
    },
    {
      id: 'toan-b20', title: 'Bài 20. Ôn tập chung', sub: 'SGK trang 112–113', ready: false, perRound: 6,
      questions: [
        n('toan-b20-q1', 'Có mấy bông hoa?', '🌼🌺🌼🌸<br>🌸🌼🌺🌼', 8, 'Bốn bông hàng trên, bốn bông hàng dưới. Có tám bông hoa.',
          { twin: n(null, 'Có mấy con thỏ?', '🐇🐇🐇<br>🐇🐇🐇🐇', 7, 'Ba con và bốn con. Có bảy con thỏ.') }),
        n('toan-b20-q2', 'Có mấy ô tô?', '🚗🚕🚗<br>🚕🚗', 5, 'Ba xe và hai xe. Có năm ô tô.',
          { twin: n(null, 'Có mấy con gấu bông?', '🧸🧸🧸🧸🧸<br>🧸🧸🧸🧸🧸', 10, 'Năm con và năm con. Có mười con gấu bông.') }),
        c('toan-b20-q3', 'Số nào bé nhất?', '7 &nbsp;8 &nbsp;6 &nbsp;4', ['7', '8', '6', '4'], '4', 'Xếp từ bé đến lớn: bốn, sáu, bảy, tám. Số bé nhất là bốn.',
          { speak: 'Các áo có số bảy, tám, sáu, bốn. Số nào bé nhất?', twin: c(null, 'Số nào lớn nhất?', '7 &nbsp;8 &nbsp;6 &nbsp;4', ['7', '8', '6', '4'], '8', 'Số tám lớn nhất.', { speak: 'Các áo có số bảy, tám, sáu, bốn. Số nào lớn nhất?' }) }),
        calc('toan-b20-q4', 3, '+', 5, '', { twin: calc(null, 6, '+', 4, '') }),
        calc('toan-b20-q5', 8, '-', 4, '', { twin: calc(null, 10, '-', 5, '') }),
        calc('toan-b20-q6', 3, '+', 0, '', { twin: calc(null, 5, '-', 0, '') }),
        n('toan-b20-q7', 'Có tất cả mấy con chim?', '🐦🐦🐦🐦<br>🐦🐦🐦🐦🐦🐦', 10, 'Bốn con ở trên, sáu con ở dưới. Bốn cộng sáu bằng mười.',
          { speak: 'Cành trên có bốn con chim, cành dưới có sáu con chim. Có tất cả mấy con chim?', twin: n(null, 'Còn lại mấy bạn?', '🧒🧒🧒🧒🧒🧒🧒🧒🧒🧒<br>5 bạn đi về', 5, 'Mười bạn, năm bạn đi về, còn năm bạn.', { speak: 'Có mười bạn, năm bạn đi về. Còn lại mấy bạn?' }) }),
        pickShape('toan-b20-q8', 'Hình nào đặt vào dấu hỏi?', H('tron', '#80b918') + H('vuong', '#4cc9f0') + H('tg', '#e63946') + H('cn', '#ffd60a') + '<br>' + H('tron', '#80b918') + H('vuong', '#4cc9f0') + ' ❓ ' + H('cn', '#ffd60a'), ['tron', 'vuong', 'tg', 'cn'], 'tg', 'Tròn, vuông, tam giác, chữ nhật lặp lại. Sau vuông là tam giác.',
          { speak: 'Tròn, vuông, tam giác, chữ nhật, tròn, vuông, dấu hỏi, chữ nhật. Hình nào đặt vào dấu hỏi?', twin: pickShape(null, 'Hình nào đặt vào dấu hỏi?', H('vuong', '#4cc9f0') + H('tg', '#e63946') + H('vuong', '#4cc9f0') + ' ❓', ['tron', 'vuong', 'tg'], 'tg', 'Vuông, tam giác lặp lại. Sau vuông là tam giác.', { speak: 'Vuông, tam giác, vuông, dấu hỏi. Hình nào đặt vào dấu hỏi?' }) })
      ]
    }
  ]);
})();
