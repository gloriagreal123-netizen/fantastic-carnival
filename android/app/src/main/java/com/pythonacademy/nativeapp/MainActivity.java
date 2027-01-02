package com.pythonacademy.nativeapp;

import android.animation.ObjectAnimator;
import android.app.Activity;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.animation.DecelerateInterpolator;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.RadioButton;
import android.widget.RadioGroup;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

/** Native offline Python course with lessons, quizzes, progress and subtle motion. */
public class MainActivity extends Activity {
    private JSONArray lessons;
    private LinearLayout container;
    private SharedPreferences preferences;
    private int currentLesson = -1;
    private final ArrayList<QuestionViews> questionViews = new ArrayList<>();

    private static class QuestionViews {
        JSONObject question;
        RadioGroup radioGroup;
        final ArrayList<CheckBox> checkBoxes = new ArrayList<>();
        EditText editText;
        TextView feedback;
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        preferences = getSharedPreferences("python_academy_native", MODE_PRIVATE);
        try {
            lessons = new JSONArray(readAsset("course.json"));
            showLessonList();
        } catch (Exception error) {
            showFatalError("Не удалось загрузить курс: " + error.getMessage());
        }
    }

    private void showLessonList() {
        currentLesson = -1;
        clearContent();
        addHeroHeader();
        addTitle("Выберите свой маршрут", 22);
        addText(
                lessons.length() + " урока · " + getQuestionCount() + " вопросов практики. " +
                        "Каждый урок содержит примеры и мгновенную проверку.",
                14,
                false
        );

        for (int index = 0; index < lessons.length(); index++) {
            JSONObject lesson = lessons.optJSONObject(index);
            if (lesson == null) continue;
            final int lessonIndex = index;
            String title = String.format(
                    Locale.ROOT,
                    "%02d. %s",
                    index + 1,
                    lesson.optString("title")
            );
            Button lessonButton = addButton(title, new View.OnClickListener() {
                @Override
                public void onClick(View view) {
                    showLesson(lessonIndex);
                }
            });
            lessonButton.setAlpha(0f);
            lessonButton.animate()
                    .alpha(1f)
                    .setStartDelay(index * 35L)
                    .setDuration(260)
                    .setInterpolator(new DecelerateInterpolator())
                    .start();
        }
        animateIn(container);
    }

    private void showLesson(int index) {
        JSONObject lesson = lessons.optJSONObject(index);
        if (lesson == null) return;
        currentLesson = index;
        clearContent();

        addButton("← К списку уроков", new View.OnClickListener() {
            @Override
            public void onClick(View view) {
                showLessonList();
            }
        });
        addText(lesson.optString("module").toUpperCase(Locale.ROOT), 11, true);
        addTitle(lesson.optString("title"), 26);
        addText(lesson.optString("description"), 15, false);
        addText(lesson.optString("duration") + " · " + getQuestionCountFor(lesson) + " вопросов", 12, false);

        JSONArray sections = lesson.optJSONArray("sections");
        if (sections != null) {
            for (int sectionIndex = 0; sectionIndex < sections.length(); sectionIndex++) {
                JSONObject section = sections.optJSONObject(sectionIndex);
                if (section != null) renderSection(section);
            }
        }
        TextView tip = addText("Совет: " + lesson.optString("tip"), 13, false);
        tip.setBackground(rounded(Color.rgb(239, 236, 255), dp(12)));
        tip.setTextColor(Color.rgb(67, 56, 202));
        int tipPadding = dp(13);
        tip.setPadding(tipPadding, tipPadding, tipPadding, tipPadding);

        addTitle("Практика", 22);
        addText("Ответь на вопросы и получи разбор сразу после проверки.", 13, false);

        JSONArray quiz = lesson.optJSONArray("quiz");
        if (quiz != null) {
            for (int questionIndex = 0; questionIndex < quiz.length(); questionIndex++) {
                JSONObject question = quiz.optJSONObject(questionIndex);
                if (question != null) renderQuestion(question, questionIndex);
            }
        }
        addButton("Проверить ответы", new View.OnClickListener() {
            @Override
            public void onClick(View view) {
                checkAnswers();
            }
        });
        addButton("Отметить пройденным", new View.OnClickListener() {
            @Override
            public void onClick(View view) {
                markCurrentComplete();
            }
        });
        animateIn(container);
    }

