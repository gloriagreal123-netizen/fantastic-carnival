package com.pythonacademy.nativeapp;

import android.app.Activity;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Typeface;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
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

/** Native offline Python course with lessons, quizzes and local progress. */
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
        addTitle("Python Академия", 28);
        addText("Пройдено " + getCompleted().size() + " из " + lessons.length(), 14, false);
        addText("Выберите урок. После него можно проверить свои ответы.", 14, false);

        for (int index = 0; index < lessons.length(); index++) {
            JSONObject lesson = lessons.optJSONObject(index);
            if (lesson == null) continue;
            final int lessonIndex = index;
            String title = String.format(Locale.ROOT, "%02d. %s", index + 1, lesson.optString("title"));
            addButton(title, new View.OnClickListener() {
                @Override
                public void onClick(View view) {
                    showLesson(lessonIndex);
                }
            });
        }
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
        addText(lesson.optString("module"), 12, false);
        addTitle(lesson.optString("title"), 26);
        addText(lesson.optString("description"), 15, false);

        JSONArray sections = lesson.optJSONArray("sections");
        if (sections != null) {
            for (int sectionIndex = 0; sectionIndex < sections.length(); sectionIndex++) {
                JSONObject section = sections.optJSONObject(sectionIndex);
                if (section != null) renderSection(section);
            }
        }
        addText("Совет: " + lesson.optString("tip"), 13, false);
        addTitle("Практика", 22);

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
    }

    private void renderSection(JSONObject section) {
        String type = section.optString("type");
        if ("h".equals(type)) {
            addTitle(section.optString("text"), 20);
        } else if ("code".equals(type)) {
            addCode(section.optString("code"));
        } else if ("ul".equals(type)) {
            JSONArray items = section.optJSONArray("items");
            if (items != null) {
                for (int index = 0; index < items.length(); index++) {
                    addText("• " + items.optString(index), 14, false);
                }
            }
        } else {
            TextView text = addText(section.optString("text"), 14, false);
            if ("note".equals(type)) {
                int padding = dp(12);
                text.setPadding(padding, padding, padding, padding);
                text.setBackgroundColor(Color.rgb(239, 236, 255));
            }
        }
    }

    private void renderQuestion(JSONObject question, int index) {
        QuestionViews views = new QuestionViews();
        views.question = question;

        LinearLayout group = new LinearLayout(this);
        group.setOrientation(LinearLayout.VERTICAL);
        int padding = dp(12);
        group.setPadding(padding, padding, padding, padding);
        group.setBackgroundColor(Color.rgb(240, 242, 248));

        TextView questionText = new TextView(this);
        questionText.setText((index + 1) + ". " + question.optString("question"));
        questionText.setTextSize(16);
        questionText.setTypeface(Typeface.DEFAULT_BOLD);
        questionText.setTextColor(Color.rgb(23, 32, 51));
        group.addView(questionText, matchWrap());

        String type = question.optString("type");
        if ("text".equals(type)) {
            views.editText = new EditText(this);
            views.editText.setHint(question.optString("placeholder", "Ваш ответ"));
            views.editText.setSingleLine(true);
            group.addView(views.editText, matchWrap());
        } else if ("multi".equals(type)) {
            JSONArray options = question.optJSONArray("options");
            if (options != null) {
                for (int optionIndex = 0; optionIndex < options.length(); optionIndex++) {
                    CheckBox checkBox = new CheckBox(this);
                    checkBox.setText(options.optString(optionIndex));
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
                    radioButton.setId(View.generateViewId());
                    views.radioGroup.addView(radioButton, matchWrap());
                }
            }
            group.addView(views.radioGroup, matchWrap());
        }

        views.feedback = new TextView(this);
        views.feedback.setTextSize(13);
        group.addView(views.feedback, matchWrap());
        container.addView(group, matchWrap());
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

    private void clearContent() {
        questionViews.clear();
        ScrollView scrollView = new ScrollView(this);
        scrollView.setBackgroundColor(Color.rgb(245, 247, 251));
        container = new LinearLayout(this);
        container.setOrientation(LinearLayout.VERTICAL);
        container.setPadding(dp(20), dp(20), dp(20), dp(20));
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
    }

    private TextView addTitle(String value, float size) {
        TextView text = addText(value, size, true);
        text.setTextColor(Color.rgb(23, 32, 51));
        return text;
    }

    private TextView addText(String value, float size, boolean bold) {
        TextView text = new TextView(this);
        text.setText(value);
        text.setTextSize(size);
        text.setTextColor(Color.rgb(62, 74, 96));
        if (bold) text.setTypeface(Typeface.DEFAULT_BOLD);
        text.setPadding(0, dp(6), 0, dp(6));
        container.addView(text, matchWrap());
        return text;
    }

    private void addCode(String code) {
        TextView text = new TextView(this);
        text.setText(code);
        text.setTextSize(13);
        text.setTypeface(Typeface.MONOSPACE);
        text.setTextColor(Color.WHITE);
        text.setBackgroundColor(Color.rgb(17, 24, 39));
        int padding = dp(12);
        text.setPadding(padding, padding, padding, padding);
        container.addView(text, matchWrap());
    }

    private Button addButton(String label, View.OnClickListener listener) {
        Button button = new Button(this);
        button.setText(label);
        button.setOnClickListener(listener);
        LinearLayout.LayoutParams params = matchWrap();
        params.setMargins(0, dp(5), 0, dp(5));
        container.addView(button, params);
        return button;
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
