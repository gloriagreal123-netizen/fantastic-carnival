const fs = require("fs");
const path = require("path");

global.window = {};
require(path.join(__dirname, "..", "course-data.js"));

const course = global.window.PYTHON_COURSE;
const errors = [];
const ids = new Set();
let questionCount = 0;
let codeExamples = 0;

if (!Array.isArray(course) || course.length < 24) {
  errors.push("Курс должен содержать не менее 24 уроков");
}

for (const [lessonIndex, lesson] of (course || []).entries()) {
  const label = `${lessonIndex + 1} ${lesson.id || "без id"}`;
  if (ids.has(lesson.id)) errors.push(`${label}: дублируется id`);
  ids.add(lesson.id);

  for (const key of ["module", "title", "description", "duration", "tip"]) {
    if (!lesson[key]) errors.push(`${label}: отсутствует ${key}`);
  }
  if (!Array.isArray(lesson.sections) || !lesson.sections.length) {
    errors.push(`${label}: нет разделов урока`);
  }
  if (!Array.isArray(lesson.quiz) || lesson.quiz.length < 5) {
    errors.push(`${label}: должно быть не менее 5 вопросов`);
  }

  for (const section of lesson.sections || []) {
    if (!["h", "p", "ul", "code", "note"].includes(section.type)) {
      errors.push(`${label}: неизвестный тип раздела ${section.type}`);
    }
    if (section.type === "code") {
      codeExamples += 1;
      if (!section.code) errors.push(`${label}: пустой пример кода`);
    }
    if (section.type === "ul" && (!Array.isArray(section.items) || !section.items.length)) {
      errors.push(`${label}: пустой список`);
    }
  }

  for (const [questionIndex, question] of (lesson.quiz || []).entries()) {
    questionCount += 1;
    const questionLabel = `${label}, вопрос ${questionIndex + 1}`;
    if (!question.question || !question.explanation) {
      errors.push(`${questionLabel}: нет текста или объяснения`);
    }

    if (question.type === "choice") {
      if (!Array.isArray(question.options) || question.options.length < 2) {
        errors.push(`${questionLabel}: недостаточно вариантов`);
      }
      if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) {
        errors.push(`${questionLabel}: неправильный индекс answer`);
      }
    } else if (question.type === "multi") {
      if (!Array.isArray(question.options) || question.options.length < 2) {
        errors.push(`${questionLabel}: недостаточно вариантов`);
      }
      if (!Array.isArray(question.answers) || !question.answers.length) {
        errors.push(`${questionLabel}: не указаны правильные ответы`);
      }
      for (const answer of question.answers || []) {
        if (!Number.isInteger(answer) || answer < 0 || answer >= question.options.length) {
          errors.push(`${questionLabel}: неправильный индекс в answers`);
        }
      }
    } else if (question.type === "text") {
      if (!Array.isArray(question.answers) || !question.answers.length) {
        errors.push(`${questionLabel}: не указан текстовый ответ`);
      }
    } else {
      errors.push(`${questionLabel}: неизвестный тип вопроса ${question.type}`);
    }
  }
}

if (questionCount < 120) errors.push("Курс должен содержать не менее 120 вопросов");
if (codeExamples < 48) errors.push("В курсе должно быть не менее 48 примеров кода");

const exportedPath = path.join(__dirname, "..", "android", "app", "src", "main", "assets", "course.json");
if (fs.existsSync(exportedPath)) {
  const exported = JSON.parse(fs.readFileSync(exportedPath, "utf8"));
  if (JSON.stringify(exported) !== JSON.stringify(course)) {
    errors.push("Android course.json не синхронизирован: запусти node scripts/export-native-course.js");
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Course validated: ${course.length} lessons, ${questionCount} questions, ${codeExamples} code examples`);
