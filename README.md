# Python Академия

Интерактивный учебник по Python в одном приложении. Есть браузерная PWA-версия и нативная Android-оболочка на WebView, которая упаковывает курс в APK и работает офлайн.

## Что внутри

- 13 последовательных тем: от первого `print` до класса, файлов, тестов, асинхронности и финального проекта.
- Короткие уроки с примерами кода и кнопкой копирования.
- Практика после каждого урока: выбор варианта, несколько вариантов и текстовый ответ.
- Мгновенная проверка ответов, объяснения и показ правильного варианта.
- Сохранение пройденных уроков, лучших результатов и темы оформления в `localStorage`.
- Отдельные разделы «Шпаргалка» и «Прогресс».
- Адаптивный интерфейс, тёмная тема и офлайн-кэш в PWA.

## Браузерная версия

Из корня проекта:

```bash
python3 -m http.server 3000 --bind 0.0.0.0
```

Открой `http://localhost:3000`. Для проверки на телефоне используй адрес компьютера в локальной сети или опубликуй статические файлы на любом HTTPS-хостинге.

Все браузерные файлы статические: сборка и установка зависимостей не нужны.

## Android APK

Android-проект находится в каталоге `android/`. Он использует Java 17, Android Gradle Plugin 8.5.2, Gradle 8.7, `compileSdk 34` и `minSdk 23`.

После изменения файлов браузерной версии синхронизируй их с Android-ассетами:

```bash
python3 scripts/sync-android-assets.py
```

Для локальной сборки нужны JDK 17 и Android SDK 34:

```bash
cd android
./gradlew assembleDebug
```

Готовый debug APK будет здесь:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Debug APK подписан отладочным ключом и пригоден для установки на устройство. Для публикации в Google Play нужна отдельная release-подпись и keystore; секреты не хранятся в репозитории.

### Автоматическая сборка в GitHub

Workflow `.github/workflows/android-apk.yml` запускается при изменении Android-проекта или веб-ресурсов в `main` и ветках `arena/**`, а также в pull request. Он соберёт debug APK и сохранит его как artifact с именем `python-academy-debug-apk` в соответствующем workflow run.

## Структура

```text
index.html          — разметка браузерного приложения
styles.css          — адаптивные стили и темы
course-data.js      — содержание уроков и вопросы
app.js              — навигация, квизы и прогресс
manifest.webmanifest — манифест PWA
sw.js               — офлайн-кэш браузерной версии
android/            — native Android/WebView проект и Gradle wrapper
scripts/            — синхронизация веб-ресурсов с Android
```

## Проверка

```bash
node --check app.js
node --check course-data.js
node --check sw.js
python3 -m py_compile scripts/sync-android-assets.py
```
