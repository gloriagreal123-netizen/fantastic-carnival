(() => {
  "use strict";

  const course = Array.isArray(window.PYTHON_COURSE) ? window.PYTHON_COURSE : [];
  const STORAGE_KEY = "python-academy-progress-v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const elements = {
    sidebar: $("#sidebar"),
    sidebarOverlay: $("#sidebarOverlay"),
    menuButton: $("#menuButton"),
    moduleNav: $("#moduleNav"),
    courseSearch: $("#courseSearch"),
    sidebarProgressText: $("#sidebarProgressText"),
    sidebarProgressBar: $("#sidebarProgressBar"),
    lessonCount: $("#lessonCount"),
    questionCount: $("#questionCount"),
    resetProgressBtn: $("#resetProgressBtn"),
    topbarTitle: $("#topbarTitle"),
    topNavButtons: $$(".top-nav-button"),
    themeButton: $("#themeButton"),
    courseView: $("#courseView"),
    cheatsheetView: $("#cheatsheetView"),
    progressView: $("#progressView"),
    lessonModule: $("#lessonModule"),
    lessonTitle: $("#lessonTitle"),
    lessonDescription: $("#lessonDescription"),
    lessonDuration: $("#lessonDuration"),
    lessonQuestionCount: $("#lessonQuestionCount"),
    lessonStatus: $("#lessonStatus"),
    lessonContent: $("#lessonContent"),
    lessonTip: $("#lessonTip"),
    progressRing: $("#progressRing"),
    progressPercent: $("#progressPercent"),
    asideProgressText: $("#asideProgressText"),
    quizForm: $("#quizForm"),
    quizScore: $("#quizScore"),
    retryQuiz: $("#retryQuiz"),
    quizFeedback: $("#quizFeedback"),
    prevLesson: $("#prevLesson"),
    nextLesson: $("#nextLesson"),
    completeLesson: $("#completeLesson"),
    progressContent: $("#progressContent"),
    toast: $("#toast")
  };

  let currentLessonIndex = 0;
  let currentView = "course";
  let toastTimer;
  let state = loadState();

  function defaultState() {
    return { completed: [], scores: {}, theme: "light" };
  }

  function loadState() {
    const fallback = defaultState();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return fallback;
      const validIds = new Set(course.map((lesson) => lesson.id));
      return {
        completed: Array.isArray(saved.completed)
          ? [...new Set(saved.completed.filter((id) => validIds.has(id)))]
          : [],
        scores: saved.scores && typeof saved.scores === "object" ? saved.scores : {},
        theme: saved.theme === "dark" ? "dark" : "light"
      };
    } catch (error) {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      // Приложение продолжает работать, даже если хранилище недоступно.
    }
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => {
      const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
      return entities[character];
    });
  }

  function formatText(value) {
    return escapeHTML(value).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function normalizeAnswer(value) {
    return String(value ?? "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[«»\"']/g, "");
  }

  function getProgressPercent() {
    if (!course.length) return 0;
    return Math.round((state.completed.length / course.length) * 100);
  }

  function getQuestionCount() {
    return course.reduce((total, lesson) => total + (lesson.quiz?.length || 0), 0);
  }

  function questionsLabel(count) {
    const lastTwo = count % 100;
    const last = count % 10;
    if (lastTwo >= 11 && lastTwo <= 19) return "вопросов";
    if (last === 1) return "вопрос";
    if (last >= 2 && last <= 4) return "вопроса";
    return "вопросов";
  }

  function getAverageScore() {
    const scores = Object.values(state.scores).filter((score) => Number.isFinite(Number(score)));
    if (!scores.length) return 0;
    return Math.round(scores.reduce((sum, score) => sum + Number(score), 0) / scores.length);
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    elements.themeButton.setAttribute(
      "aria-label",
      state.theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"
    );
  }

  function renderSidebar() {
    const query = elements.courseSearch.value.trim().toLowerCase();
    const visibleLessons = course
      .map((lesson, index) => ({ lesson, index }))
      .filter(({ lesson }) => {
        const haystack = `${lesson.module} ${lesson.title} ${lesson.description}`.toLowerCase();
        return !query || haystack.includes(query);
      });

    if (!visibleLessons.length) {
      elements.moduleNav.innerHTML = '<div class="nav-empty">Ничего не найдено</div>';
      return;
    }

    elements.moduleNav.innerHTML = visibleLessons
      .map(({ lesson, index }) => {
        const isActive = index === currentLessonIndex && currentView === "course";
        const isCompleted = state.completed.includes(lesson.id);
        return `
          <button
            class="nav-lesson${isActive ? " active" : ""}${isCompleted ? " completed" : ""}"
            type="button"
            data-lesson-id="${escapeHTML(lesson.id)}"
            ${isActive ? 'aria-current="page"' : ""}
          >
            <span class="nav-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="nav-lesson-copy">
              <span class="nav-lesson-title">${escapeHTML(lesson.title)}</span>
              <span class="nav-lesson-module">${escapeHTML(lesson.module)}</span>
            </span>
            ${isCompleted ? '<svg class="nav-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>' : ""}
          </button>`;
      })
      .join("");
  }

  function renderProgress() {
    const percent = getProgressPercent();
    const completedCount = state.completed.length;
    if (elements.lessonCount) elements.lessonCount.textContent = course.length;
    if (elements.questionCount) elements.questionCount.textContent = getQuestionCount();
    elements.sidebarProgressText.textContent = `${completedCount} из ${course.length}`;
    elements.sidebarProgressBar.style.width = `${percent}%`;
    elements.progressPercent.textContent = `${percent}%`;
    elements.progressRing.style.setProperty("--progress-angle", `${percent * 3.6}deg`);
    elements.asideProgressText.textContent = completedCount === 0
      ? "Пройди первый урок, чтобы начать."
      : completedCount === course.length
        ? "Курс пройден. Отличная работа!"
        : `Пройдено ${completedCount} из ${course.length} уроков.`;
  }

  function renderSections(sections) {
    return sections.map((section) => {
      switch (section.type) {
        case "h":
          return `<h2>${escapeHTML(section.text)}</h2>`;
        case "p":
          return `<p>${formatText(section.text)}</p>`;
        case "ul":
          return `<ul>${section.items.map((item) => `<li>${formatText(item)}</li>`).join("")}</ul>`;
        case "code":
          return `
            <div class="code-block">
              <button class="copy-code" type="button" aria-label="Копировать код">Копировать</button>
              <pre><code>${escapeHTML(section.code)}</code></pre>
            </div>`;
        case "note":
          return `<div class="note-block"><span class="note-icon" aria-hidden="true">✦</span><span>${formatText(section.text)}</span></div>`;
        default:
          return "";
      }
    }).join("");
  }

  function renderQuestion(question, index) {
    const number = String(index + 1).padStart(2, "0");
    let control = "";

    if (question.type === "text") {
      control = `
        <input
          class="answer-input"
          type="text"
          placeholder="${escapeHTML(question.placeholder || "Введи ответ")}"
          autocomplete="off"
          spellcheck="false"
          aria-label="Ответ на вопрос ${index + 1}"
        />`;
    } else {
      const inputType = question.type === "multi" ? "checkbox" : "radio";
      control = `
        <div class="options">
          ${question.options.map((option, optionIndex) => `
            <label class="option">
              <input type="${inputType}" name="question-${index}" value="${optionIndex}" />
              <span>${escapeHTML(option)}</span>
            </label>`).join("")}
        </div>`;
    }

    return `
      <div class="question" data-question="${index}">
        <h3 class="question-title">
          <span class="question-number">${number}</span>
          <span>${escapeHTML(question.question)}</span>
        </h3>
        ${control}
        <div class="question-feedback hidden"></div>
      </div>`;
  }

  function renderQuiz() {
    const lesson = course[currentLessonIndex];
    if (!lesson) return;
    elements.quizForm.innerHTML = lesson.quiz.map(renderQuestion).join("");
    elements.quizScore.classList.add("hidden");
    elements.quizScore.textContent = "";
    elements.retryQuiz.classList.add("hidden");
    elements.quizFeedback.classList.add("hidden");
    elements.quizFeedback.className = "quiz-feedback hidden";
    elements.quizFeedback.innerHTML = "";
  }

  function updateLessonControls() {
    const lesson = course[currentLessonIndex];
    if (!lesson) return;
    const isCompleted = state.completed.includes(lesson.id);
    elements.lessonStatus.textContent = isCompleted ? "Пройден" : "В процессе";
    elements.lessonStatus.classList.toggle("completed", isCompleted);
    elements.completeLesson.classList.toggle("completed", isCompleted);
    elements.completeLesson.disabled = isCompleted;
    elements.completeLesson.innerHTML = isCompleted
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg> Урок пройден'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg> Отметить пройденным';
    elements.prevLesson.disabled = currentLessonIndex === 0;
    elements.nextLesson.disabled = currentLessonIndex === course.length - 1;
  }

  function replayAnimation(element, className) {
    if (!element) return;
    element.classList.remove(className);
    // Перезапускаем CSS-анимацию при смене урока.
    void element.offsetWidth;
    element.classList.add(className);
  }

  function renderLesson(index, shouldScroll = true) {
    if (index < 0 || index >= course.length) return;
    currentLessonIndex = index;
    const lesson = course[currentLessonIndex];

    elements.lessonModule.textContent = `Модуль ${String(index + 1).padStart(2, "0")} · ${lesson.module}`;
    elements.lessonTitle.textContent = lesson.title;
    elements.lessonDescription.textContent = lesson.description;
    elements.lessonDuration.textContent = lesson.duration;
    if (elements.lessonQuestionCount) {
      elements.lessonQuestionCount.textContent = `${lesson.quiz.length} ${questionsLabel(lesson.quiz.length)}`;
    }
    elements.lessonTip.textContent = lesson.tip;
    elements.lessonContent.innerHTML = renderSections(lesson.sections);
    document.title = `${lesson.title} — Python Академия`;

    renderQuiz();
    updateLessonControls();
    setView("course", false);
    renderSidebar();
    renderProgress();
    renderProgressView();
    replayAnimation(elements.courseView, "lesson-transition");

    if (shouldScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setView(view, shouldCloseSidebar = true) {
    currentView = view;
    elements.courseView.classList.toggle("hidden", view !== "course");
    elements.cheatsheetView.classList.toggle("hidden", view !== "cheatsheet");
    elements.progressView.classList.toggle("hidden", view !== "progress");
    elements.topNavButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.view === view);
    });

    if (view === "course") {
      const lesson = course[currentLessonIndex];
      elements.topbarTitle.textContent = lesson ? lesson.title : "Python с нуля";
      document.title = lesson ? `${lesson.title} — Python Академия` : "Python Академия";
    } else if (view === "cheatsheet") {
      elements.topbarTitle.textContent = "Шпаргалка Python";
      document.title = "Шпаргалка Python — Python Академия";
    } else {
      elements.topbarTitle.textContent = "Прогресс курса";
      document.title = "Прогресс — Python Академия";
      renderProgressView();
    }

    renderSidebar();
    if (shouldCloseSidebar) closeSidebar();
  }

  function renderProgressView() {
    if (!elements.progressContent) return;
    const percent = getProgressPercent();
    const averageScore = getAverageScore();
    const scoreCount = Object.keys(state.scores).length;

    elements.progressContent.innerHTML = `
      <div class="progress-overview">
        <div class="stat-item"><span class="stat-value">${percent}%</span><span class="stat-label">курса пройдено</span></div>
        <div class="stat-item"><span class="stat-value">${state.completed.length}/${course.length}</span><span class="stat-label">уроков завершено</span></div>
        <div class="stat-item"><span class="stat-value">${scoreCount ? `${averageScore}%` : "—"}</span><span class="stat-label">средний результат практики</span></div>
      </div>
      <div class="progress-list-card">
        <h2>Темы курса</h2>
        <div class="progress-list">
          ${course.map((lesson, index) => {
            const isCompleted = state.completed.includes(lesson.id);
            const score = state.scores[lesson.id];
            const status = isCompleted ? "Урок пройден" : score !== undefined ? "Практика выполнена" : "Ещё не начат";
            return `
              <div class="progress-list-item${isCompleted ? " completed" : ""}">
                <span class="progress-list-number">${String(index + 1).padStart(2, "0")}</span>
                <span class="progress-list-copy">
                  <span class="progress-list-title">${escapeHTML(lesson.title)}</span>
                  <span class="progress-list-status">${status}</span>
                </span>
                ${score !== undefined ? `<span class="progress-list-score">${Number(score)}%</span>` : ""}
                <button type="button" data-progress-lesson="${index}">Открыть</button>
              </div>`;
          }).join("")}
        </div>
      </div>`;
  }

  function getCorrectAnswerText(question) {
    if (question.type === "text") return question.answers[0];
    if (question.type === "multi") return question.answers.map((index) => question.options[index]).join(", ");
    return question.options[question.answer];
  }

  function checkQuiz(event) {
    event.preventDefault();
    const lesson = course[currentLessonIndex];
    if (!lesson) return;

    let correctCount = 0;
    lesson.quiz.forEach((question, index) => {
      const questionElement = elements.quizForm.querySelector(`[data-question="${index}"]`);
      let isCorrect = false;

      if (question.type === "text") {
        const input = questionElement.querySelector(".answer-input");
        const answer = normalizeAnswer(input.value);
        isCorrect = answer.length > 0 && question.answers.some((expected) => normalizeAnswer(expected) === answer);
      } else {
        const selected = $$('input:checked', questionElement).map((input) => Number(input.value));
        if (question.type === "multi") {
          const expected = [...question.answers].sort((a, b) => a - b);
          const actual = [...selected].sort((a, b) => a - b);
          isCorrect = expected.length === actual.length && expected.every((value, position) => value === actual[position]);
        } else {
          isCorrect = selected.length === 1 && selected[0] === question.answer;
        }
      }

      questionElement.classList.toggle("correct", isCorrect);
      questionElement.classList.toggle("incorrect", !isCorrect);
      const feedback = questionElement.querySelector(".question-feedback");
      feedback.classList.remove("hidden");
      feedback.innerHTML = `
        <strong>${isCorrect ? "Верно!" : "Не совсем"}</strong>
        <span class="explanation">${escapeHTML(question.explanation)}</span>
        ${isCorrect ? "" : `<br><span>Правильный ответ: ${escapeHTML(getCorrectAnswerText(question))}</span>`}`;
      if (isCorrect) correctCount += 1;
    });

    const score = Math.round((correctCount / lesson.quiz.length) * 100);
    state.scores[lesson.id] = Math.max(Number(state.scores[lesson.id]) || 0, score);
    const isPerfect = score === 100;
    if (isPerfect && !state.completed.includes(lesson.id)) state.completed.push(lesson.id);
    saveState();

    elements.quizScore.textContent = `${correctCount} из ${lesson.quiz.length} · ${score}%`;
    elements.quizScore.classList.remove("hidden");
    elements.retryQuiz.classList.remove("hidden");
    elements.quizFeedback.className = `quiz-feedback ${isPerfect ? "success" : "error"}`;
    elements.quizFeedback.innerHTML = `
      <strong>${isPerfect ? "Отличная работа!" : score >= 50 ? "Хорошее начало!" : "Стоит повторить тему"}</strong>
      ${isPerfect ? "Все ответы верны. Урок автоматически отмечен как пройденный." : "Изучи разбор под вопросами и попробуй пройти практику ещё раз."}`;
    elements.quizFeedback.classList.remove("hidden");

    updateLessonControls();
    renderSidebar();
    renderProgress();
    renderProgressView();
    showToast(isPerfect ? "Урок завершён — отличный результат!" : `Результат: ${correctCount} из ${lesson.quiz.length}`);
    if (isPerfect) celebrate();
  }

  function markLessonComplete() {
    const lesson = course[currentLessonIndex];
    if (!lesson || state.completed.includes(lesson.id)) return;
    state.completed.push(lesson.id);
    saveState();
    updateLessonControls();
    renderSidebar();
    renderProgress();
    renderProgressView();
    showToast("Урок отмечен как пройденный");
  }

  function resetProgress() {
    const confirmed = window.confirm("Сбросить весь прогресс и результаты практики?");
    if (!confirmed) return;
    state.completed = [];
    state.scores = {};
    saveState();
    renderSidebar();
    renderProgress();
    renderProgressView();
    updateLessonControls();
    showToast("Прогресс сброшен");
  }

  function celebrate() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");
    const colors = ["#6c5ce7", "#159b8a", "#f2b84b", "#ef6a88", "#55b8ff"];
    for (let index = 0; index < 18; index += 1) {
      const piece = document.createElement("span");
      piece.style.left = `${(index * 37) % 100}%`;
      piece.style.setProperty("--confetti-delay", `${(index % 6) * 70}ms`);
      piece.style.setProperty("--confetti-x", `${(index % 2 ? 1 : -1) * (20 + index * 3)}px`);
      piece.style.setProperty("--confetti-color", colors[index % colors.length]);
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    window.setTimeout(() => layer.remove(), 1800);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("visible");
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("visible"), 3200);
  }

  function openSidebar() {
    document.body.classList.add("sidebar-open");
    elements.menuButton.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    document.body.classList.remove("sidebar-open");
    elements.menuButton.setAttribute("aria-expanded", "false");
  }

  async function copyCode(button) {
    const code = button.parentElement.querySelector("code")?.textContent || "";
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = code;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      button.textContent = "Скопировано";
      window.setTimeout(() => { button.textContent = "Копировать"; }, 1600);
    } catch (error) {
      showToast("Не удалось скопировать код");
    }
  }

  function bindEvents() {
    elements.moduleNav.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lesson-id]");
      if (!button) return;
      const index = course.findIndex((lesson) => lesson.id === button.dataset.lessonId);
      if (index >= 0) renderLesson(index);
    });

    elements.topNavButtons.forEach((button) => {
      button.addEventListener("click", () => setView(button.dataset.view));
    });

    elements.courseSearch.addEventListener("input", renderSidebar);
    elements.quizForm.addEventListener("submit", checkQuiz);
    elements.retryQuiz.addEventListener("click", renderQuiz);
    elements.completeLesson.addEventListener("click", markLessonComplete);
    elements.prevLesson.addEventListener("click", () => renderLesson(currentLessonIndex - 1));
    elements.nextLesson.addEventListener("click", () => renderLesson(currentLessonIndex + 1));
    elements.resetProgressBtn.addEventListener("click", resetProgress);

    elements.lessonContent.addEventListener("click", (event) => {
      const button = event.target.closest(".copy-code");
      if (button) copyCode(button);
    });

    elements.progressContent.addEventListener("click", (event) => {
      const button = event.target.closest("[data-progress-lesson]");
      if (!button) return;
      renderLesson(Number(button.dataset.progressLesson));
    });

    elements.themeButton.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    elements.menuButton.addEventListener("click", () => {
      if (document.body.classList.contains("sidebar-open")) closeSidebar();
      else openSidebar();
    });
    elements.sidebarOverlay.addEventListener("click", closeSidebar);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSidebar();
    });
  }

  function registerServiceWorker() {
    const isAndroidAssetOrigin = location.hostname === "appassets.androidplatform.net";
    if (isAndroidAssetOrigin || !("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return;
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Офлайн-кэш — необязательное улучшение.
      });
    });
  }

  function init() {
    if (!course.length) {
      elements.lessonContent.innerHTML = '<p>Не удалось загрузить содержимое курса.</p>';
      return;
    }
    applyTheme();
    bindEvents();
    renderLesson(0, false);
    registerServiceWorker();
  }

  init();
})();
