# Python Академия

Интерактивный учебник по Python в одном приложении. Есть браузерная PWA-версия и **нативное Android-приложение без WebView**: уроки, практика, проверка ответов и прогресс работают офлайн.

## Что внутри

- 24 последовательные темы: от первого `print` до API, dataclasses, Git и финального проекта.
- 120 вопросов и 60 примеров кода с объяснениями и практическими заданиями.
- Короткие уроки с примерами кода и разбором распространённых ошибок.
- Практика после каждого урока: выбор варианта, несколько вариантов и текстовый ответ.
- Мгновенная проверка ответов, объяснения и показ правильного варианта.
- Сохранение пройденных уроков и лучших результатов.
- Анимированные переходы, градиентный интерфейс и адаптация под мобильные экраны.
- В Android-версии используется нативный Android UI и `SharedPreferences`; WebView не требуется.

## Браузерная версия

Из корня проекта:

```bash
python3 -m http.server 3000 --bind 0.0.0.0
```

Открой `http://localhost:3000`. Для публикации используй любой статический HTTPS-хостинг.

## Android APK

Android-проект находится в каталоге `android/`. Он использует Java 17, Android Gradle Plugin 8.5.2, Gradle 8.7, `compileSdk 34` и `minSdk 21`.

После изменения веб-курса обнови Android-ассеты и нативные данные:

```bash
python3 scripts/sync-android-assets.py
node scripts/export-native-course.js
node scripts/validate-course.js
```

Для локальной сборки нужны JDK 17 и Android SDK 34:

```bash
cd android
./gradlew assembleDebug
```

Debug APK будет здесь:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Debug APK подписан отладочным ключом. Для публикации в Google Play нужна отдельная release-подпись; секреты не хранятся в репозитории.

### Автоматическая сборка в GitHub

Workflow `.github/workflows/android-apk.yml` проверяет архив APK, наличие курсовых assets и иконок, цифровую подпись и launcher-activity. При ручном запуске (`workflow_dispatch`) он также публикует APK как asset GitHub Release.

## Структура

```text
index.html / styles.css / app.js / course-data.js — браузерная версия
android/                                             — нативный Android-проект
android/app/src/main/assets/course.json              — данные для нативного UI
scripts/sync-android-assets.py                       — копирование веб-ассетов
scripts/export-native-course.js                      — экспорт курса в JSON
scripts/validate-course.js                           — проверка структуры курса и синхронизации
```

## Проверка

```bash
node --check app.js
node --check course-data.js
node --check sw.js
node --check scripts/export-native-course.js
node --check scripts/validate-course.js
node scripts/validate-course.js
python3 -m py_compile scripts/sync-android-assets.py
```
