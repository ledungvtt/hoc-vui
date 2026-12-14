/* Tiếng Việt 1 — Tập một (Kết nối tri thức với cuộc sống)
 * Mỗi bài trên app = 1 tuần học trong sách (4 bài âm/vần + 1 bài ôn tập).
 * Từ ngữ lấy đúng từ trang sách; số trang ghi ở "sub" và trong tien-do.md. */
(function () {
  const { c } = window.Q;
  /* W: nhìn hình + nghe từ → chọn chữ ghi đúng (luyện đọc, phân biệt dấu thanh) */
  const W = (id, pic, word, others, x) => c(id, pic ? 'Chọn chữ đúng với hình.' : 'Bấm loa, nghe rồi chọn chữ đúng.', pic, [word].concat(others), word, 'Đây là: ' + word + '.',
    Object.assign({ speak: word + '. Con chọn chữ ' + word + ' nhé.' }, x));
  /* D: tiếng bắt đầu bằng chữ nào (âm đầu) */
  const D = (id, word, pic, opts, ans, x) => c(id, 'Tiếng “' + word + '” bắt đầu bằng chữ nào?', pic, opts, ans, 'Tiếng ' + word + ' bắt đầu bằng chữ ' + ans + '.',
    Object.assign({ speak: 'Tiếng ' + word + ' bắt đầu bằng chữ nào?' }, x));
  /* V: tiếng có vần nào */
  const V = (id, word, pic, opts, ans, x) => c(id, 'Tiếng “' + word + '” có vần nào?', pic, opts, ans, 'Tiếng ' + word + ' có vần ' + ans + '.',
    Object.assign({ speak: 'Tiếng ' + word + ' có vần nào?' }, x));
  /* F: chọn tiếng điền vào câu trong sách */
  const F = (id, gap, pic, opts, ans, full, x) => c(id, gap, pic, opts, ans, full,
    Object.assign({ speak: 'Chọn tiếng còn thiếu. ' + gap.replace('...', ', chỗ trống, ') }, x));
  /* T: chữ nào viết đúng chính tả */
  const T = (id, pic, right, wrong, rule, x) => c(id, pic ? 'Chữ nào viết đúng?' : 'Bấm loa nghe. Chữ nào viết đúng?', pic, [right, wrong], right, rule,
    Object.assign({ speak: pic ? 'Chữ nào viết đúng?' : 'Chữ nào viết đúng: ' + right + '?' }, x));
  /* H: tiếng nào có âm / vần đã cho */
  const H = (id, what, opts, ans, x) => c(id, 'Tiếng nào có ' + what + '?', '', opts, ans, 'Tiếng ' + ans + ' có ' + what + '.',
    Object.assign({ speak: 'Tiếng nào có ' + what + '?' }, x));

  Q_add('tieng-viet', [
    {
      id: 'tv-t2', title: 'Tuần 2: a, b, c, e, ê', sub: 'Bài 1–5 • SGK trang 14–23', ready: true, perRound: 6,
      intro: [{ picture: 'a &nbsp;b &nbsp;c &nbsp;e &nbsp;ê', text: 'Dấu huyền ` &nbsp; dấu sắc ´', speak: 'a, bờ, cờ, e, ê. Dấu huyền, dấu sắc.' }],
      questions: [
        W('tv-t2-q1', '🐟', 'cá', ['cà', 'ca'], { twin: W(null, '🍆', 'cà', ['cá', 'ca']) }),
        W('tv-t2-q2', '👵', 'bà', ['ba', 'bá'], { twin: W(null, '👶', 'bé', ['bè', 'be']) }),
        W('tv-t2-q3', '🐢', 'ba ba', ['bà bà', 'ba bà'], { twin: W(null, '🛶', 'bè', ['bé', 'bế']) }),
        D('tv-t2-q4', 'bà', '👵', ['b', 'c', 'a'], 'b', { twin: D(null, 'bé', '👶', ['c', 'b', 'e'], 'b') }),
        D('tv-t2-q5', 'cá', '🐟', ['b', 'c', 'e'], 'c', { twin: D(null, 'cà', '🍆', ['c', 'b', 'a'], 'c') }),
        c('tv-t2-q6', 'Tiếng “bé” có chữ nào?', '👶', ['e', 'ê', 'a'], 'e', 'Bé có chữ bờ và chữ e, dấu sắc.',
          { speak: 'Tiếng bé có chữ e hay chữ ê?', twin: c(null, 'Tiếng “bế” có chữ nào?', '🤱', ['e', 'ê', 'a'], 'ê', 'Bế có chữ bờ và chữ ê, dấu sắc.', { speak: 'Tiếng bế có chữ e hay chữ ê?' }) }),
        c('tv-t2-q7', 'Tiếng “bà” có dấu gì?', '👵', ['dấu huyền', 'dấu sắc'], 'dấu huyền', 'Bà có dấu huyền.',
          { speak: 'Tiếng bà có dấu huyền hay dấu sắc?', twin: c(null, 'Tiếng “cá” có dấu gì?', '🐟', ['dấu huyền', 'dấu sắc'], 'dấu sắc', 'Cá có dấu sắc.', { speak: 'Tiếng cá có dấu huyền hay dấu sắc?' }) }),
        F('tv-t2-q8', 'Bà bế ...', '👵👶', ['bé', 'bè', 'ba'], 'bé', 'Bà bế bé.', { twin: F(null, 'A, ...', '🐟', ['cá', 'cà', 'ca'], 'cá', 'A, cá.') }),
        F('tv-t2-q9', 'Nam và bố câu ...', '🎣', ['cá', 'cà', 'bé'], 'cá', 'Nam và bố câu cá.', { twin: F(null, 'Bà cho bé búp ...', '🎎', ['bê', 'bé', 'bà'], 'bê', 'Bà cho bé búp bê.') }),
        H('tv-t2-q10', 'chữ c', ['cà', 'bà', 'bé'], 'cà', { twin: H(null, 'chữ b', ['ca', 'bè', 'cá'], 'bè') }),
        W('tv-t2-q11', '🥤', 'ca', ['cà', 'cá'], { speak: 'ca, cái ca uống nước. Con chọn chữ ca nhé.', twin: W(null, '🤱', 'bế', ['bé', 'bè'], { speak: 'bế, mẹ bế em. Con chọn chữ bế nhé.' }) })
      ]
    },
    {
      id: 'tv-t3', title: 'Tuần 3: o, ô, d, đ, ơ', sub: 'Bài 6–10 • SGK trang 24–33', ready: true, perRound: 6,
      intro: [{ picture: 'o &nbsp;ô &nbsp;ơ &nbsp;d &nbsp;đ', text: 'Dấu hỏi ? &nbsp; dấu nặng . &nbsp; dấu ngã ~', speak: 'o, ô, ơ, dờ, đờ. Dấu hỏi, dấu nặng, dấu ngã.' }],
      questions: [
        W('tv-t3-q1', '🐄', 'bò', ['bó', 'bỏ'], { twin: W(null, '🌿', 'cỏ', ['cò', 'có']) }),
        W('tv-t3-q2', '🪿', 'cò', ['cỏ', 'có'], { speak: 'cò, con cò. Con chọn chữ cò nhé.', twin: W(null, '👨', 'bố', ['bổ', 'bộ']) }),
        W('tv-t3-q3', '☂️', 'ô đỏ', ['ô dỏ', 'o đỏ'], { twin: W(null, '🚩', 'cờ đỏ', ['cỡ đỏ', 'cờ dỏ']) }),
        D('tv-t3-q4', 'đỏ', '🔴', ['d', 'đ', 'b'], 'đ', { twin: D(null, 'dế', '🦗', ['d', 'đ', 'b'], 'd') }),
        c('tv-t3-q5', 'Tiếng “cỏ” có dấu gì?', '🌿', ['dấu hỏi', 'dấu ngã', 'dấu nặng'], 'dấu hỏi', 'Cỏ có dấu hỏi.',
          { speak: 'Tiếng cỏ có dấu hỏi, dấu ngã, hay dấu nặng?', twin: c(null, 'Tiếng “đỡ” có dấu gì?', '🤲', ['dấu hỏi', 'dấu ngã', 'dấu nặng'], 'dấu ngã', 'Đỡ có dấu ngã.', { speak: 'Tiếng đỡ có dấu hỏi, dấu ngã, hay dấu nặng?' }) }),
        c('tv-t3-q6', 'Tiếng “bộ” có dấu gì?', '🚶', ['dấu hỏi', 'dấu ngã', 'dấu nặng'], 'dấu nặng', 'Bộ có dấu nặng ở dưới chữ ô.',
          { speak: 'Tiếng bộ trong đi bộ có dấu hỏi, dấu ngã, hay dấu nặng?', twin: c(null, 'Tiếng “bể” có dấu gì?', '🐠', ['dấu hỏi', 'dấu ngã', 'dấu nặng'], 'dấu hỏi', 'Bể có dấu hỏi.', { speak: 'Tiếng bể trong bể cá có dấu hỏi, dấu ngã, hay dấu nặng?' }) }),
        c('tv-t3-q7', 'Tiếng “cô” có chữ nào?', '👩‍🏫', ['o', 'ô', 'ơ'], 'ô', 'Cô có chữ ô, có mũ.',
          { speak: 'Tiếng cô có chữ o, ô, hay ơ?', twin: c(null, 'Tiếng “cờ” có chữ nào?', '🚩', ['o', 'ô', 'ơ'], 'ơ', 'Cờ có chữ ơ, có râu.', { speak: 'Tiếng cờ có chữ o, ô, hay ơ?' }) }),
        F('tv-t3-q8', 'Bê có ...', '🐄🌿', ['cỏ', 'cò', 'có'], 'cỏ', 'Bê có cỏ.', { twin: F(null, 'Bé có ô ...', '☂️', ['đỏ', 'đò', 'đó'], 'đỏ', 'Bé có ô đỏ.') }),
        F('tv-t3-q9', 'Bố ... bé.', '👨👶', ['đỡ', 'đờ', 'đở'], 'đỡ', 'Bố đỡ bé.', { twin: F(null, 'Bố bê bể ...', '🐠', ['cá', 'cà', 'ca'], 'cá', 'Bố bê bể cá.') }),
        F('tv-t3-q10', 'Bờ đê có ...', '🦗', ['dế', 'đế', 'bế'], 'dế', 'Bờ đê có dế.', { twin: F(null, 'Bà có đỗ ...', '🫘', ['đỏ', 'đò', 'đo'], 'đỏ', 'Bà có đỗ đỏ.') }),
        H('tv-t3-q11', 'chữ đ', ['đò', 'bò', 'cò'], 'đò', { twin: H(null, 'chữ d', ['đá', 'da', 'bà'], 'da') }),
        W('tv-t3-q12', '', 'bờ đê', ['bờ dê', 'bơ đê'], { speak: 'bờ đê. Con chọn chữ bờ đê nhé.', twin: W(null, '', 'cổ cò', ['cỗ cò', 'cổ cỏ'], { speak: 'cổ cò, cái cổ của con cò. Con chọn chữ cổ cò nhé.' }) })
      ]
    },
    {
      id: 'tv-t4', title: 'Tuần 4: i, k, h, l, u, ư, ch, kh', sub: 'Bài 11–15 • SGK trang 34–43', ready: true, perRound: 6,
      intro: [{ picture: 'i &nbsp;k &nbsp;h &nbsp;l &nbsp;u &nbsp;ư &nbsp;ch &nbsp;kh', text: 'kì đà, le le, đu đủ, chú khỉ', speak: 'i, ca, hờ, lờ, u, ư, chờ, khờ. Kì đà, le le, đu đủ, chú khỉ.' }],
      questions: [
        W('tv-t4-q1', '🦎', 'kì đà', ['kì da', 'ki đà'], { twin: W(null, '🐒', 'chú khỉ', ['chú khi', 'chù khỉ']) }),
        W('tv-t4-q2', '🦆', 'le le', ['lê lê', 'le lê'], { speak: 'le le, con le le. Con chọn chữ le le nhé.', twin: W(null, '🐅', 'hổ dữ', ['hổ dư', 'hồ dữ']) }),
        W('tv-t4-q3', '🪂', 'dù', ['đu', 'dư'], { twin: W(null, '🎃', 'bí đỏ', ['bí đò', 'bi đỏ']) }),
        D('tv-t4-q4', 'khỉ', '🐒', ['ch', 'kh', 'k'], 'kh', { twin: D(null, 'chợ', '🏪', ['ch', 'kh', 'c'], 'ch') }),
        D('tv-t4-q5', 'hổ', '🐅', ['h', 'l', 'k'], 'h', { twin: D(null, 'lá', '🍂', ['h', 'l', 'k'], 'l') }),
        c('tv-t4-q6', 'Tiếng “đủ” có chữ nào?', '🥭', ['u', 'ư'], 'u', 'Đủ trong đu đủ có chữ u.',
          { speak: 'Tiếng đủ trong đu đủ có chữ u hay chữ ư?', twin: c(null, 'Tiếng “dữ” có chữ nào?', '🐅', ['u', 'ư'], 'ư', 'Dữ có chữ ư, có râu.', { speak: 'Tiếng dữ trong hổ dữ có chữ u hay chữ ư?' }) }),
        T('tv-t4-q7', '✏️', 'kẻ ô', 'cẻ ô', 'Trước e, ê, i ta viết k: kẻ.', { speak: 'kẻ ô. Chữ nào viết đúng?', twin: T(null, '🦎', 'kì đà', 'cì đà', 'Trước i ta viết k: kì đà.', { speak: 'kì đà. Chữ nào viết đúng?' }) }),
        F('tv-t4-q8', 'Kì đà bò ở kẽ ...', '🪨', ['đá', 'đà', 'da'], 'đá', 'Kì đà bò ở kẽ đá.', { twin: F(null, 'Le le bơi trên ...', '🏞️', ['hồ', 'hổ', 'hộ'], 'hồ', 'Le le bơi trên hồ.') }),
        F('tv-t4-q9', 'Chị có cá kho ...', '🍲', ['khế', 'khê', 'chè'], 'khế', 'Chị có cá kho khế.', { twin: F(null, 'Mấy chú khỉ ăn ...', '🍌', ['chuối', 'chú', 'khỉ'], 'chuối', 'Mấy chú khỉ ăn chuối.') }),
        F('tv-t4-q10', 'Cá hổ là cá ...', '🐟', ['dữ', 'dù', 'đủ'], 'dữ', 'Cá hổ là cá dữ.', { twin: F(null, 'Bé bị ... Bà đã có lá hẹ.', '🤧', ['ho', 'hổ', 'hồ'], 'ho', 'Bé bị ho. Bà đã có lá hẹ.') }),
        H('tv-t4-q11', 'chữ ch', ['chợ', 'khô', 'cá'], 'chợ', { twin: H(null, 'chữ kh', ['chè', 'khế', 'kẻ'], 'khế') }),
        W('tv-t4-q12', '🍂', 'lá khô', ['lá kho', 'la khô'], { twin: W(null, '🤡', 'chú hề', ['chú hè', 'chu hề']) })
      ]
    },
    {
      id: 'tv-t5', title: 'Tuần 5: m, n, g, gi, gh, nh, ng, ngh', sub: 'Bài 16–20 • SGK trang 44–53', ready: true, perRound: 6,
      intro: [
        { picture: 'm &nbsp;n &nbsp;g &nbsp;gi &nbsp;gh &nbsp;nh &nbsp;ng &nbsp;ngh', text: 'ca nô, gà gô, ghế đá, củ nghệ', speak: 'mờ, nờ, gờ, di, gờ kép, nhờ, ngờ, ngờ kép. Ca nô, gà gô, ghế đá, củ nghệ.' },
        { picture: 'gh, ngh + e ê i', text: 'ghế, nghé, nghỉ', speak: 'Trước e, ê, i ta viết gờ kép và ngờ kép: ghế, nghé, nghỉ.' }
      ],
      questions: [
        W('tv-t5-q1', '🎀', 'nơ đỏ', ['nơ đò', 'mơ đỏ'], { twin: W(null, '🚤', 'ca nô', ['ca no', 'cà nô']) }),
        W('tv-t5-q2', '🦀', 'ghẹ đỏ', ['gẹ đỏ', 'ghẹ đò'], { twin: W(null, '🍇', 'lá nho', ['lá nhỏ', 'la nho']) }),
        W('tv-t5-q3', '👴', 'cụ già', ['cụ gà', 'cũ già'], { twin: W(null, '🏡', 'nhà gỗ', ['nhà gõ', 'nha gỗ']) }),
        T('tv-t5-q4', '🪑', 'ghế đá', 'gế đá', 'Trước e, ê, i ta viết gh: ghế.', { speak: 'ghế đá. Chữ nào viết đúng?', twin: T(null, '🐔', 'gà gô', 'ghà gô', 'Trước a, o, ô ta viết g: gà.', { speak: 'gà gô. Chữ nào viết đúng?' }) }),
        T('tv-t5-q5', '🐃', 'nghé', 'ngé', 'Trước e, ê, i ta viết ngh: nghé.', { speak: 'con nghé. Chữ nào viết đúng?', twin: T(null, '🛣️', 'ngõ nhỏ', 'nghõ nhỏ', 'Trước o ta viết ng: ngõ.', { speak: 'ngõ nhỏ. Chữ nào viết đúng?' }) }),
        D('tv-t5-q6', 'mẹ', '👩', ['m', 'n', 'nh'], 'm', { twin: D(null, 'na', '🍈', ['m', 'n', 'nh'], 'n') }),
        D('tv-t5-q7', 'nhà', '🏠', ['n', 'nh', 'ng'], 'nh', { twin: D(null, 'ngủ', '😴', ['n', 'nh', 'ng'], 'ng') }),
        F('tv-t5-q8', 'Mẹ mua ... cho Hà.', '🎀', ['nơ', 'mơ', 'no'], 'nơ', 'Mẹ mua nơ cho Hà.', { twin: F(null, 'Bố mẹ cho Hà đi ca ...', '🚤', ['nô', 'nơ', 'mô'], 'nô', 'Bố mẹ cho Hà đi ca nô.') }),
        F('tv-t5-q9', 'Bà che gió cho ba chú ...', '🐥', ['gà', 'ghà', 'già'], 'gà', 'Bà che gió cho ba chú gà.', { twin: F(null, 'Hà có giỏ trứng ...', '🥚', ['gà', 'ga', 'gá'], 'gà', 'Hà có giỏ trứng gà.') }),
        F('tv-t5-q10', 'Mẹ nhờ Hà bê ghế ...', '🪑', ['nhỏ', 'nho', 'nhọ'], 'nhỏ', 'Mẹ nhờ Hà bê ghế nhỏ.', { twin: F(null, 'Nghé ngủ ở bờ ...', '🐃', ['đê', 'đề', 'dê'], 'đê', 'Nghé ngủ ở bờ đê.') }),
        H('tv-t5-q11', 'chữ gi', ['giá', 'gà', 'ghế'], 'giá', { twin: H(null, 'chữ ngh', ['ngõ', 'nghệ', 'nhà'], 'nghệ') }),
        W('tv-t5-q12', '', 'củ nghệ', ['củ ngệ', 'cù nghệ'], { speak: 'củ nghệ. Con chọn chữ củ nghệ nhé.', twin: W(null, '', 'nghỉ hè', ['ngỉ hè', 'nghỉ he'], { speak: 'nghỉ hè. Con chọn chữ nghỉ hè nhé.' }) })
      ]
    },
    {
      id: 'tv-t6', title: 'Tuần 6: r, s, t, tr, th, ia, ua, ưa', sub: 'Bài 21–25 • SGK trang 54–63', ready: true, perRound: 6,
      intro: [{ picture: 'r &nbsp;s &nbsp;t &nbsp;tr &nbsp;th &nbsp;ia &nbsp;ua &nbsp;ưa', text: 'cá rô, ô tô, thìa, cà chua, dưa lê', speak: 'rờ, sờ, tờ, trờ, thờ, vần ia, vần ua, vần ưa. Cá rô, ô tô, thìa, cà chua, dưa lê.' }],
      questions: [
        W('tv-t6-q1', '🚗', 'ô tô', ['ô tồ', 'o tô'], { twin: W(null, '🦁', 'sư tử', ['su tử', 'sư từ']) }),
        W('tv-t6-q2', '🥄', 'thìa', ['thia', 'thỉa'], { twin: W(null, '✉️', 'lá thư', ['lá thu', 'la thư']) }),
        W('tv-t6-q3', '🍅', 'cà chua', ['cà chùa', 'ca chua'], { twin: W(null, '🐢', 'rùa', ['rủa', 'rua']) }),
        D('tv-t6-q4', 'tre', '🎋', ['t', 'tr', 'th'], 'tr', { twin: D(null, 'thỏ', '🐇', ['t', 'tr', 'th'], 'th') }),
        D('tv-t6-q5', 'rổ', '🧺', ['r', 's', 'x'], 'r', { twin: D(null, 'sò', '🐚', ['r', 's', 't'], 's') }),
        V('tv-t6-q6', 'mía', '🎋', ['ia', 'ua', 'ưa'], 'ia', { twin: V(null, 'đĩa', '🍽️', ['ia', 'ua', 'ưa'], 'ia') }),
        V('tv-t6-q7', 'cua', '🦀', ['ia', 'ua', 'ưa'], 'ua', { twin: V(null, 'múa', '💃', ['ia', 'ua', 'ưa'], 'ua') }),
        V('tv-t6-q8', 'dưa', '🍈', ['ia', 'ua', 'ưa'], 'ưa', { twin: V(null, 'cửa', '🚪', ['ia', 'ua', 'ưa'], 'ưa') }),
        F('tv-t6-q9', 'Mẹ đi chợ mua cá, mua ...', '🦀', ['cua', 'cửa', 'chia'], 'cua', 'Mẹ đi chợ mua cá, mua cua.', { twin: F(null, 'Bé chia thìa, chia ... cho cả nhà.', '🍽️', ['dĩa', 'dưa', 'đũa'], 'dĩa', 'Bé chia thìa, chia dĩa cho cả nhà.') }),
        F('tv-t6-q10', 'Trung thu, bé được chia ...', '🏮', ['quà', 'qua', 'quá'], 'quà', 'Trung thu, bé được chia quà.', { twin: F(null, 'Mẹ đưa Hà đến lớp học ...', '💃', ['múa', 'mua', 'mùa'], 'múa', 'Mẹ đưa Hà đến lớp học múa.') }),
        H('tv-t6-q11', 'vần ưa', ['mùa', 'lửa', 'mía'], 'lửa', { twin: H(null, 'vần ia', ['tía', 'rùa', 'dừa'], 'tía') }),
        W('tv-t6-q12', '🪟', 'cửa sổ', ['của sổ', 'cửa số'], { twin: W(null, '🐟', 'cá trê', ['cá tê', 'ca trê']) })
      ]
    },
    {
      id: 'tv-t7', title: 'Tuần 7: ph, qu, v, x, y và chính tả', sub: 'Bài 26–30 • SGK trang 64–73', ready: true, perRound: 6,
      intro: [
        { picture: 'ph &nbsp;qu &nbsp;v &nbsp;x &nbsp;y', text: 'phố cổ, quả khế, vở vẽ, xe lu, y tá', speak: 'phờ, quờ, vờ, xờ, i dài. Phố cổ, quả khế, vở vẽ, xe lu, y tá.' },
        { picture: 'k, gh, ngh + e ê i', text: 'c, g, ng + a o ô ơ u ư', speak: 'Trước e, ê, i viết ca, gờ kép, ngờ kép. Trước a, o, ô, ơ, u, ư viết cờ, gờ, ngờ.' }
      ],
      questions: [
        W('tv-t7-q1', '📓', 'vở vẽ', ['vỡ vẽ', 'vở vè'], { twin: W(null, '🚜', 'xe lu', ['se lu', 'xe lù']) }),
        W('tv-t7-q2', '👩‍⚕️', 'y tá', ['i tá', 'y ta'], { twin: W(null, '💎', 'đá quý', ['đá quy', 'da quý']) }),
        W('tv-t7-q3', '⭐', 'quả khế', ['quà khế', 'quả khê']), // khế hình ngôi sao
        D('tv-t7-q4', 'phố', '🏘️', ['ph', 'p', 'qu'], 'ph', { twin: D(null, 'quê', '🏡', ['ph', 'qu', 'q'], 'qu') }),
        D('tv-t7-q5', 'vẽ', '🎨', ['v', 'x', 'ph'], 'v', { twin: D(null, 'xe', '🚲', ['v', 'x', 's'], 'x') }),
        T('tv-t7-q6', '🐟', 'cá cờ', 'ká cờ', 'Trước a ta viết c: cá.', { speak: 'cá cờ. Chữ nào viết đúng?', twin: T(null, '✍️', 'chữ kí', 'chữ cí', 'Trước i ta viết k: kí.', { speak: 'chữ kí. Chữ nào viết đúng?' }) }),
        T('tv-t7-q7', '🐟', 'cá ngừ', 'cá nghừ', 'Trước ư ta viết ng: ngừ.', { speak: 'cá ngừ. Chữ nào viết đúng?', twin: T(null, '', 'nghe', 'nge', 'Trước e ta viết ngh: nghe.', { speak: 'nghe, lắng nghe. Chữ nào viết đúng?' }) }),
        T('tv-t7-q8', '', 'ghi', 'gi', 'Ghi trong ghi nhớ: trước i ta viết gh.', { speak: 'ghi, trong ghi nhớ. Chữ nào viết đúng?', twin: T(null, '🦆', 'gà gô', 'ghà gô', 'Trước a ta viết g: gà.', { speak: 'gà gô. Chữ nào viết đúng?' }) }),
        F('tv-t7-q9', 'Cả nhà từ phố về thăm ...', '🏡', ['quê', 'que', 'quế'], 'quê', 'Cả nhà từ phố về thăm quê.', { twin: F(null, 'Hà vẽ ... đạp.', '🚲', ['xe', 'se', 've'], 'xe', 'Hà vẽ xe đạp.') }),
        F('tv-t7-q10', 'Thời gian ... hơn vàng bạc.', '⏰', ['quý', 'quỳ', 'quy'], 'quý', 'Thời gian quý hơn vàng bạc.', { twin: F(null, 'Quê Hà là xứ sở của ...', '🌴', ['dừa', 'dưa', 'dứa'], 'dừa', 'Quê Hà là xứ sở của dừa.') }),
        H('tv-t7-q11', 'chữ qu', ['quạ', 'phà', 'vua'], 'quạ', { twin: H(null, 'chữ ph', ['phở', 'vở', 'quê'], 'phở') }),
        W('tv-t7-q12', '🌼', 'dã quỳ', ['dã quý', 'giã quỳ'], { twin: W(null, '🏘️', 'phố cổ', ['phổ cổ', 'phố cỗ']) })
      ]
    },
    {
      id: 'tv-t8', title: 'Tuần 8: an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm', sub: 'Bài 31–35 • SGK trang 74–83', ready: true, perRound: 6,
      intro: [{ picture: 'an ăn ân &nbsp;on ôn ơn<br>en ên in un &nbsp;am ăm âm', text: 'bạn thân, nón lá, đèn pin, quả cam', speak: 'Bạn thân, nón lá, đèn pin, quả cam.' }],
      questions: [
        W('tv-t8-q1', '🔦', 'đèn pin', ['đền pin', 'đèn pịn']),
        W('tv-t8-q2', '🍊', 'quả cam', ['quả căm', 'quả câm'], { twin: W(null, '🕯️', 'ngọn nến', ['ngọn nên', 'ngọn nén']) }),
        W('tv-t8-q3', '🐶', 'cún con', ['cún côn', 'cun con'], { twin: W(null, '👒', 'nón lá', ['nón lả', 'non lá']) }),
        V('tv-t8-q4', 'bạn', '🧒🧒', ['an', 'ăn', 'ân'], 'an', { twin: V(null, 'khăn', '🧣', ['an', 'ăn', 'ân'], 'ăn') }),
        V('tv-t8-q5', 'mận', '🍑', ['an', 'ăn', 'ân'], 'ân', { twin: V(null, 'gần', '', ['an', 'ăn', 'ân'], 'ân') }),
        V('tv-t8-q6', 'chồn', '🦡', ['on', 'ôn', 'ơn'], 'ôn', { twin: V(null, 'sơn', '🐦', ['on', 'ôn', 'ơn'], 'ơn', { speak: 'Tiếng sơn trong sơn ca có vần nào?' }) }),
        V('tv-t8-q7', 'nến', '🕯️', ['en', 'ên', 'in'], 'ên', { twin: V(null, 'cún', '🐶', ['in', 'un', 'en'], 'un') }),
        V('tv-t8-q8', 'sâm', '🌱', ['am', 'ăm', 'âm'], 'âm', { speak: 'Tiếng sâm trong củ sâm có vần nào?', twin: V(null, 'tăm', '🪥', ['am', 'ăm', 'âm'], 'ăm', { speak: 'Tiếng tăm trong tăm tre có vần nào?' }) }),
        F('tv-t8-q9', 'Ngựa vằn và hươu cao cổ là đôi bạn ...', '🦓🦒', ['thân', 'than', 'thăn'], 'thân', 'Ngựa vằn và hươu cao cổ là đôi bạn thân.', { twin: F(null, 'Sơn ca véo von: Mẹ ơi, con đã lớn ...', '🐦', ['khôn', 'khon', 'khơn'], 'khôn', 'Mẹ ơi, con đã lớn khôn.') }),
        F('tv-t8-q10', 'Cún con nhìn thấy dế ... trên tàu lá.', '🐶🦗', ['mèn', 'mên', 'min'], 'mèn', 'Cún con nhìn thấy dế mèn trên tàu lá.', { twin: F(null, 'Mùa hè, sen nở ...', '🪷', ['thắm', 'thám', 'thấm'], 'thắm', 'Mùa hè, sen nở thắm.') }),
        H('tv-t8-q11', 'vần in', ['chín', 'chén', 'chân'], 'chín', { twin: H(null, 'vần am', ['cam', 'cơm', 'cằm'], 'cam') }),
        c('tv-t8-q12', 'Thỏ và rùa thi chạy. Ai về trước?', '🐇🐢', ['🐢', '🐇'], '🐢', 'Thỏ nhởn nhơ múa ca, rùa cứ bò cần mẫn nên rùa đi xa hơn hẳn thỏ.',
          { speak: 'Trong bài Thỏ và rùa, ai đi xa hơn?', twin: c(null, 'Rùa đi thế nào?', '🐢', ['Cần mẫn', 'Nhởn nhơ'], 'Cần mẫn', 'Rùa cứ bò cần mẫn.', { speak: 'Trong bài Thỏ và rùa, rùa bò cần mẫn hay nhởn nhơ?' }) })
      ]
    },
    {
      id: 'tv-t9', title: 'Tuần 9: om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi', sub: 'Bài 36–40 • SGK trang 84–93', ready: true, perRound: 6,
      intro: [{ picture: 'om ôm ơm &nbsp;em êm im um<br>ai ay ây &nbsp;oi ôi ơi', text: 'chó đốm, tem thư, máy cày, thổi còi', speak: 'Chó đốm, tem thư, máy cày, thổi còi.' }],
      questions: [
        W('tv-t9-q1', '🐕', 'chó đốm', ['chó đồm', 'chó đớm'], { twin: W(null, '🍚', 'mâm cơm', ['mâm cờm', 'mầm cơm']) }),
        W('tv-t9-q2', '☁️', 'đám mây', ['đám may', 'đam mây'], { twin: W(null, '🚜', 'máy cày', ['mây cày', 'máy cáy']) }),
        W('tv-t9-q3', '📮', 'tem thư', ['têm thư', 'tem thu'], { twin: W(null, '🧸', 'đồ chơi', ['đồ chơ', 'đồ chới']) }),
        V('tv-t9-q4', 'đốm', '🐕', ['om', 'ôm', 'ơm'], 'ôm', { twin: V(null, 'cơm', '🍚', ['om', 'ôm', 'ơm'], 'ơm') }),
        V('tv-t9-q5', 'tím', '🟣', ['em', 'im', 'um'], 'im', { twin: V(null, 'kem', '🍦', ['em', 'êm', 'um'], 'em') }),
        V('tv-t9-q6', 'vải', '🍒', ['ai', 'ay', 'ây'], 'ai', { speak: 'Tiếng vải trong chùm vải có vần nào?', twin: V(null, 'mây', '☁️', ['ai', 'ay', 'ây'], 'ây') }),
        V('tv-t9-q7', 'tay', '✋', ['ai', 'ay', 'ây'], 'ay', { twin: V(null, 'dây', '🪢', ['ai', 'ay', 'ây'], 'ây', { speak: 'Tiếng dây trong nhảy dây có vần nào?' }) }),
        V('tv-t9-q8', 'còi', '📣', ['oi', 'ôi', 'ơi'], 'oi', { speak: 'Tiếng còi trong thổi còi có vần nào?', twin: V(null, 'xôi', '🍚', ['oi', 'ôi', 'ơi'], 'ôi') }),
        F('tv-t9-q9', 'Hai bạn thi nhảy ...', '🪢', ['dây', 'day', 'dai'], 'dây', 'Hai bạn thi nhảy dây.', { twin: F(null, 'Voi con mời bạn đi xem ...', '🐘', ['hội', 'hỏi', 'hơi'], 'hội', 'Voi con mời bạn đi xem hội.') }),
        F('tv-t9-q10', 'Hương cốm ... thôn xóm.', '🌾', ['thơm', 'thom', 'thôm'], 'thơm', 'Hương cốm thơm thôn xóm.', { twin: F(null, 'Voi con có vòi ...', '🐘', ['dài', 'dày', 'đầy'], 'dài', 'Voi con có vòi dài.') }),
        H('tv-t9-q11', 'vần ơi', ['mới', 'mỗi', 'mái'], 'mới', { twin: H(null, 'vần um', ['chụm', 'chim', 'chém'], 'chụm') }),
        W('tv-t9-q12', '🐦', 'chim bói cá', ['chim bối cá', 'chim bới cá'], { twin: W(null, '😊', 'tủm tỉm', ['tũm tĩm', 'tùm tìm']) })
      ]
    },
    {
      id: 'tv-t10', title: 'Tuần 10: ui, ưi, ao, eo, au, âu, êu, iu, ưu', sub: 'Bài 41–45 • SGK trang 94–103', ready: true, perRound: 6,
      intro: [{ picture: 'ui ưi &nbsp;ao eo<br>au âu êu &nbsp;iu ưu', text: 'gửi thư, ngôi sao, con trâu, quả lựu', speak: 'Gửi thư, ngôi sao, con trâu, quả lựu.' }],
      questions: [
        W('tv-t10-q1', '⭐', 'ngôi sao', ['ngôi sau', 'ngồi sao'], { twin: W(null, '🍎', 'quả táo', ['quả tảo', 'quả tạo']) }),
        W('tv-t10-q2', '🐃', 'con trâu', ['con trau', 'con trầu'], { twin: W(null, '🥕', 'rau củ', ['râu củ', 'rau cù']) }),
        W('tv-t10-q3', '🐑', 'con cừu', ['con cứu', 'con cưu'], { twin: W(null, '🍬', 'cái kẹo', ['cái kéo', 'cái kẻo']) }),
        V('tv-t10-q4', 'núi', '⛰️', ['ui', 'ưi', 'ôi'], 'ui', { speak: 'Tiếng núi trong dãy núi có vần nào?', twin: V(null, 'gửi', '📮', ['ui', 'ưi', 'ơi'], 'ưi', { speak: 'Tiếng gửi trong gửi thư có vần nào?' }) }),
        V('tv-t10-q5', 'sao', '⭐', ['ao', 'eo', 'au'], 'ao', { twin: V(null, 'kẹo', '🍬', ['ao', 'eo', 'êu'], 'eo') }),
        V('tv-t10-q6', 'trâu', '🐃', ['au', 'âu', 'êu'], 'âu', { twin: V(null, 'rau', '🥬', ['au', 'âu', 'ao'], 'au') }),
        V('tv-t10-q7', 'lựu', '🍎', ['iu', 'ưu', 'âu'], 'ưu', { speak: 'Tiếng lựu trong quả lựu có vần nào?', twin: V(null, 'rìu', '🪓', ['iu', 'ưu', 'êu'], 'iu', { speak: 'Tiếng rìu trong cái rìu có vần nào?' }) }),
        F('tv-t10-q8', 'Bà gửi cho Hà túi ...', '🍬', ['kẹo', 'kéo', 'keo'], 'kẹo', 'Bà gửi cho Hà túi kẹo.', { twin: F(null, 'Đàn sẻ nâu kêu ríu rít ở ... nhà.', '🐦', ['sau', 'sâu', 'sao'], 'sau', 'Đàn sẻ nâu kêu ríu rít ở sau nhà.') }),
        F('tv-t10-q9', 'Bà đã nghỉ ... mà luôn bận bịu.', '👵', ['hưu', 'hiu', 'hươu'], 'hưu', 'Bà đã nghỉ hưu mà luôn bận bịu.', { twin: F(null, 'Ao thu lạnh lẽo nước trong ...', '🏞️', ['veo', 'vao', 'vèo'], 'veo', 'Ao thu lạnh lẽo nước trong veo.') }),
        F('tv-t10-q10', 'Tàu neo đậu ven ...', '🚢', ['bờ', 'bở', 'bơ'], 'bờ', 'Tàu neo đậu ven bờ.', { twin: F(null, 'Lời bà dịu ...', '👵', ['êm', 'em', 'im'], 'êm', 'Lời bà dịu êm.') }),
        H('tv-t10-q11', 'vần êu', ['kêu', 'kéo', 'cau'], 'kêu', { twin: H(null, 'vần ao', ['chào', 'chèo', 'cháu'], 'chào') }),
        W('tv-t10-q12', '🤡', 'chú tễu', ['chú tếu', 'chú tẽu'], { speak: 'chú tễu, con rối chú tễu. Con chọn chữ chú tễu nhé.', twin: W(null, '🌿', 'bụi cỏ', ['bụi có', 'bùi cỏ']) })
      ]
    },
    {
      id: 'tv-t11', title: 'Tuần 11: ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt', sub: 'Bài 46–50 • SGK trang 104–113', ready: true, perRound: 6,
      intro: [{ picture: 'ac ăc âc &nbsp;oc ôc uc ưc<br>at ăt ât &nbsp;ot ôt ơt', text: 'bác sĩ, con sóc, mặt trời, quả ớt', speak: 'Bác sĩ, con sóc, mặt trời, quả ớt.' }],
      questions: [
        W('tv-t11-q1', '👨‍⚕️', 'bác sĩ', ['bắc sĩ', 'bấc sĩ'], { twin: W(null, '🐿️', 'con sóc', ['con sốc', 'con sức']) }),
        W('tv-t11-q2', '☀️', 'mặt trời', ['mắt trời', 'mật trời'], { twin: W(null, '🌶️', 'quả ớt', ['quả ốt', 'quả ót']) }),
        W('tv-t11-q3', '🦑', 'con mực', ['con mục', 'con mức'], { twin: W(null, '🥛', 'cái cốc', ['cái cóc', 'cái cúc']) }),
        V('tv-t11-q4', 'sóc', '🐿️', ['oc', 'ôc', 'uc'], 'oc', { twin: V(null, 'cốc', '🥛', ['oc', 'ôc', 'ac'], 'ôc') }),
        V('tv-t11-q5', 'mực', '🦑', ['uc', 'ưc', 'ôc'], 'ưc', { twin: V(null, 'cúc', '🌼', ['uc', 'ưc', 'oc'], 'uc') }),
        V('tv-t11-q6', 'mặt', '😀', ['at', 'ăt', 'ât'], 'ăt', { twin: V(null, 'cát', '🏖️', ['at', 'ăt', 'ât'], 'at', { speak: 'Tiếng cát trong bãi cát có vần nào?' }) }),
        V('tv-t11-q7', 'ớt', '🌶️', ['ot', 'ôt', 'ơt'], 'ơt', { twin: V(null, 'nhót', '🍒', ['ot', 'ôt', 'ơt'], 'ot', { speak: 'Tiếng nhót trong quả nhót có vần nào?' }) }),
        V('tv-t11-q8', 'gấc', '🍅', ['ac', 'ăc', 'âc'], 'âc', { speak: 'Tiếng gấc trong quả gấc có vần nào?', twin: V(null, 'mắc', '👕', ['ac', 'ăc', 'âc'], 'ăc', { speak: 'Tiếng mắc trong mắc áo có vần nào?' }) }),
        F('tv-t11-q9', 'Nam bắt nhịp cho tất cả các bạn ...', '🎵', ['hát', 'hắt', 'hạt'], 'hát', 'Nam bắt nhịp cho tất cả các bạn hát.', { twin: F(null, 'Hạt thóc nảy ...', '🌱', ['mầm', 'mâm', 'mắm'], 'mầm', 'Hạt thóc nảy mầm.') }),
        F('tv-t11-q10', 'Vườn nhà bà có ớt, rau ngót và cà ...', '🥕', ['rốt', 'rót', 'rớt'], 'rốt', 'Vườn nhà bà có ớt, rau ngót và cà rốt.', { twin: F(null, 'Tây Bắc có ruộng bậc thang, có ... nước.', '🏞️', ['thác', 'thắc', 'thấc'], 'thác', 'Tây Bắc có ruộng bậc thang, có thác nước.') }),
        H('tv-t11-q11', 'vần ôt', ['tốt', 'tót', 'tất'], 'tốt', { twin: H(null, 'vần ac', ['nhạc', 'nhắc', 'nhấc'], 'nhạc') }),
        W('tv-t11-q12', '🚜', 'máy xúc', ['máy xức', 'máy súc'], { twin: W(null, '🔥', 'bật lửa', ['bặt lửa', 'bật lữa']) })
      ]
    },
    {
      id: 'tv-t12', title: 'Tuần 12: et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp', sub: 'Bài 51–55 • SGK trang 114–123', ready: true, perRound: 6,
      intro: [{ picture: 'et êt it &nbsp;ut ưt<br>ap ăp âp &nbsp;op ôp ơp', text: 'con vẹt, bút chì, xe đạp, con cọp', speak: 'Con vẹt, bút chì, xe đạp, con cọp.' }],
      questions: [
        W('tv-t12-q1', '🦜', 'con vẹt', ['con vệt', 'con vịt'], { twin: W(null, '✏️', 'bút chì', ['bứt chì', 'bút chỉ']) }),
        W('tv-t12-q2', '🚲', 'xe đạp', ['xe đặp', 'xe đập'], { twin: W(null, '🦈', 'cá mập', ['cá mạp', 'cá mặp']) }),
        W('tv-t12-q3', '🐅', 'con cọp', ['con cộp', 'con cợp'], { twin: W(null, '⚡', 'tia chớp', ['tia chóp', 'tia chốp']) }),
        V('tv-t12-q4', 'vẹt', '🦜', ['et', 'êt', 'it'], 'et', { twin: V(null, 'mít', '🍈', ['et', 'êt', 'it'], 'it', { speak: 'Tiếng mít trong quả mít có vần nào?' }) }),
        V('tv-t12-q5', 'bút', '✏️', ['ut', 'ưt', 'ôt'], 'ut', { twin: V(null, 'mứt', '🍬', ['ut', 'ưt', 'ơt'], 'ưt', { speak: 'Tiếng mứt trong mứt dừa có vần nào?' }) }),
        V('tv-t12-q6', 'đạp', '🚲', ['ap', 'ăp', 'âp'], 'ap', { speak: 'Tiếng đạp trong xe đạp có vần nào?', twin: V(null, 'cặp', '💼', ['ap', 'ăp', 'âp'], 'ăp', { speak: 'Tiếng cặp trong cặp da có vần nào?' }) }),
        V('tv-t12-q7', 'lốp', '🛞', ['op', 'ôp', 'ơp'], 'ôp', { speak: 'Tiếng lốp trong lốp xe có vần nào?', twin: V(null, 'chớp', '⚡', ['op', 'ôp', 'ơp'], 'ơp', { speak: 'Tiếng chớp trong tia chớp có vần nào?' }) }),
        F('tv-t12-q8', 'Mẹ ... xe đưa Hà đến lớp.', '🚲', ['đạp', 'đập', 'đặp'], 'đạp', 'Mẹ đạp xe đưa Hà đến lớp.', { twin: F(null, 'Gần hồ có ngọn tháp cao ...', '🗼', ['vút', 'vứt', 'vụt'], 'vút', 'Gần hồ có ngọn tháp cao vút.') }),
        F('tv-t12-q9', 'Đôi vẹt ríu rít mãi không ... chuyện.', '🦜🦜', ['hết', 'hét', 'hít'], 'hết', 'Đôi vẹt ríu rít mãi không hết chuyện.', { twin: F(null, 'Mưa rào lộp ...', '🌧️', ['độp', 'đọp', 'đợp'], 'độp', 'Mưa rào lộp độp.') }),
        c('tv-t12-q10', 'Gấu con chia mật ong cho ai?', '🐻🍯', ['Các bạn', 'Gấu mẹ'], 'Các bạn', 'Trong truyện Mật ong của gấu con, gấu con chia mật ong cho các bạn.',
          { speak: 'Trong truyện Mật ong của gấu con, gấu con chia mật ong cho các bạn hay cho gấu mẹ?', twin: c(null, 'Tết đến, chim gì bay về?', '🌸', ['🐦 Chim én', '🦆 Con vịt'], '🐦 Chim én', 'Tết đến, đàn én nhỏ lại ríu rít bay về.', { speak: 'Tết đến, chim én hay con vịt ríu rít bay về?' }) }),
        H('tv-t12-q11', 'vần ơp', ['lớp', 'lốp', 'lọp'], 'lớp', { twin: H(null, 'vần êt', ['tết', 'tét', 'tít'], 'tết') }),
        W('tv-t12-q12', '💼', 'cặp da', ['cạp da', 'cập da'], { twin: W(null, '🥥', 'mứt dừa', ['mút dừa', 'mứt dưa']) })
      ]
    },
    {
      id: 'tv-t13', title: 'Tuần 13: ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng', sub: 'Bài 56–60 • SGK trang 124–133', ready: true, perRound: 6,
      intro: [{ picture: 'ep êp ip up &nbsp;anh ênh inh<br>ach êch ich &nbsp;ang ăng âng', text: 'búp sen, quả chanh, sách vở, cá vàng', speak: 'Búp sen, quả chanh, sách vở, cá vàng.' }],
      questions: [
        W('tv-t13-q1', '🍋', 'quả chanh', ['quả chênh', 'quả chinh'], { twin: W(null, '🕶️', 'kính râm', ['kênh râm', 'kinh râm']) }),
        W('tv-t13-q2', '📚', 'sách vở', ['séch vở', 'xách vở'], { twin: W(null, '🩴', 'đôi dép', ['đôi dệp', 'đôi díp']) }),
        W('tv-t13-q3', '🐠', 'cá vàng', ['cá vằng', 'cá vầng'], { twin: W(null, '🏢', 'nhà tầng', ['nhà tằng', 'nhà tàng']) }),
        V('tv-t13-q4', 'búp', '🪷', ['ep', 'up', 'ip'], 'up', { speak: 'Tiếng búp trong búp sen có vần nào?', twin: V(null, 'dép', '🩴', ['ep', 'êp', 'ip'], 'ep') }),
        V('tv-t13-q5', 'chanh', '🍋', ['anh', 'ênh', 'inh'], 'anh', { twin: V(null, 'kính', '🕶️', ['anh', 'ênh', 'inh'], 'inh') }),
        V('tv-t13-q6', 'ếch', '🐸', ['ach', 'êch', 'ich'], 'êch', { twin: V(null, 'sách', '📚', ['ach', 'êch', 'ich'], 'ach') }),
        V('tv-t13-q7', 'vàng', '🐠', ['ang', 'ăng', 'âng'], 'ang', { twin: V(null, 'trăng', '🌕', ['ang', 'ăng', 'âng'], 'ăng') }),
        F('tv-t13-q8', 'Ếch con thích đọc ...', '🐸📖', ['sách', 'séch', 'sạch'], 'sách', 'Ếch con thích đọc sách.', { twin: F(null, 'Em vẽ vầng trăng ...', '🌕', ['sáng', 'sắng', 'sấng'], 'sáng', 'Em vẽ vầng trăng sáng.') }),
        F('tv-t13-q9', 'Con kênh xinh xinh chảy qua cánh ...', '🏞️', ['đồng', 'đông', 'đống'], 'đồng', 'Con kênh xinh xinh chảy qua cánh đồng.', { twin: F(null, 'Trong bếp, lũ cún con nằm ... vào bên mẹ.', '🐶', ['nép', 'nếp', 'níp'], 'nép', 'Lũ cún con múp míp nép vào bên mẹ.') }),
        c('tv-t13-q10', 'Mèo con đi học mang gì?', '🐱', ['✏️ Bút chì', '⚽ Quả bóng'], '✏️ Bút chì', 'Mèo con chỉ mang một cái bút chì và một mẩu bánh mì con con.',
          { speak: 'Bài Mèo con đi học. Mèo con mang bút chì hay quả bóng?', twin: c(null, 'Ếch cốm quên sách ở đâu?', '🐸', ['Bên bờ cỏ', 'Trên cây'], 'Bên bờ cỏ', 'Ếch cốm quên sách bên bờ cỏ.', { speak: 'Bài Ếch cốm. Ếch quên sách bên bờ cỏ hay trên cây?' }) }),
        H('tv-t13-q11', 'vần ênh', ['kênh', 'kinh', 'canh'], 'kênh', { twin: H(null, 'vần âng', ['tầng', 'tằng', 'tàng'], 'tầng') }),
        W('tv-t13-q12', '🐦', 'bìm bịp', ['bìm bìp', 'bìn bịp'], { twin: W(null, '🗓️', 'tờ lịch', ['tờ lệch', 'tờ lịt']) })
      ]
    },
    {
      id: 'tv-t14', title: 'Tuần 14: ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, yên, iêt, iêu, yêu', sub: 'Bài 61–65 • SGK trang 134–143', ready: true, perRound: 6,
      intro: [{ picture: 'ong ông ung ưng<br>iêc iên iêp &nbsp;iêng iêm yên<br>iêt iêu yêu', text: 'bánh chưng, bờ biển, tổ yến, con diều', speak: 'Bánh chưng, bờ biển, tổ yến, con diều.' }],
      questions: [
        W('tv-t14-q1', '🌊', 'bờ biển', ['bờ biểng', 'bờ bển'], { twin: W(null, '🐚', 'sò điệp', ['sò điệc', 'sò đẹp']) }),
        W('tv-t14-q2', '🪁', 'con diều', ['con dều', 'con diệu'], { twin: W(null, '🌡️', 'nhiệt kế', ['nhiệc kế', 'nhệt kế']) }),
        W('tv-t14-q3', '🌸', 'bông súng', ['bông sứng', 'bong súng'], { twin: W(null, '🐟', 'cá kiếm', ['cá kiến', 'cá kếm']) }),
        V('tv-t14-q4', 'hồng', '🌹', ['ong', 'ông', 'ung'], 'ông', { speak: 'Tiếng hồng trong bông hồng có vần nào?', twin: V(null, 'chưng', '🍙', ['ung', 'ưng', 'ông'], 'ưng', { speak: 'Tiếng chưng trong bánh chưng có vần nào?' }) }),
        V('tv-t14-q5', 'biển', '🌊', ['iêc', 'iên', 'iêp'], 'iên', { twin: V(null, 'điệp', '🐚', ['iêc', 'iên', 'iêp'], 'iêp', { speak: 'Tiếng điệp trong sò điệp có vần nào?' }) }),
        V('tv-t14-q6', 'riêng', '🍈', ['iêng', 'iêm', 'yên'], 'iêng', { speak: 'Tiếng riêng trong sầu riêng có vần nào?', twin: V(null, 'yến', '🪺', ['iêng', 'iêm', 'yên'], 'yên', { speak: 'Tiếng yến trong tổ yến có vần nào?' }) }),
        V('tv-t14-q7', 'diều', '🪁', ['iêt', 'iêu', 'yêu'], 'iêu', { twin: V(null, 'yêu', '❤️', ['iêt', 'iêu', 'yêu'], 'yêu', { speak: 'Tiếng yêu trong yêu thương có vần nào?' }) }),
        F('tv-t14-q8', 'Em yêu ... Nhờ có sách, em biết nhiều điều hay.', '📖', ['sách', 'séch', 'sạch'], 'sách', 'Em yêu sách. Nhờ có sách, em biết nhiều điều hay.', { twin: F(null, 'Cánh diều chao liệng trên bầu ...', '🪁', ['trời', 'trơi', 'trới'], 'trời', 'Cánh diều chao liệng trên bầu trời.') }),
        F('tv-t14-q9', 'Những bông hồng rung rinh trong ...', '🌹', ['gió', 'giò', 'giỏ'], 'gió', 'Những bông hồng rung rinh trong gió.', { twin: F(null, 'Biển xanh ... Những hòn đảo lớn nhỏ trùng điệp.', '🌊', ['biếc', 'biết', 'biệc'], 'biếc', 'Biển xanh biếc.') }),
        c('tv-t14-q10', 'Bố dạy Nam chơi gì?', '👨👦', ['🪁 Thả diều', '⚽ Đá bóng'], '🪁 Thả diều', 'Bố cho Nam và em chơi thả diều.',
          { speak: 'Bố dạy Nam thả diều hay đá bóng?', twin: c(null, 'Con gì có bộ lông tím biêng biếc?', '🦜', ['Yến phụng', 'Con cò'], 'Yến phụng', 'Yến phụng có bộ lông tím biêng biếc, trông rất diêm dúa.', { speak: 'Con gì có bộ lông tím biêng biếc, yến phụng hay con cò?' }) }),
        H('tv-t14-q11', 'vần iêt', ['biết', 'biếc', 'biển'], 'biết', { twin: H(null, 'vần ung', ['rung', 'rừng', 'rong'], 'rung') }),
        W('tv-t14-q12', '🎆', 'tiếng trống', ['tiến trống', 'tiếng trông'], { speak: 'tiếng trống. Con chọn chữ tiếng trống nhé.', twin: W(null, '🌳', 'khu rừng', ['khu rưng', 'khu rùng']) })
      ]
    },
    {
      id: 'tv-t15', title: 'Tuần 15: uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu', sub: 'Bài 66–70 • SGK trang 144–153', ready: false, perRound: 6,
      intro: [{ picture: 'uôi uôm &nbsp;uôc uôt<br>uôn uông &nbsp;ươi ươu', text: 'con suối, con chuột, buồng chuối, quả bưởi', speak: 'Con suối, con chuột, buồng chuối, quả bưởi.' }],
      questions: [
        W('tv-t15-q1', '🐭', 'con chuột', ['con chuộc', 'con chột'], { twin: W(null, '💊', 'viên thuốc', ['viên thuốt', 'viên thốc']) }),
        W('tv-t15-q2', '🍌', 'buồng chuối', ['buồn chuối', 'buồng chối'], { twin: W(null, '🔔', 'quả chuông', ['quả chuôn', 'quả chông']) }),
        W('tv-t15-q3', '🐌', 'ốc bươu', ['ốc bưu', 'ốc bươi'], { twin: W(null, '🔥', 'ngọn đuốc', ['ngọn đuốt', 'ngọn đốc']) }),
        V('tv-t15-q4', 'suối', '🏞️', ['uôi', 'uôm', 'ươi'], 'uôi', { speak: 'Tiếng suối trong con suối có vần nào?', twin: V(null, 'buồm', '⛵', ['uôi', 'uôm', 'uôn'], 'uôm', { speak: 'Tiếng buồm trong cánh buồm có vần nào?' }) }),
        V('tv-t15-q5', 'chuột', '🐭', ['uôc', 'uôt', 'uôn'], 'uôt', { twin: V(null, 'thuốc', '💊', ['uôc', 'uôt', 'uông'], 'uôc', { speak: 'Tiếng thuốc trong viên thuốc có vần nào?' }) }),
        V('tv-t15-q6', 'chuông', '🔔', ['uôn', 'uông', 'ương'], 'uông', { twin: V(null, 'cuộn', '🧵', ['uôn', 'uông', 'uôm'], 'uôn', { speak: 'Tiếng cuộn trong cuộn chỉ có vần nào?' }) }),
        V('tv-t15-q7', 'bưởi', '🍈', ['ươi', 'ươu', 'uôi'], 'ươi', { speak: 'Tiếng bưởi trong quả bưởi có vần nào?', twin: V(null, 'hươu', '🦌', ['ươi', 'ươu', 'iêu'], 'ươu') }),
        F('tv-t15-q8', 'Thuyền buồm xuôi theo chiều ...', '⛵', ['gió', 'giò', 'giỏ'], 'gió', 'Thuyền buồm xuôi theo chiều gió.', { twin: F(null, 'Chuồn chuồn bay qua các luống ...', '🥬', ['rau', 'râu', 'rao'], 'rau', 'Chuồn chuồn bay qua các luống rau.') }),
        F('tv-t15-q9', 'Mẹ vuốt tóc và buộc ... cho Hà.', '🎀', ['nơ', 'no', 'nô'], 'nơ', 'Mẹ vuốt tóc và buộc nơ cho Hà.', { twin: F(null, 'Đôi chim khướu hót ...', '🐦', ['vang', 'vàng', 'vâng'], 'vang', 'Đôi chim khướu hót vang.') }),
        c('tv-t15-q10', 'Con vật có cái bướu to trên lưng là con gì?', '🐪', ['🐪 Lạc đà', '🐄 Con bò'], '🐪 Lạc đà', 'Lạc đà có cái bướu to trên lưng.',
          { speak: 'Con vật có cái bướu to trên lưng là lạc đà hay con bò?', twin: c(null, 'Chim nào biết bắt chước tiếng người?', '🐦', ['Chim khướu', 'Chim sẻ'], 'Chim khướu', 'Chim khướu biết bắt chước tiếng người.', { speak: 'Chim khướu hay chim sẻ biết bắt chước tiếng người?' }) }),
        H('tv-t15-q11', 'vần uôm', ['muỗm', 'muỗi', 'muốn'], 'muỗm', { twin: H(null, 'vần ươu', ['hươu', 'người', 'buổi'], 'hươu') }),
        W('tv-t15-q12', '😄', 'tươi cười', ['tưởi cười', 'tươi cuời'], { twin: W(null, '🥭', 'quả muỗm', ['quả muỗi', 'quả mõm']) })
      ]
    },
    {
      id: 'tv-t16', title: 'Tuần 16: ươc, ươt, ươm, ươp, ươn, ương, oa, oe', sub: 'Bài 71–75 • SGK trang 154–163', ready: false, perRound: 6,
      intro: [{ picture: 'ươc ươt &nbsp;ươm ươp<br>ươn ương &nbsp;oa oe', text: 'thước kẻ, con bướm, con đường, đoá hoa', speak: 'Thước kẻ, con bướm, con đường, đóa hoa.' }],
      questions: [
        W('tv-t16-q1', '📏', 'thước kẻ', ['thướt kẻ', 'thức kẻ'], { twin: W(null, '🏄', 'lướt ván', ['lước ván', 'lướt vánh']) }),
        W('tv-t16-q2', '🦋', 'con bướm', ['con bướp', 'con búm'], { twin: W(null, '🛣️', 'con đường', ['con đườn', 'con đừng']) }),
        W('tv-t16-q3', '🌹', 'đoá hoa', ['đoá hao', 'đoé hoa'], { twin: W(null, '👗', 'váy xoè', ['váy xoà', 'vay xoè']) }),
        V('tv-t16-q4', 'thước', '📏', ['ươc', 'ươt', 'ương'], 'ươc', { twin: V(null, 'lướt', '🏄', ['ươc', 'ươt', 'ươp'], 'ươt', { speak: 'Tiếng lướt trong lướt ván có vần nào?' }) }),
        V('tv-t16-q5', 'bướm', '🦋', ['ươm', 'ươp', 'ươn'], 'ươm', { twin: V(null, 'mướp', '🥒', ['ươm', 'ươp', 'ươc'], 'ươp', { speak: 'Tiếng mướp trong giàn mướp có vần nào?' }) }),
        V('tv-t16-q6', 'vườn', '🏡', ['ươn', 'ương', 'uôn'], 'ươn', { speak: 'Tiếng vườn trong khu vườn có vần nào?', twin: V(null, 'sương', '💧', ['ươn', 'ương', 'uông'], 'ương', { speak: 'Tiếng sương trong hạt sương có vần nào?' }) }),
        V('tv-t16-q7', 'hoa', '🌸', ['oa', 'oe', 'ao'], 'oa', { twin: V(null, 'xoè', '👗', ['oa', 'oe', 'eo'], 'oe', { speak: 'Tiếng xòe trong váy xòe có vần nào?' }) }),
        F('tv-t16-q8', 'Hà ước được lướt sóng ...', '🌊', ['biển', 'biến', 'biền'], 'biển', 'Hà ước được lướt sóng biển.', { twin: F(null, 'Hoa mướp vàng ươm, bướm bay ... rờn.', '🦋', ['rập', 'rặp', 'rạp'], 'rập', 'Bướm bay rập rờn.') }),
        F('tv-t16-q9', 'Các loài hoa đua nhau khoe ...', '💐', ['sắc', 'sác', 'sấc'], 'sắc', 'Các loài hoa đua nhau khoe sắc.', { twin: F(null, 'Khắp vườn, hoa toả hương ngào ...', '🌸', ['ngạt', 'ngặt', 'ngật'], 'ngạt', 'Khắp vườn, hoa tỏa hương ngào ngạt.') }),
        c('tv-t16-q10', 'Ai tung đám mây bông?', '☀️☁️', ['Mặt trời', 'Chú mèo'], 'Mặt trời', 'Mặt trời tỉnh giấc, tung đám mây bông.',
          { speak: 'Trong bài thơ Buổi sớm, mặt trời tỉnh giấc, tung đám mây bông, vươn vai thức dậy. Ai tung đám mây bông?',
            twin: c(null, 'Chim nào kêu “chích choè”?', '🐦', ['Chích choè', 'Bồ câu'], 'Chích choè', 'Chim chích chòe.', { speak: 'Con chim tên là chích chòe hay bồ câu? Nghe này: chích chòe.' }) }),
        H('tv-t16-q11', 'vần ương', ['đường', 'đườn', 'đuông'], 'đường', { twin: H(null, 'vần oe', ['khoẻ', 'khoả', 'khẻo'], 'khoẻ') }),
        W('tv-t16-q12', '💊', 'dược sĩ', ['dượt sĩ', 'dực sĩ'], { twin: W(null, '🚗', 'nườm nượp', ['nườm nướp', 'nờm nợp'], { speak: 'nườm nượp, xe đi nườm nượp. Con chọn chữ nườm nượp nhé.' }) })
      ]
    },
    {
      id: 'tv-t17', title: 'Tuần 17: oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt', sub: 'Bài 76–80 • SGK trang 164–173', ready: false, perRound: 6,
      intro: [{ picture: 'oan oăn oat oăt<br>oai uê uy &nbsp;uân uât<br>uyên uyêt', text: 'tóc xoăn, tàu thuỷ, mùa xuân, con thuyền', speak: 'Tóc xoăn, tàu thủy, mùa xuân, con thuyền.' }],
      questions: [
        W('tv-t17-q1', '🚢', 'tàu thuỷ', ['tàu thủi', 'tàu thụy'], { twin: W(null, '⛵', 'con thuyền', ['con thuyển', 'con thiền']) }),
        W('tv-t17-q2', '🥋', 'võ thuật', ['võ thuậc', 'võ thật'], { twin: W(null, '🌸', 'mùa xuân', ['mùa xuâng', 'mùa xun']) }),
        W('tv-t17-q3', '🥔', 'khoai sọ', ['khoái sọ', 'khai sọ'], { twin: W(null, '🌙', 'trăng khuyết', ['trăng khuyếc', 'trăng khuết']) }),
        V('tv-t17-q4', 'xoăn', '👧', ['oan', 'oăn', 'oat'], 'oăn', { speak: 'Tiếng xoăn trong tóc xoăn có vần nào?', twin: V(null, 'hoạt', '🎬', ['oan', 'oat', 'oăt'], 'oat', { speak: 'Tiếng hoạt trong hoạt hình có vần nào?' }) }),
        V('tv-t17-q5', 'thuỷ', '🚢', ['oai', 'uê', 'uy'], 'uy', { speak: 'Tiếng thủy trong tàu thủy có vần nào?', twin: V(null, 'khoai', '🥔', ['oai', 'uê', 'uy'], 'oai') }),
        V('tv-t17-q6', 'xuân', '🌸', ['uân', 'uât', 'uyên'], 'uân', { twin: V(null, 'thuật', '🥋', ['uân', 'uât', 'uyêt'], 'uât', { speak: 'Tiếng thuật trong võ thuật có vần nào?' }) }),
        V('tv-t17-q7', 'thuyền', '⛵', ['uân', 'uyên', 'uyêt'], 'uyên', { twin: V(null, 'tuyết', '❄️', ['uyên', 'uyêt', 'uât'], 'uyêt') }),
        F('tv-t17-q8', 'Bà kể chuyện hay ...', '👵', ['tuyệt', 'tuyện', 'tuật'], 'tuyệt', 'Bà kể chuyện hay tuyệt.', { twin: F(null, 'Chúng em xem chương trình nghệ thuật chào ...', '🎭', ['xuân', 'xuâng', 'xuyên'], 'xuân', 'Chào xuân.') }),
        F('tv-t17-q9', 'Trên phim hoạt hình, voi bước khoan ...', '🐘', ['thai', 'thái', 'thải'], 'thai', 'Voi bước khoan thai.', { twin: F(null, 'Xuân về, đào nở thắm, quất trĩu ...', '🍊', ['quả', 'qua', 'quà'], 'quả', 'Xuân về, đào nở thắm, quất trĩu quả.') }),
        c('tv-t17-q10', 'Trong bài Trăng sáng, trăng tròn như cái gì?', '🌕', ['🍽️ Cái đĩa', '⚽ Quả bóng'], '🍽️ Cái đĩa', 'Trăng tròn như cái đĩa.',
          { speak: 'Trong bài thơ Trăng sáng, trăng tròn như cái đĩa hay quả bóng?', twin: c(null, 'Trăng khuyết trông giống cái gì?', '🌙', ['⛵ Con thuyền', '🍽️ Cái đĩa'], '⛵ Con thuyền', 'Trăng khuyết trông giống con thuyền trôi.', { speak: 'Những hôm trăng khuyết, trăng trông giống con thuyền hay cái đĩa?' }) }),
        H('tv-t17-q11', 'vần uê', ['huệ', 'huy', 'hoa'], 'huệ', { twin: H(null, 'vần oan', ['toán', 'toát', 'tuấn'], 'toán') }),
        W('tv-t17-q12', '🌴', 'vạn tuế', ['vạn tuể', 'vạn tế'])
      ]
    },
    {
      id: 'tv-t18', title: 'Tuần 18: Ôn tập cuối học kì 1', sub: 'Bài 81–83, Đánh giá cuối HK • SGK trang 174–181', ready: false, perRound: 6,
      intro: [{ picture: 'c / k &nbsp; g / gh &nbsp; ng / ngh', text: 'k, gh, ngh đi với e, ê, i', speak: 'Nhớ nhé: ca, gờ kép, ngờ kép đi với e, ê, i.' }],
      questions: [
        T('tv-t18-q1', '🐦', 'con cò', 'con kò', 'Trước o ta viết c: cò.', { speak: 'con cò. Chữ nào viết đúng?', twin: T(null, '🦎', 'chữ kí', 'chữ cí', 'Trước i ta viết k: kí.', { speak: 'chữ kí. Chữ nào viết đúng?' }) }),
        T('tv-t18-q2', '🪑', 'ghế gỗ', 'gế gỗ', 'Trước ê ta viết gh: ghế.', { speak: 'ghế gỗ. Chữ nào viết đúng?', twin: T(null, '🦀', 'con ghẹ', 'con gẹ', 'Trước e ta viết gh: ghẹ.', { speak: 'con ghẹ. Chữ nào viết đúng?' }) }),
        T('tv-t18-q3', '🐃', 'con nghé', 'con ngé', 'Trước e ta viết ngh: nghé.', { speak: 'con nghé. Chữ nào viết đúng?', twin: T(null, '', 'ngõ nhỏ', 'nghõ nhỏ', 'Trước o ta viết ng: ngõ.', { speak: 'ngõ nhỏ. Chữ nào viết đúng?' }) }),
        W('tv-t18-q4', '🐪', 'lạc đà', ['lạc đá', 'lặc đà'], { twin: W(null, '🐢', 'con rùa', ['con rừa', 'con rủa']) }),
        W('tv-t18-q5', '🦔', 'con nhím', ['con nhúm', 'con nhiếm'], { twin: W(null, '🐺', 'chó sói', ['chó sối', 'chó soi']) }),
        H('tv-t18-q6', 'vần ăng', ['trắng', 'trang', 'trưng'], 'trắng', { twin: H(null, 'vần ao', ['hoa', 'đào', 'đầu'], 'đào') }),
        c('tv-t18-q7', 'Tiếng nào cùng vần với “một”?', '1️⃣', ['tốt', 'mát', 'mít'], 'tốt', 'Một và tốt cùng có vần ôt.',
          { speak: 'Tiếng nào cùng vần với tiếng một?', twin: c(null, 'Tiếng nào cùng vần với “hai”?', '2️⃣', ['mai', 'may', 'hay'], 'mai', 'Hai và mai cùng có vần ai.', { speak: 'Tiếng nào cùng vần với tiếng hai?' }) }),
        c('tv-t18-q8', 'Tiếng nào cùng vần với “ngày”?', '📅', ['nảy', 'nai', 'nấy'], 'nảy', 'Ngày và nảy cùng có vần ay.',
          { speak: 'Tiếng nào cùng vần với tiếng ngày?', twin: c(null, 'Tiếng nào có vần anh?', '🌿', ['xanh', 'xinh', 'xênh'], 'xanh', 'Xanh có vần anh.', { speak: 'Tiếng nào có vần anh: xanh, xinh, hay xênh?' }) }),
        F('tv-t18-q9', 'Hoa đào trước ...', '🌸', ['ngõ', 'nghõ', 'ngỏ'], 'ngõ', 'Hoa đào trước ngõ, cười tươi sáng hồng.', { twin: F(null, 'Tết đang vào ...', '🧧', ['nhà', 'nha', 'nhá'], 'nhà', 'Tết đang vào nhà.') }),
        c('tv-t18-q10', 'Thấy voi to lớn sợ con vật nhỏ bé, hổ làm gì?', '🐯', ['Bỏ chạy', 'Ngủ'], 'Bỏ chạy', 'Hổ sợ quá, liền bỏ chạy.',
          { speak: 'Truyện Voi, hổ và khỉ. Hổ sợ quá thì bỏ chạy hay đi ngủ?', twin: c(null, 'Ai bày mưu giúp voi?', '🐘', ['🐒 Khỉ', '🐯 Hổ'], '🐒 Khỉ', 'Khỉ bày mưu giúp voi.', { speak: 'Truyện Voi, hổ và khỉ. Ai bày mưu giúp voi, khỉ hay hổ?' }) }),
        c('tv-t18-q11', 'Kiến báo tin cho nhau bằng gì?', '🐜', ['Chạm râu', 'Kêu to'], 'Chạm râu', 'Gặp kiến trong đàn, nó chạm râu để báo tin.',
          { speak: 'Bài Đàn kiến. Kiến báo tin bằng cách chạm râu hay kêu to?', twin: c(null, 'Đàn kiến mang gì về tổ?', '🐜', ['🍞 Mẩu bánh', '🍎 Quả táo'], '🍞 Mẩu bánh', 'Cả đàn kiến xúm xít khiêng mẩu bánh về tổ.', { speak: 'Đàn kiến khiêng mẩu bánh hay quả táo về tổ?' }) }),
        W('tv-t18-q12', '🌈', 'cầu vồng', ['cầu vông', 'càu vồng'], { twin: W(null, '🌺', 'hoa giấy', ['hoa dấy', 'hoa giây']) })
      ]
    }
  ]);
})();
