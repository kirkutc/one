const QUIZ_DURATION_SECONDS = 2 * 60;

const quizQuestions = [
  {
    id: 1,
    text: "Где вы чаще всего используете музыку?",
    options: [
      { id: "a", label: "Дома — для фона и отдыха", correct: true },
      { id: "b", label: "В основном в наушниках вне дома", correct: false },
    ],
  },
  {
    id: 2,
    text: "Что для вас важнее в умной колонке?",
    options: [
      { id: "a", label: "Качество звука и баса", correct: true },
      { id: "b", label: "Подсветка и внешний вид", correct: false },
    ],
  },
  {
    id: 3,
    text: "Как вы обычно управляете устройствами умного дома?",
    options: [
      { id: "a", label: "Голосом, через ассистента", correct: true },
      { id: "b", label: "Через приложение на телефоне", correct: false },
    ],
  },
];

let quizState = {
  currentIndex: 0,
  answers: [],
  timerSecondsLeft: QUIZ_DURATION_SECONDS,
  timerId: null,
  finished: false,
};

function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function updateTimerView() {
  const el = document.getElementById("quiz-timer");
  if (!el) return;
  el.textContent = formatTime(Math.max(0, quizState.timerSecondsLeft));
}

function startQuizTimer() {
  if (quizState.timerId !== null) return;
  updateTimerView();
  quizState.timerId = window.setInterval(() => {
    quizState.timerSecondsLeft -= 1;
    updateTimerView();
    if (quizState.timerSecondsLeft <= 0) {
      window.clearInterval(quizState.timerId);
      quizState.timerId = null;
      quizState.finished = true;
      finishQuiz();
    }
  }, 1000);
}

function renderQuiz() {
  const root = document.getElementById("quiz-root");
  if (!root) return;

  const question = quizQuestions[quizState.currentIndex];
  const total = quizQuestions.length;
  const selectedAnswer = quizState.answers.find((a) => a.id === question.id);

  root.innerHTML = "";

  const card = document.createElement("div");
  card.className = "quiz-card";

  const progress = document.createElement("div");
  progress.className = "quiz-card__progress";
  progress.textContent = `Вопрос ${quizState.currentIndex + 1} из ${total}`;

  const qText = document.createElement("div");
  qText.className = "quiz-card__question";
  qText.textContent = question.text;

  const optionsWrap = document.createElement("div");
  optionsWrap.className = "quiz-card__options";

  question.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-card__option";
    if (selectedAnswer && selectedAnswer.optionId === opt.id) {
      btn.classList.add("quiz-card__option--selected");
    }
    btn.dataset.optionId = opt.id;

    const labelSpan = document.createElement("span");
    labelSpan.textContent = opt.label;

    const check = document.createElement("span");
    check.className = "quiz-card__option-check";

    btn.appendChild(labelSpan);
    btn.appendChild(check);

    btn.addEventListener("click", () => {
      quizState.answers = quizState.answers.filter((a) => a.id !== question.id);
      quizState.answers.push({
        id: question.id,
        optionId: opt.id,
        correct: !!opt.correct,
      });
      renderQuiz();
    });

    optionsWrap.appendChild(btn);
  });

  const footer = document.createElement("div");
  footer.className = "quiz-card__footer";

  const hint = document.createElement("span");
  hint.textContent = "Ответ можно изменить до перехода к следующему вопросу.";

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "quiz-card__next";
  nextBtn.textContent =
    quizState.currentIndex === total - 1 ? "Завершить" : "Далее";

  nextBtn.disabled = !selectedAnswer;

  nextBtn.addEventListener("click", () => {
    if (!selectedAnswer) return;
    if (quizState.currentIndex < total - 1) {
      quizState.currentIndex += 1;
      renderQuiz();
    } else {
      finishQuiz();
    }
  });

  footer.appendChild(hint);
  footer.appendChild(nextBtn);

  card.appendChild(progress);
  card.appendChild(qText);
  card.appendChild(optionsWrap);
  card.appendChild(footer);

  root.appendChild(card);
}

function computeQuizScore() {
  const correctCount = quizState.answers.filter((a) => a.correct).length;
  const total = quizQuestions.length;
  return { correctCount, total, ratio: correctCount / total };
}

function finishQuiz() {
  if (quizState.finished) return;
  quizState.finished = true;
  if (quizState.timerId !== null) {
    clearInterval(quizState.timerId);
    quizState.timerId = null;
  }

  const score = computeQuizScore();
  window.quizResult = score;

  if (typeof window.startAnalysisSequence === "function") {
    window.startAnalysisSequence(score);
  }
  if (typeof activateSection === "function") {
    activateSection("analysis");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderQuiz();
  startQuizTimer();
});