    private void addHeroHeader() {
        LinearLayout hero = new LinearLayout(this);
        hero.setOrientation(LinearLayout.VERTICAL);
        int heroPadding = dp(20);
        hero.setPadding(heroPadding, heroPadding, heroPadding, heroPadding);
        hero.setBackground(gradient(Color.rgb(91, 73, 215), Color.rgb(21, 155, 138), dp(20)));
        LinearLayout.LayoutParams heroParams = matchWrap();
        heroParams.setMargins(0, 0, 0, dp(18));
        container.addView(hero, heroParams);

        TextView eyebrow = makeText("PYTHON АКАДЕМИЯ", 11, true);
        eyebrow.setTextColor(Color.WHITE);
        hero.addView(eyebrow, matchWrap());

        TextView title = makeText("Учитесь через практику", 25, true);
        title.setTextColor(Color.WHITE);
        hero.addView(title, matchWrap());

        TextView subtitle = makeText(
                lessons.length() + " урока · " + getQuestionCount() + " вопросов · офлайн",
                13,
                false
        );
        subtitle.setTextColor(Color.rgb(225, 231, 255));
        hero.addView(subtitle, matchWrap());

        ProgressBar progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progress.setMax(100);
        progress.setProgress(0);
        LinearLayout.LayoutParams progressParams = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                dp(8)
        );
        progressParams.setMargins(0, dp(16), 0, dp(8));
        hero.addView(progress, progressParams);
        ObjectAnimator progressAnimator = ObjectAnimator.ofInt(progress, "progress", 0, getProgressPercent());
        progressAnimator.setDuration(700);
        progressAnimator.start();

