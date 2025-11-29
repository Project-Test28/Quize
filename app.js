/* حالة التطبيق */
let state = {
  topicId: null,
  currentIndex: 0,
  score: 0,
  answersLocked: false
};

/* عناصر DOM */
const screens = {
  topics: document.getElementById('screen-topics'),
  quiz: document.getElementById('screen-quiz'),
  result: document.getElementById('screen-result'),
};
const topicsGrid = document.getElementById('topics-grid');
const topicName = document.getElementById('topic-name');
const progress = document.getElementById('progress');
const questionText = document.getElementById('question-text');
const answersBox = document.getElementById('answers');
const btnNext = document.getElementById('btn-next');
const btnHome = document.getElementById('btn-home');
const btnReset = document.getElementById('btn-reset');
const resultSummary = document.getElementById('result-summary');
const btnRetry = document.getElementById('btn-retry');
const btnTopics = document.getElementById('btn-topics');

/* عرض شاشة */
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

/* بناء كروت المواضيع */
function renderTopics() {
  topicsGrid.innerHTML = '';
  TOPICS.forEach(t => {
    const card = document.createElement('article');
    card.className = 'topic-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `اختيار موضوع ${t.name}`);
    card.innerHTML = `
      <img class="topic-image" src="${t.image}" alt="صورة ${t.name}">
      <div class="topic-body">
        <h3 class="topic-title">${t.name}</h3>
        <p class="topic-desc">${t.desc}</p>
        <div class="badge">أسئلة: ${t.questions.length}</div>
      </div>
    `;
    card.addEventListener('click', () => startQuiz(t.id));
    card.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' || e.key === ' ') startQuiz(t.id);
    });
    topicsGrid.appendChild(card);
  });

  // بطاقة خاصة للثقافة العامة
  const cultureCard = document.createElement('article');
  cultureCard.className = 'topic-card';
  cultureCard.tabIndex = 0;
  cultureCard.setAttribute('role', 'link');
  cultureCard.setAttribute('aria-label', 'الانتقال إلى ثقافة عامة');
  cultureCard.innerHTML = `
    <img class="topic-image" src="assets/images/culture.jpg" alt="ثقافة عامة">
    <div class="topic-body">
      <h3 class="topic-title">ثقافة عامة</h3>
      <p class="topic-desc">معلومات متنوعة وشيقة</p>
      <div class="badge">أسئلة متعددة</div>
    </div>
  `;
  cultureCard.addEventListener('click', () => window.location.href = 'culture.html');
  cultureCard.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' || e.key === ' ') window.location.href = 'culture.html';
  });
  topicsGrid.appendChild(cultureCard);
}

/* بدء الكويز */
function startQuiz(topicId) {
  state = { topicId, currentIndex: 0, score: 0, answersLocked: false };
  localStorage.setItem('lastTopic', topicId);
  renderQuestion();
  showScreen('quiz');
}

/* جلب الموضوع الحالي */
function currentTopic() {
  return TOPICS.find(t => t.id === state.topicId);
}

/* عرض سؤال */
function renderQuestion() {
  const topic = currentTopic();
  const total = topic.questions.length;
  const q = topic.questions[state.currentIndex];

  document.getElementById('quiz-title').textContent = `كويز ${topic.name}`;
  topicName.textContent = topic.name;
  progress.textContent = `سؤال ${state.currentIndex + 1} من ${total}`;

  questionText.textContent = q.q;
  answersBox.innerHTML = '';
  btnNext.disabled = false; // الزر متاح لكن سيظهر رسالة إذا لم تجب
  state.answersLocked = false;

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'answer';
    btn.innerHTML = `<span>${String.fromCharCode(0x0660 + idx + 1)}.</span><span>${opt}</span>`;
    btn.addEventListener('click', () => selectAnswer(idx));
    answersBox.appendChild(btn);
  });
}

/* اختيار إجابة */
function selectAnswer(idx) {
  if (state.answersLocked) return;
  state.answersLocked = true;

  const topic = currentTopic();
  const q = topic.questions[state.currentIndex];
  const isCorrect = idx === q.correctIndex;
  if (isCorrect) state.score++;

  [...answersBox.children].forEach((btn, i) => {
    if (i === q.correctIndex) {
      btn.classList.add('correct', 'selected');
    } else if (i === idx) {
      btn.classList.add('wrong', 'selected');
    }
  });
}

/* التالي أو إنهاء */
btnNext.addEventListener('click', () => {
  if (!state.answersLocked) {
    alert("أجب على السؤال أولًا قبل الانتقال للسؤال التالي!");
    return;
  }

  const topic = currentTopic();
  if (state.currentIndex < topic.questions.length - 1) {
    state.currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

/* عرض النتيجة */
function showResult() {
  const topic = currentTopic();
  const total = topic.questions.length;
  const percent = Math.round((state.score / total) * 100);

  resultSummary.innerHTML = `
    <strong>الموضوع:</strong> ${topic.name}<br>
    <strong>إجابات صحيحة:</strong> ${state.score} من ${total}<br>
    <strong>نسبة النجاح:</strong> ${percent}%
  `;
  showScreen('result');

  // حفظ أفضل نتيجة لكل موضوع
  const key = `best_${topic.id}`;
  const best = Number(localStorage.getItem(key) || 0);
  if (state.score > best) localStorage.setItem(key, String(state.score));
}

/* أزرار تنقل عامة */
btnHome.addEventListener('click', () => showScreen('topics'));
btnReset.addEventListener('click', () => {
  localStorage.clear();
  alert('تمت إعادة تعيين المحفوظات (آخر موضوع + أفضل النتائج).');
});
btnRetry.addEventListener('click', () => startQuiz(state.topicId));
btnTopics.addEventListener('click', () => showScreen('topics'));

/* تهيئة عند التحميل */
window.addEventListener('DOMContentLoaded', () => {
  renderTopics();
  const last = localStorage.getItem('lastTopic');
  if (last) {
    const notice = document.createElement('p');
    notice.className = 'subtitle';
    notice.innerHTML = `آخر موضوع فتحتَه: <strong>${TOPICS.find(t => t.id === last)?.name || ''}</strong>`;
    document.getElementById('screen-topics').querySelector('.container').insertBefore(
      notice, document.getElementById('topics-title').nextSibling
    );
  }
});
