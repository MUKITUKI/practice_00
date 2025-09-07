// 오늘의 한마디 리스트와 이모지
const quotes = [
    { text: "오늘도 힘내세요!", emoji: "💪" },
    { text: "작은 성공이 큰 변화를 만듭니다.", emoji: "🌱" },
    { text: "포기하지 마세요.", emoji: "🔥" },
    { text: "당신은 할 수 있습니다!", emoji: "👍" },
    { text: "매일이 새로운 시작입니다.", emoji: "🌅" },
    { text: "행복은 마음에서 시작됩니다.", emoji: "😊" },
    { text: "실패는 성공의 어머니입니다.", emoji: "🤗" },
    { text: "긍정적인 생각을 하세요.", emoji: "✨" },
    { text: "도전하는 당신이 멋져요!", emoji: "🚀" },
    { text: "오늘도 좋은 하루 보내세요!", emoji: "☀️" }
];

// 날짜 표시
function setDate() {
    const dateElem = document.getElementById('date');
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    dateElem.textContent = today.toLocaleDateString('ko-KR', options);
}

// 다크모드/라이트모드 토글
const modeBtn = document.getElementById('mode-toggle');
modeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    modeBtn.textContent = document.body.classList.contains('dark') ? '라이트모드' : '다크모드';
});

// 랜덤 한마디 출력 (이모지 포함)
const quoteBtn = document.getElementById('quote-btn');
const quoteElem = document.getElementById('quote');
quoteBtn.addEventListener('click', () => {
    const idx = Math.floor(Math.random() * quotes.length);
    const { text, emoji } = quotes[idx];
    quoteElem.innerHTML = `<span>${text}</span><span>${emoji}</span>`;
});

// 초기화
setDate();
