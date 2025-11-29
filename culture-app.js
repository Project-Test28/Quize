let state = { currentIndex: 0, score: 0, answersLocked: false };

const progress = document.getElementById('progress');
const questionText = document.getElementById('question-text');
const answersBox = document.getElementById('answers');
const btnNext = document.getElementById('btn-next');

function renderQuestion() {
  const total = CULTURE_QUESTIONS.length;
  const q = CULTURE_QUESTIONS[state.currentIndex];

  progress.textContent = `سؤال ${state.currentIndex + 1} من ${total}`;
  questionText.textContent = q.q;
  answersBox.innerHTML = '';
  state.answersLocked = false;

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'answer';
    // أرقام عربية ١ ٢ ٣ ٤
    btn.innerHTML = `<span>${String.fromCharCode(0x0660 + idx + 1)}.</span><span>${opt}</span>`;
    btn.addEventListener('click', () => selectAnswer(idx));
    answersBox.appendChild(btn);
  });
}

function selectAnswer(idx) {
  if (state.answersLocked) return;
  state.answersLocked = true;

  // أي إجابة يختارها المستخدم تعتبر صحيحة
  state.score++;

  // إظهار الزر المختار كإجابة صحيحة
  [...answersBox.children].forEach((btn, i) => {
    if (i === idx) {
      btn.classList.add('selected', 'correct');
    }
  });
}

btnNext.addEventListener('click', () => {
  if (!state.answersLocked) {
    // مطالبة المستخدم بالإجابة قبل الانتقال
    const oldError = document.querySelector('.error-message');
    if (!oldError) {
      const error = document.createElement('p');
      error.className = 'error-message';
      error.textContent = "أجب على السؤال أولًا قبل الانتقال للسؤال التالي!";
      answersBox.appendChild(error);
    }
    return;
  }

  // الانتقال للسؤال التالي أو صفحة النتيجة
  if (state.currentIndex < CULTURE_QUESTIONS.length - 1) {
    state.currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  window.location.href = "culture_result.html";
}

window.addEventListener('DOMContentLoaded', renderQuestion);
