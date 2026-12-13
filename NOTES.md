# Notes

## Стек

- Vite + React (JavaScript, без TypeScript)
- styled-components для стилів
- oxlint для лінтингу (іде в шаблоні Vite)

## Команди

- `npm run dev` — запустити dev-сервер (http://localhost:5173)
- `npm run build` — зібрати проєкт у `dist/`
- `npm run lint` — перевірити код через oxlint

## PokeAPI

Базова адреса: `https://pokeapi.co/api/v2`. Функція `fetchPokemonList` у `src/api/pokeApi.js` запитує `/pokemon?limit=20` і повертає поле `results` (масив об'єктів `{ name, url }`).

## Журнал змін / Changelog

### 2026-12-13 — обробка помилок у `fetchPokemonList` / error handling in `fetchPokemonList`

**UA.** Проаналізовано, чи варто додати `try...catch` у `fetchPokemonList` (`src/api/pokeApi.js`). Рішення: код не змінювати.
- `fetch` не кидає помилку на HTTP-статуси 4xx/5xx, тому функція вже перевіряє `res.ok` і кидає `Error` зі статусом відповіді.
- Мережеві помилки, `AbortError` і помилки `res.json()` і так відхиляють Promise, який повертає `async`-функція, тож вони доходять до місця виклику без додаткового коду.
- `try...catch`, що лише перекидає помилку далі, нічого не додає. Якщо ж «проковтнути» помилку (повернути `[]` або `null`), UI не зможе відрізнити порожній список від збою.
- Обробку залишено там, де функцію викликають (`.catch` у `src/App.jsx`). Тільки компонент знає, що робити з помилкою: показати повідомлення, ігнорувати `AbortError` при розмонтуванні, змінити стан. Функція API відповідає лише за отримання даних і повідомлення про збій.

**EN.** Evaluated whether to add `try...catch` to `fetchPokemonList` (`src/api/pokeApi.js`). Decision: no code change.
- `fetch` does not throw on HTTP 4xx/5xx statuses, so the function already checks `res.ok` and throws an `Error` with the response status.
- Network errors, `AbortError` and `res.json()` failures already reject the Promise returned by the `async` function, so they reach the caller without extra code.
- A `try...catch` that only rethrows adds nothing. Swallowing the error (returning `[]` or `null`) would leave the UI unable to tell an empty list from a failure.
- Error handling stays at the call site (`.catch` in `src/App.jsx`). Only the component knows what to do with an error: show a message, ignore `AbortError` on unmount, update state. The API function is only responsible for getting the data and reporting failures.

### 2026-12-13 — темна тема інтерфейсу

Інтерфейс переведено на темну тему «Midnight Blue» зі світлим текстом (контраст не нижче WCAG AA). Усі кольори винесено в `src/styles/theme.js` і підключено через `ThemeProvider` та `createGlobalStyle` зі `styled-components`.

### 2026-12-13 — підготовка до GitHub Pages / GitHub Pages deployment setup

**UA.** Проєкт підготовлено до публікації на GitHub Pages через GitHub Actions за офіційним прикладом з документації Vite (static deploy).
- `vite.config.js`: додано `base: '/claudeCode-hw-01/'`, бо сайт відкриватиметься за адресою `https://<user>.github.io/claudeCode-hw-01/`, і шляхи до JS та `favicon.svg` мають містити ім'я репозиторію.
- Новий файл `.github/workflows/deploy.yml`: при push у `main` (або вручну через `workflow_dispatch`) виконує `npm ci` і `npm run build`, потім публікує `dist/` через `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5` і `actions/deploy-pages@v5`. Також використовуються `actions/checkout@v7` і `actions/setup-node@v7` (Node `lts/*`).
- Перевірено: `npm run build` проходить локально, `package-lock.json` є в репозиторії (потрібен для `npm ci`).
- Щоб деплой запрацював, у GitHub треба один раз вибрати **Settings → Pages → Source: GitHub Actions**.

**EN.** Prepared the project for publishing on GitHub Pages via GitHub Actions, following the official example from the Vite docs (static deploy).
- `vite.config.js`: added `base: '/claudeCode-hw-01/'`, because the site will be served at `https://<user>.github.io/claudeCode-hw-01/`, so the paths to JS and `favicon.svg` must include the repository name.
- New file `.github/workflows/deploy.yml`: on push to `main` (or manually via `workflow_dispatch`) it runs `npm ci` and `npm run build`, then publishes `dist/` with `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5` and `actions/deploy-pages@v5`. It also uses `actions/checkout@v7` and `actions/setup-node@v7` (Node `lts/*`).
- Verified: `npm run build` passes locally and `package-lock.json` is in the repository (required by `npm ci`).
- For the deployment to work, select **Settings → Pages → Source: GitHub Actions** in GitHub once.
