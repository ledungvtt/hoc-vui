/* Tiếng Anh 1 (Kết nối tri thức — Global Success) — Học kì 1: Unit 1–8
 * Từ vựng, âm (phonics) và mẫu câu lấy đúng theo Book map trang 4 và các trang bài học. */
(function () {
  const { en } = window.Q;
  /* L: nghe từ → chọn chữ cái đầu (phonics) */
  const L = (id, word, opts, ans, x) => en(id, word, opts, ans, 'Từ ' + word + ' bắt đầu bằng chữ ' + ans + '.',
    Object.assign({ prompt: 'Nghe từ, chọn chữ cái đầu.', speak: 'Con nghe rồi chọn chữ cái đầu tiên.' }, x));

  Q_add('tieng-anh', [
    {
      id: 'ta-u12', title: 'Unit 1–2: ball, bike, book • cake, car, cup, cat', sub: 'Chữ Bb, Cc • SGK trang 6–13', ready: true, perRound: 6,
      intro: [{ picture: '🏀 🚲 📕<br>🍰 🚗 ☕ 🐱', text: 'Hi, I’m Bill. • I have a car.', speak: 'Unit 1 và 2. Con nghe tiếng Anh rồi chọn hình nhé.' }],
      questions: [
        en('ta-u12-q1', 'ball', ['🏀', '🚲', '📕'], '🏀', 'Ball là quả bóng.', { twin: en(null, 'ball', ['📕', '🏀', '🐱'], '🏀', 'Ball là quả bóng.') }),
        en('ta-u12-q2', 'bike', ['🚗', '🚲', '☕'], '🚲', 'Bike là xe đạp.', { twin: en(null, 'bike', ['🚲', '🏀', '🍰'], '🚲', 'Bike là xe đạp.') }),
        en('ta-u12-q3', 'book', ['📕', '🍰', '🏀'], '📕', 'Book là quyển sách.', { twin: en(null, 'book', ['🚗', '📕', '☕'], '📕', 'Book là quyển sách.') }),
        en('ta-u12-q4', 'cake', ['☕', '🍰', '🐱'], '🍰', 'Cake là cái bánh ngọt.', { twin: en(null, 'cake', ['🍰', '🚲', '🚗'], '🍰', 'Cake là cái bánh ngọt.') }),
        en('ta-u12-q5', 'car', ['🚗', '🚲', '🐱'], '🚗', 'Car là ô tô.', { twin: en(null, 'car', ['📕', '☕', '🚗'], '🚗', 'Car là ô tô.') }),
        en('ta-u12-q6', 'cup', ['🍰', '☕', '🏀'], '☕', 'Cup là cái cốc.', { twin: en(null, 'cup', ['☕', '🐱', '📕'], '☕', 'Cup là cái cốc.') }),
        en('ta-u12-q7', 'cat', ['🐶', '🐱', '🚗'], '🐱', 'Cat là con mèo.', { twin: en(null, 'cat', ['🐱', '🍰', '🚲'], '🐱', 'Cat là con mèo.') }),
        L('ta-u12-q8', 'ball', ['B', 'C'], 'B', { twin: L(null, 'bike', ['C', 'B'], 'B') }),
        L('ta-u12-q9', 'cat', ['B', 'C'], 'C', { twin: L(null, 'cup', ['C', 'B'], 'C') }),
        en('ta-u12-q10', 'I have a car.', ['🍰', '🚗', '☕'], '🚗', 'I have a car: Tớ có một chiếc ô tô.', { twin: en(null, 'I have a cat.', ['🐱', '🚗', '🏀'], '🐱', 'I have a cat: Tớ có một con mèo.') }),
        en('ta-u12-q11', 'Bye, Bill.', ['👋 Tạm biệt', '🙇 Cảm ơn'], '👋 Tạm biệt', 'Bye nghĩa là tạm biệt.', { prompt: 'Nghe rồi chọn nghĩa đúng.', speak: 'Con nghe rồi chọn nghĩa đúng.', twin: en(null, 'Hi, I’m Bill.', ['👋 Xin chào', '😴 Đi ngủ'], '👋 Xin chào', 'Hi nghĩa là xin chào.', { prompt: 'Nghe rồi chọn nghĩa đúng.', speak: 'Con nghe rồi chọn nghĩa đúng.' }) })
      ]
    },
    {
      id: 'ta-u34', title: 'Unit 3–4: apple, bag, can, hat • dog, door, duck', sub: 'Chữ Aa, Dd • SGK trang 14–22', ready: true, perRound: 6,
      intro: [{ picture: '🍎 👜 🥫 👒<br>🐶 🚪 🦆', text: 'This is my bag. • This is a dog.', speak: 'Unit 3 và 4. Con nghe tiếng Anh rồi chọn hình nhé.' }],
      questions: [
        en('ta-u34-q1', 'apple', ['🍎', '👜', '🦆'], '🍎', 'Apple là quả táo.', { twin: en(null, 'apple', ['👒', '🍎', '🐶'], '🍎', 'Apple là quả táo.') }),
        en('ta-u34-q2', 'bag', ['👒', '👜', '🥫'], '👜', 'Bag là cái túi.', { twin: en(null, 'bag', ['👜', '🚪', '🍎'], '👜', 'Bag là cái túi.') }),
        en('ta-u34-q3', 'can', ['🥫', '🍎', '🚪'], '🥫', 'Can là cái lon.', { twin: en(null, 'can', ['🦆', '🥫', '👒'], '🥫', 'Can là cái lon.') }),
        en('ta-u34-q4', 'hat', ['👜', '🐶', '👒'], '👒', 'Hat là cái mũ.', { twin: en(null, 'hat', ['👒', '🥫', '🦆'], '👒', 'Hat là cái mũ.') }),
        en('ta-u34-q5', 'dog', ['🐱', '🐶', '🦆'], '🐶', 'Dog là con chó.', { twin: en(null, 'dog', ['🐶', '🚪', '🍎'], '🐶', 'Dog là con chó.') }),
        en('ta-u34-q6', 'door', ['🚪', '👜', '🐶'], '🚪', 'Door là cái cửa.', { twin: en(null, 'door', ['👒', '🦆', '🚪'], '🚪', 'Door là cái cửa.') }),
        en('ta-u34-q7', 'duck', ['🐶', '🦆', '🐱'], '🦆', 'Duck là con vịt.', { twin: en(null, 'duck', ['🦆', '🍎', '🥫'], '🦆', 'Duck là con vịt.') }),
        L('ta-u34-q8', 'apple', ['A', 'D', 'B'], 'A', { twin: L(null, 'apple', ['C', 'A', 'D'], 'A') }),
        L('ta-u34-q9', 'duck', ['A', 'D', 'C'], 'D', { twin: L(null, 'dog', ['D', 'B', 'A'], 'D') }),
        en('ta-u34-q10', 'This is my bag.', ['👜', '👒', '🍎'], '👜', 'This is my bag: Đây là cái túi của tớ.', { twin: en(null, 'This is a dog.', ['🦆', '🐶', '🐱'], '🐶', 'This is a dog: Đây là một con chó.') }),
        en('ta-u34-q11', 'There’s an apple in the bag.', ['🍎👜', '🐱👒'], '🍎👜', 'Có một quả táo trong túi.', { twin: en(null, 'There’s a cat on the hat.', ['🐱👒', '🍎👜'], '🐱👒', 'Có một con mèo trên cái mũ.') })
      ]
    },
    {
      id: 'ta-u56', title: 'Unit 5–6: chicken, chips, fish, milk • bell, pen, pencil, red', sub: 'Chữ Ii, Ee • SGK trang 23–30', ready: true, perRound: 6,
      intro: [{ picture: '🍗 🍟 🐟 🥛<br>🔔 🖊️ ✏️ 🟥', text: 'I like milk. • It’s a red pen.', speak: 'Unit 5 và 6. Con nghe tiếng Anh rồi chọn hình nhé.' }],
      questions: [
        en('ta-u56-q1', 'chicken', ['🍗', '🐟', '🥛'], '🍗', 'Chicken là thịt gà.', { twin: en(null, 'chicken', ['🍟', '🍗', '🔔'], '🍗', 'Chicken là thịt gà.') }),
        en('ta-u56-q2', 'chips', ['🥛', '🍟', '🐟'], '🍟', 'Chips là khoai tây chiên.', { twin: en(null, 'chips', ['🍟', '✏️', '🍗'], '🍟', 'Chips là khoai tây chiên.') }),
        en('ta-u56-q3', 'fish', ['🐟', '🍗', '🔔'], '🐟', 'Fish là con cá.', { twin: en(null, 'fish', ['🥛', '🖊️', '🐟'], '🐟', 'Fish là con cá.') }),
        en('ta-u56-q4', 'milk', ['🍟', '🥛', '🖊️'], '🥛', 'Milk là sữa.', { twin: en(null, 'milk', ['🥛', '🐟', '🔔'], '🥛', 'Milk là sữa.') }),
        en('ta-u56-q5', 'bell', ['🔔', '✏️', '🍗'], '🔔', 'Bell là cái chuông.', { twin: en(null, 'bell', ['🖊️', '🔔', '🥛'], '🔔', 'Bell là cái chuông.') }),
        en('ta-u56-q6', 'pen', ['✏️', '🖊️', '🔔'], '🖊️', 'Pen là cái bút mực.', { twin: en(null, 'pen', ['🖊️', '🐟', '🍟'], '🖊️', 'Pen là cái bút mực.') }),
        en('ta-u56-q7', 'pencil', ['🖊️', '🔔', '✏️'], '✏️', 'Pencil là cái bút chì.', { twin: en(null, 'pencil', ['✏️', '🥛', '🍗'], '✏️', 'Pencil là cái bút chì.') }),
        en('ta-u56-q8', 'red', ['🟥', '🟦', '🟩'], '🟥', 'Red là màu đỏ.', { twin: en(null, 'red', ['🟨', '🟥', '🟦'], '🟥', 'Red là màu đỏ.') }),
        L('ta-u56-q9', 'fish', ['I', 'E', 'A'], 'I', { prompt: 'Nghe từ, chọn chữ cái có trong từ.', speak: 'Con nghe rồi chọn chữ cái có trong từ.', explain: 'Fish có chữ i.', twin: L(null, 'milk', ['E', 'I', 'A'], 'I', { prompt: 'Nghe từ, chọn chữ cái có trong từ.', speak: 'Con nghe rồi chọn chữ cái có trong từ.', explain: 'Milk có chữ i.' }) }),
        L('ta-u56-q10', 'bell', ['I', 'E', 'D'], 'E', { prompt: 'Nghe từ, chọn chữ cái có trong từ.', speak: 'Con nghe rồi chọn chữ cái có trong từ.', explain: 'Bell có chữ e.', twin: L(null, 'red', ['E', 'A', 'I'], 'E', { prompt: 'Nghe từ, chọn chữ cái có trong từ.', speak: 'Con nghe rồi chọn chữ cái có trong từ.', explain: 'Red có chữ e.' }) }),
        en('ta-u56-q11', 'I like milk.', ['🥛', '🐟', '🍟'], '🥛', 'I like milk: Tớ thích sữa.', { twin: en(null, 'I like fish.', ['🍗', '🐟', '🥛'], '🐟', 'I like fish: Tớ thích cá.') }),
        en('ta-u56-q12', 'It’s a red pen.', ['🖊️🟥', '✏️🟦'], '🖊️🟥', 'Đó là một cái bút mực màu đỏ.', { twin: en(null, 'It’s a red pencil.', ['🖊️🟦', '✏️🟥'], '✏️🟥', 'Đó là một cái bút chì màu đỏ.') })
      ]
    },
    {
      id: 'ta-u78', title: 'Unit 7–8: garden, gate, girl, goat • hair, hand, head, horse', sub: 'Chữ Gg, Hh • SGK trang 31–39', ready: false, perRound: 6,
      intro: [{ picture: '🌳🌷 👧 🐐<br>💇 ✋ 🐴', text: 'There’s a garden. • Touch your hair.', speak: 'Unit 7 và 8. Con nghe tiếng Anh rồi chọn hình nhé.' }],
      questions: [
        en('ta-u78-q1', 'girl', ['👧', '🐐', '🐴'], '👧', 'Girl là bạn gái.', { twin: en(null, 'girl', ['✋', '👧', '🌳🌷'], '👧', 'Girl là bạn gái.') }),
        en('ta-u78-q2', 'goat', ['🐴', '🐐', '🦆'], '🐐', 'Goat là con dê.', { twin: en(null, 'goat', ['🐐', '👧', '✋'], '🐐', 'Goat là con dê.') }),
        en('ta-u78-q3', 'garden', ['🌳🌷', '🚪', '🐐'], '🌳🌷', 'Garden là khu vườn.', { twin: en(null, 'garden', ['👧', '🌳🌷', '🐴'], '🌳🌷', 'Garden là khu vườn.') }),
        en('ta-u78-q4', 'horse', ['🐐', '🐴', '🐶'], '🐴', 'Horse là con ngựa.', { twin: en(null, 'horse', ['🐴', '✋', '👧'], '🐴', 'Horse là con ngựa.') }),
        en('ta-u78-q5', 'hand', ['✋', '💇', '🐴'], '✋', 'Hand là bàn tay.', { twin: en(null, 'hand', ['🐐', '✋', '🌳🌷'], '✋', 'Hand là bàn tay.') }),
        en('ta-u78-q6', 'hair', ['✋', '💇', '👒'], '💇', 'Hair là mái tóc.', { twin: en(null, 'hair', ['💇', '🐴', '🐐'], '💇', 'Hair là mái tóc.') }),
        L('ta-u78-q7', 'goat', ['G', 'H', 'D'], 'G', { twin: L(null, 'girl', ['H', 'G', 'B'], 'G') }),
        L('ta-u78-q8', 'horse', ['G', 'H', 'A'], 'H', { twin: L(null, 'hand', ['H', 'D', 'G'], 'H') }),
        en('ta-u78-q9', 'Touch your hair.', ['💇', '✋', '🐴'], '💇', 'Touch your hair: Chạm vào tóc của con.', { twin: en(null, 'Touch your hand.', ['🐐', '✋', '💇'], '✋', 'Touch your hand: Chạm vào tay của con.') }),
        en('ta-u78-q10', 'There’s a garden.', ['🌳🌷', '🚗', '🐱'], '🌳🌷', 'There’s a garden: Có một khu vườn.', { twin: en(null, 'There’s a goat.', ['🐶', '🐐', '🦆'], '🐐', 'There’s a goat: Có một con dê.') })
      ]
    }
  ]);
})();
