/* Dữ liệu bài học — Học Vui Lớp 1
 * Chỉ soạn bài từ ảnh SGK / vở bài tập phụ huynh gửi (xem CLAUDE.md).
 * Môn "Bài thử" (demo: true) chỉ để kiểm tra giao diện — XÓA khi có bài thật.
 *
 * Cấu trúc một bài:
 * { id, title, sub, ready: true|false, perRound: 6, intro: [{ text, speak, picture }], questions: [...] }
 * Cấu trúc một câu:
 *   choice   : { id, type:'choice', prompt, speak, picture, options:[...], answer:'giá trị đúng', explain, twin }
 *   number   : { id, type:'number', prompt, speak, picture, answer: 5, explain, twin }
 *   truefalse: { id, type:'truefalse', prompt, speak, picture, answer: true|false, explain, twin }
 *   nghe TA  : { id, type:'choice', listen:'cat', lang:'en-US', prompt, options:['🐶','🐱'], answer:'🐱', explain }
 */
/* Hàm viết tắt cho các file môn học (toan.js, tieng-viet.js, tieng-anh.js).
 * Câu đọc to (speak) mặc định = prompt; muốn khác thì truyền x = { speak: '...' }.
 * x còn dùng cho: twin (câu tương tự để ôn), keepOrder, lang.
 *   Q.c (id, prompt, picture, options, answer, explain, x)  → chọn 1 ô
 *   Q.n (id, prompt, picture, answer, explain, x)           → bấm số
 *   Q.tf(id, prompt, picture, true|false, explain, x)       → Đúng / Sai
 *   Q.en(id, từ tiếng Anh, options (hình), answer, explain, x) → nghe tiếng Anh chọn hình
 * Câu twin viết y như câu chính nhưng id = null. */
window.Q = {
  c: (id, p, pic, options, answer, explain, x) => Object.assign({ id, type: 'choice', prompt: p, speak: p, picture: pic, options, answer, explain }, x),
  n: (id, p, pic, answer, explain, x) => Object.assign({ id, type: 'number', prompt: p, speak: p, picture: pic, answer, explain }, x),
  tf: (id, p, pic, answer, explain, x) => Object.assign({ id, type: 'truefalse', prompt: p, speak: p, picture: pic, answer, explain }, x),
  en: (id, word, options, answer, explain, x) => Object.assign({ id, type: 'choice', listen: word, lang: 'en-US', prompt: 'Nghe rồi chọn hình đúng.', speak: 'Con nghe rồi chọn hình đúng.', options, answer, explain }, x)
};
/* Gắn danh sách bài vào môn: Q_add('toan', [ ...bài ]) */
window.Q_add = function (sid, lessons) {
  const s = window.LOP1_SUBJECTS.find(x => x.id === sid);
  if (s) s.lessons = s.lessons.concat(lessons);
};
window.LOP1_SUBJECTS = [
  { id: 'toan', name: 'Toán', icon: '🔢', color: '#4361ee', lessons: [] },
  { id: 'tieng-viet', name: 'Tiếng Việt', icon: '📖', color: '#e63946', lessons: [] },
  { id: 'tieng-anh', name: 'Tiếng Anh', icon: '🔤', color: '#2a9d8f', lessons: [] }
];
