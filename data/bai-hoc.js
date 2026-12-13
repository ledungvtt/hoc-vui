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
window.LOP1_SUBJECTS = [
  { id: 'toan', name: 'Toán', icon: '🔢', color: '#4361ee', lessons: [] },
  { id: 'tieng-viet', name: 'Tiếng Việt', icon: '📖', color: '#e63946', lessons: [] },
  { id: 'tieng-anh', name: 'Tiếng Anh', icon: '🔤', color: '#2a9d8f', lessons: [] },
  {
    id: 'bai-thu', name: 'Bài thử', icon: '🧪', color: '#8d99ae', demo: true,
    lessons: [
      {
        id: 'thu-1', title: 'Thử các kiểu câu hỏi', sub: 'Để bố mẹ kiểm tra app trên iPhone', ready: true, perRound: 5,
        intro: [
          { picture: '👆', text: 'Bấm 🔊 để nghe đọc đề.', speak: 'Con bấm vào cái loa để nghe đọc đề nhé.' },
          { picture: '⭐', text: 'Làm đúng được sao vàng!', speak: 'Làm đúng con sẽ được sao vàng.' }
        ],
        questions: [
          {
            id: 'thu-1-q1', type: 'choice', picture: '🍎🍎🍎',
            prompt: 'Có mấy quả táo?', speak: 'Có mấy quả táo?',
            options: ['2', '3', '4', '5'], answer: '3', explain: 'Con đếm từng quả: một, hai, ba. Có ba quả táo.',
            twin: { type: 'choice', picture: '🍌🍌🍌🍌', prompt: 'Có mấy quả chuối?', speak: 'Có mấy quả chuối?', options: ['3', '4', '5', '6'], answer: '4', explain: 'Con đếm: một, hai, ba, bốn. Có bốn quả chuối.' }
          },
          {
            id: 'thu-1-q2', type: 'number', picture: '⭐⭐⭐⭐⭐',
            prompt: 'Đếm ngôi sao rồi bấm số.', speak: 'Con đếm xem có mấy ngôi sao, rồi bấm số.',
            answer: 5, explain: 'Một, hai, ba, bốn, năm. Có năm ngôi sao.'
          },
          {
            id: 'thu-1-q3', type: 'truefalse', picture: '🐶',
            prompt: 'Đây là con mèo. Đúng hay sai?', speak: 'Đây là con mèo. Đúng hay sai?',
            answer: false, explain: 'Đây là con chó, không phải con mèo.'
          },
          {
            id: 'thu-1-q4', type: 'choice', keepOrder: true,
            prompt: 'Số nào lớn hơn?', speak: 'Số nào lớn hơn: bốn hay bảy?',
            options: ['4', '7'], answer: '7', explain: 'Bảy lớn hơn bốn.'
          },
          {
            id: 'thu-1-q5', type: 'choice', listen: 'cat', lang: 'en-US',
            prompt: 'Nghe rồi chọn hình đúng.', speak: 'Con nghe rồi chọn hình đúng.',
            options: ['🐶', '🐱', '🐟', '🐦'], answer: '🐱', explain: 'Cát là con mèo.'
          }
        ]
      }
    ]
  }
];