        TextView progressText = makeText(
                "Пройдено " + getCompletedCount() + " из " + lessons.length() + " уроков",
                12,
                false
        );
        progressText.setTextColor(Color.rgb(225, 231, 255));
        hero.addView(progressText, matchWrap());
    }

    private void renderSection(JSONObject section) {
        String type = section.optString("type");
        if ("h".equals(type)) {
            TextView title = addTitle(section.optString("text"), 20);
            title.setPadding(0, dp(15), 0, dp(5));
        } else if ("code".equals(type)) {
            addCode(section.optString("code"));
        } else if ("ul".equals(type)) {
            JSONArray items = section.optJSONArray("items");
            if (items != null) {
                for (int index = 0; index < items.length(); index++) {
                    TextView item = addText("• " + items.optString(index), 14, false);
                    item.setPadding(dp(5), dp(3), dp(5), dp(3));
                }
            }
        } else {
            TextView text = addText(section.optString("text"), 14, false);
            if ("note".equals(type)) {
                int padding = dp(13);
                text.setPadding(padding, padding, padding, padding);
                text.setBackground(rounded(Color.rgb(239, 236, 255), dp(12)));
                text.setTextColor(Color.rgb(67, 56, 202));
            }
        }
    }

    private void renderQuestion(JSONObject question, int index) {
        QuestionViews views = new QuestionViews();
        views.question = question;

        LinearLayout group = new LinearLayout(this);
        group.setOrientation(LinearLayout.VERTICAL);
        int padding = dp(16);
        group.setPadding(padding, padding, padding, padding);
        group.setBackground(rounded(Color.rgb(240, 242, 248), dp(16)));

        TextView questionText = makeText((index + 1) + ". " + question.optString("question"), 16, true);
        questionText.setTextColor(Color.rgb(23, 32, 51));
        group.addView(questionText, matchWrap());

        String type = question.optString("type");
        if ("text".equals(type)) {
            views.editText = new EditText(this);
            views.editText.setHint(question.optString("placeholder", "Ваш ответ"));
            views.editText.setHintTextColor(Color.rgb(115, 128, 150));
            views.editText.setTextColor(Color.rgb(23, 32, 51));
            views.editText.setSingleLine(true);
            int inputPadding = dp(12);
            views.editText.setPadding(inputPadding, inputPadding, inputPadding, inputPadding);
            group.addView(views.editText, matchWrap());
        } else if ("multi".equals(type)) {
            JSONArray options = question.optJSONArray("options");
            if (options != null) {
                for (int optionIndex = 0; optionIndex < options.length(); optionIndex++) {
                    CheckBox checkBox = new CheckBox(this);
                    checkBox.setText(options.optString(optionIndex));
                    checkBox.setTextColor(Color.rgb(62, 74, 96));
                    views.checkBoxes.add(checkBox);
                    group.addView(checkBox, matchWrap());
                }
            }
        } else {
            views.radioGroup = new RadioGroup(this);
            views.radioGroup.setOrientation(LinearLayout.VERTICAL);
            JSONArray options = question.optJSONArray("options");
            if (options != null) {
                for (int optionIndex = 0; optionIndex < options.length(); optionIndex++) {
                    RadioButton radioButton = new RadioButton(this);
                    radioButton.setText(options.optString(optionIndex));
                    radioButton.setTextColor(Color.rgb(62, 74, 96));
                    radioButton.setId(View.generateViewId());
                    views.radioGroup.addView(radioButton, matchWrap());
                }
            }
            group.addView(views.radioGroup, matchWrap());
        }

        views.feedback = makeText("", 13, false);
        views.feedback.setPadding(0, dp(9), 0, 0);
        group.addView(views.feedback, matchWrap());
        container.addView(group, cardParams());
        questionViews.add(views);
    }

    private void checkAnswers() {
        int correct = 0;
        for (QuestionViews views : questionViews) {
            boolean success = isAnswerCorrect(views);
            if (success) {
                correct++;
                views.feedback.setText("Верно");
                views.feedback.setTextColor(Color.rgb(22, 131, 102));
            } else {
                views.feedback.setText("Неверно. Правильный ответ: " + getCorrectAnswer(views.question));
                views.feedback.setTextColor(Color.rgb(217, 79, 92));
            }
            animateIn(views.feedback);
        }

        int total = questionViews.size();
        int score = total == 0 ? 0 : Math.round(correct * 100f / total);
        if (currentLesson >= 0) {
            JSONObject lesson = lessons.optJSONObject(currentLesson);
            if (lesson != null) {
                String id = lesson.optString("id");
                int previous = preferences.getInt("score_" + id, -1);
                if (score > previous) {
                    preferences.edit().putInt("score_" + id, score).apply();
                }
                if (score == 100) addCompleted(id);
            }
        }
        Toast.makeText(this, "Результат: " + correct + " из " + total, Toast.LENGTH_LONG).show();
    }

    private boolean isAnswerCorrect(QuestionViews views) {
        JSONObject question = views.question;
        String type = question.optString("type");
        if ("text".equals(type)) {
            if (views.editText == null) return false;
            String actual = normalize(views.editText.getText().toString());
            JSONArray expected = question.optJSONArray("answers");
            if (expected == null || actual.length() == 0) return false;
            for (int index = 0; index < expected.length(); index++) {
                if (normalize(expected.optString(index)).equals(actual)) return true;
            }
            return false;
        }

        if ("multi".equals(type)) {
            Set<Integer> actual = new HashSet<>();
            for (int index = 0; index < views.checkBoxes.size(); index++) {
                if (views.checkBoxes.get(index).isChecked()) actual.add(index);
            }
            JSONArray expectedArray = question.optJSONArray("answers");
            if (expectedArray == null) return false;
            Set<Integer> expected = new HashSet<>();
            for (int index = 0; index < expectedArray.length(); index++) {
                expected.add(expectedArray.optInt(index));
            }
            return expected.equals(actual);
        }

        if (views.radioGroup == null) return false;
        int checkedId = views.radioGroup.getCheckedRadioButtonId();
        for (int index = 0; index < views.radioGroup.getChildCount(); index++) {
            if (views.radioGroup.getChildAt(index).getId() == checkedId) {
                return index == question.optInt("answer", -1);
            }
        }
        return false;
    }

    private String getCorrectAnswer(JSONObject question) {
        String type = question.optString("type");
        if ("text".equals(type)) {
            JSONArray answers = question.optJSONArray("answers");
            return answers == null ? "" : answers.optString(0);
        }
        if ("multi".equals(type)) {
            JSONArray answers = question.optJSONArray("answers");
            JSONArray options = question.optJSONArray("options");
            if (answers == null || options == null) return "";
            StringBuilder result = new StringBuilder();
            for (int index = 0; index < answers.length(); index++) {
                if (result.length() > 0) result.append(", ");
                result.append(options.optString(answers.optInt(index)));
            }
            return result.toString();
        }
        JSONArray options = question.optJSONArray("options");
        return options == null ? "" : options.optString(question.optInt("answer", 0));
    }

    private String normalize(String value) {
        return value.trim()
                .toLowerCase(Locale.ROOT)
                .replaceAll("\\s+", " ")
                .replace("\"", "")
                .replace("'", "")
                .replace("«", "")
                .replace("»", "");
    }

    private void markCurrentComplete() {
        if (currentLesson < 0) return;
        JSONObject lesson = lessons.optJSONObject(currentLesson);
        if (lesson == null) return;
        addCompleted(lesson.optString("id"));
        Toast.makeText(this, "Урок отмечен как пройденный", Toast.LENGTH_SHORT).show();
    }

    private void addCompleted(String id) {
        Set<String> completed = getCompleted();
        completed.add(id);
        preferences.edit().putStringSet("completed", completed).apply();
    }

    private Set<String> getCompleted() {
        return new HashSet<>(preferences.getStringSet("completed", new HashSet<String>()));
    }

    private int getCompletedCount() {
        if (lessons == null) return 0;
        Set<String> completed = getCompleted();
        int count = 0;
        for (int index = 0; index < lessons.length(); index++) {
            JSONObject lesson = lessons.optJSONObject(index);
            if (lesson != null && completed.contains(lesson.optString("id"))) count++;
        }
        return count;
    }

    private int getQuestionCount() {
        if (lessons == null) return 0;
        int count = 0;
        for (int index = 0; index < lessons.length(); index++) {
            JSONObject lesson = lessons.optJSONObject(index);
            if (lesson != null) count += getQuestionCountFor(lesson);
        }
        return count;
    }

    private int getQuestionCountFor(JSONObject lesson) {
        JSONArray quiz = lesson.optJSONArray("quiz");
        return quiz == null ? 0 : quiz.length();
    }

    private int getProgressPercent() {
        if (lessons == null || lessons.length() == 0) return 0;
        return Math.round(getCompletedCount() * 100f / lessons.length());
    }

    private void clearContent() {
        questionViews.clear();
        ScrollView scrollView = new ScrollView(this);
        scrollView.setBackgroundColor(Color.rgb(245, 247, 251));
        scrollView.setFillViewport(true);
        container = new LinearLayout(this);
        container.setOrientation(LinearLayout.VERTICAL);
        container.setPadding(dp(20), dp(20), dp(20), dp(20));
        container.setAlpha(0f);
        container.setTranslationY(dp(12));
        scrollView.addView(container, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT));
        setContentView(scrollView);
    }

    private void showFatalError(String message) {
        currentLesson = -1;
        clearContent();
        addTitle("Python Академия", 26);
        addText(message, 16, false);
        animateIn(container);
    }

    private TextView makeText(String value, float size, boolean bold) {
        TextView text = new TextView(this);
        text.setText(value);
        text.setTextSize(size);
        text.setTextColor(Color.rgb(62, 74, 96));
        if (bold) text.setTypeface(Typeface.DEFAULT_BOLD);
        text.setPadding(0, dp(6), 0, dp(6));
        return text;
    }

    private TextView addTitle(String value, float size) {
        TextView text = addText(value, size, true);
        text.setTextColor(Color.rgb(23, 32, 51));
        return text;
    }

    private TextView addText(String value, float size, boolean bold) {
        TextView text = makeText(value, size, bold);
        container.addView(text, matchWrap());
        return text;
    }

    private void addCode(String code) {
        TextView text = makeText(code, 13, false);
        text.setTypeface(Typeface.MONOSPACE);
        text.setTextColor(Color.WHITE);
        text.setBackground(gradient(Color.rgb(17, 24, 39), Color.rgb(30, 41, 59), dp(12)));
        int padding = dp(14);
        text.setPadding(padding, padding, padding, padding);
        container.addView(text, cardParams());
    }

    private Button addButton(String label, View.OnClickListener listener) {
        Button button = new Button(this);
        button.setText(label);
        button.setAllCaps(false);
        button.setTextColor(Color.WHITE);
        button.setTextSize(14);
        button.setTypeface(Typeface.DEFAULT_BOLD);
        button.setMinHeight(dp(48));
        int padding = dp(15);
        button.setPadding(padding, dp(10), padding, dp(10));
        button.setBackground(gradient(Color.rgb(108, 92, 231), Color.rgb(91, 73, 215), dp(12)));
        button.setOnClickListener(listener);
        LinearLayout.LayoutParams params = cardParams();
        container.addView(button, params);
        return button;
    }

    private GradientDrawable rounded(int color, int radius) {
        GradientDrawable drawable = new GradientDrawable();
        drawable.setColor(color);
        drawable.setCornerRadius(radius);
        return drawable;
    }

    private GradientDrawable gradient(int startColor, int endColor, int radius) {
        GradientDrawable drawable = new GradientDrawable(
                GradientDrawable.Orientation.TL_BR,
                new int[]{startColor, endColor}
        );
        drawable.setCornerRadius(radius);
        return drawable;
    }

    private void animateIn(View view) {
        if (view == null) return;
        view.setAlpha(0f);
        view.setTranslationY(dp(10));
        view.animate()
                .alpha(1f)
                .translationY(0f)
                .setDuration(350)
                .setInterpolator(new DecelerateInterpolator())
                .start();
    }

    private LinearLayout.LayoutParams cardParams() {
        LinearLayout.LayoutParams params = matchWrap();
        params.setMargins(0, dp(7), 0, dp(7));
        return params;
    }

    private LinearLayout.LayoutParams matchWrap() {
        return new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT);
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private String readAsset(String name) throws IOException {
        try (InputStream input = getAssets().open(name)) {
            ByteArrayOutputStream output = new ByteArrayOutputStream();
            byte[] buffer = new byte[8192];
            int count;
            while ((count = input.read(buffer)) != -1) {
                output.write(buffer, 0, count);
            }
            return new String(output.toByteArray(), "UTF-8");
        }
    }

    @Override
    public void onBackPressed() {
        if (currentLesson >= 0) {
            showLessonList();
        } else {
            super.onBackPressed();
        }
    }
}
