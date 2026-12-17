# Frontend Interview Prep

A VS Code Dark+ styled interview question practice app with 41 bilingual (EN / 中文) questions covering React, JavaScript, Browser & CSS, Projects & Scenarios, and Behavioral & HR.

## Features

- **Question bank**: 41 common interviewer questions grouped into 5 categories
- **Bilingual**: one-click EN / 中文 switch for questions, answers, and UI
- **Flashcard flow**: answers stay hidden until you click "Show Answer"; navigating resets the answer
- **Mastery tracking**: mark questions as mastered; progress is saved in `localStorage`
- **Question menu**: jump to any question grouped by category
- **Random question**: shuffle to a random question for quick drilling
- **Keyboard**: `←` / `→` previous/next, `Space` show/hide answer

## Run

```bash
npm install
npm run dev
```

## Structure

```
src/
  data/
    react.js       10 React questions
    js.js          5 JavaScript questions
    browser.js     6 Browser & CSS questions
    project.js     4 project & scenario questions
    behavioral.js  16 behavioral & HR questions
    index.js       categories + combined question list
  App.jsx          layout, navigation, reveal, mastery, language
  i18n.js          UI text (EN / 中文)
  App.css          VS Code Dark+ theme
```
