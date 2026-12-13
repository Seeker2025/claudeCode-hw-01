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
