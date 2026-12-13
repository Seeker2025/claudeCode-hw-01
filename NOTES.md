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

## Feature 1

### Prompt

Працюй у режимі планування. Файли не змінюй до затвердження плану. План складай українською.

Завдання: у цьому проєкті (Vite + React, JavaScript, styled-components) створи сторінку-каталог покемонів із картками. Дані бери з https://pokeapi.co/api/v2 (список через /pokemon?limit=20, деталі кожного покемона за url з поля results). На кожній картці: зображення покемона, його назва і властивості (типи, зріст, вага, а також характеристики hp, attack, defense). Використай наявну тему styled-components і функцію fetchPokemonList, якщо вони є.

Готово, коли:
- на сторінці видно 20 карток із зображенням, назвою та властивостями;
- під час завантаження показується індикатор завантаження;
- якщо запит не вдався, показується повідомлення про помилку (перевір, тимчасово вказавши неправильну адресу API, потім поверни правильну);
- у консолі браузера немає помилок.

Перевірка: запусти dev-сервер (npm run dev) і перевір результат у браузері (через Claude in Chrome або інший доступний інструмент). Покажи, що саме перевірив, що побачив і чого не перевірив. Якщо браузера немає, прямо скажи про це, не вигадуй результат. Якщо в консолі є помилки, наведи їх дослівно.

Перед планом задай мені всі питання, що залишилися незрозумілими (не більше 5 за раз).

Після затвердження плану, перед написанням коду, додай у кінець NOTES.md (нічого не видаляючи) розділ «## Feature 1» з підрозділами «### Prompt», «### Plan changes» і «### Plan»:
- Prompt: повний текст цього запиту дослівно.
- Plan changes: українською перелічи, що я просив змінити в плані, або напиши None.
- Plan: затверджений план без змін, лише заголовки зроби на три рівні нижчими (максимум до рівня ######; заголовки глибші за шостий рівень зроби жирним текстом).

Потім виконай план. Коміт не роби.

### Plan changes

None

### Plan

#### Feature 1: каталог покемонів із картками

##### Context
Зараз сторінка (`src/App.jsx`) показує лише імена 20 покемонів. Потрібен каталог із 20 картками, на кожній: зображення, назва, типи, зріст, вага, характеристики hp / attack / defense. Дані беруться з PokeAPI: список через `/pokemon?limit=20`, деталі кожного покемона за `url` з поля `results`. Треба використати наявні тему styled-components (`src/styles/theme.js`, «Midnight Blue») і функцію `fetchPokemonList` (`src/api/pokeApi.js`).

Відповіді на уточнювальні питання:
- **Зображення:** піксельний спрайт `sprites.front_default` (96×96), збільшений з `image-rendering: pixelated`.
- **Одиниці:** зріст у метрах, вага в кілограмах (дм ÷ 10, гг ÷ 10), наприклад 0.7 m і 6.9 kg.
- **Часткова помилка:** якщо не вдався список, показується повідомлення про помилку на всю сторінку. Якщо не вдалися деталі окремих покемонів, решта карток показується, а невдала картка має позначку помилки (`Promise.allSettled`).
- **Вигляд:** характеристики показуються числом і смужкою, типи кольоровими бейджами з контрастом ≥ 4.5:1.

##### Дані зразка (`/pokemon/1/`)
- `id: 1`, `name: "bulbasaur"`, `height: 7`, `weight: 69`
- `types[].type.name`: `grass`, `poison`
- `stats[]`: `{ base_stat, stat: { name } }`, потрібні `hp` 45, `attack` 49, `defense` 49
- `sprites.front_default`: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png`

##### Кроки

###### 1. API: `src/api/pokeApi.js`
- `fetchPokemonList` залишається без змін.
- Додаю `fetchPokemonDetails(url, { signal })` з тим самим патерном: `fetch`, перевірка `res.ok`, інакше `throw new Error(...)` зі статусом.
- Додаю чисту функцію `toPokemonCard(data)`, яка повертає `{ id, name, image, types: string[], heightM, weightKg, stats: { hp, attack, defense } }`. Зріст і вагу ділить на 10, характеристики шукає за `stat.name`.

###### 2. Хук: `src/hooks/usePokemonCatalog.js`
- Стан: `status` (`loading` | `error` | `success`), `error`, `items`.
- У `useEffect` з `AbortController` викликає `fetchPokemonList(20)`. Потім робить `Promise.allSettled` по `results.map(r => fetchPokemonDetails(r.url))` і для кожного результату формує `{ name, status: 'ok', data }` або `{ name, status: 'error', message }`.
- `AbortError` ігнорується (так само, як зараз в `App.jsx`), інші помилки йдуть у `console.error` і стан `error`.
- `console.log` з іменами з поточного `App.jsx` прибираю: перевірку API він уже виконав, і каталог його замінює.

###### 3. Тема: `src/styles/theme.js`
- Додаю `typeColors`: 18 типів, кожен із парою `{ bg, text }`. Колір тексту `#0D1117` або `#FFFFFF`, обирається за кращим контрастом; мінімум серед усіх типів 5.58 (poison з білим текстом).
- Додаю `stats` (кольори смужок hp / attack / defense) і `statMax: 255`.
- Наявні кольори не змінюю.

###### 4. Компоненти (styled-components, лише значення з теми)
- `src/components/Loader.jsx`: спінер на `@keyframes` з `role="status"` і текстом «Loading…».
- `src/components/ErrorMessage.jsx`: блок із `role="alert"` і текстом помилки (`theme.colors.error`).
- `src/components/PokemonCard.jsx`:
  - спрайт 96→120px, `image-rendering: pixelated`, `alt` з іменем, `loading="lazy"`
  - номер `#001` і назва
  - бейджі типів
  - зріст і вага
  - три смужки характеристик (`width: value / statMax`)
  - варіант для невдалої картки: ім'я і повідомлення «Failed to load details».
- `src/App.jsx`: заголовок «Pokémon catalog», далі `Loader`, `ErrorMessage` або сітка `CardGrid` (`repeat(auto-fill, minmax(220px, 1fr))`) з 20 `PokemonCard`. Старі `List` / `Item` видаляю.

###### 5. NOTES.md
Перед написанням коду додаю в кінець розділ `## Feature 1` з підрозділами `### Prompt` (запит дослівно), `### Plan changes` (`None`, якщо план не змінювали) і `### Plan` (цей план, заголовки на три рівні нижче, глибші за `######` жирним). Нічого не видаляю.

###### 6. Коміт не роблю.

##### Перевірка
1. `npm run lint` і `npm run build` без помилок.
2. Dev-сервер (`npm run dev`, вже запущений на http://localhost:5173/claudeCode-hw-01/) у Claude in Chrome:
   - **Картки:** через `get_page_text` / `find` перевіряю 20 карток з іменем, типами, зростом, вагою, hp / attack / defense; через JS (`document.querySelectorAll('img')`) перевіряю, що 20 зображень мають `naturalWidth > 0`; роблю скриншот.
   - **Консоль:** `read_console_messages` з `onlyErrors: true`; якщо помилки є, наводжу їх дослівно.
   - **Індикатор завантаження:** роблю скриншот одразу після навігації. Якщо завантаження занадто швидке, тимчасово додаю затримку (`await new Promise(r => setTimeout(r, 3000))`) у хук, перевіряю «Loading…», потім прибираю затримку.
   - **Помилка:** тимчасово міняю `BASE_URL` на неправильний (`https://pokeapi.co/api/v2-wrong`), перевіряю повідомлення про помилку на сторінці, потім повертаю правильну адресу й перевіряю, що каталог знову працює і в `git diff` не лишилося тимчасових змін.
3. У звіті окремо: що перевірив, що побачив, чого не перевірив (наприклад, часткову помилку окремої картки, якщо її не відтворював).

## Feature 2

### Prompt

Працюй у режимі планування. Файли не змінюй до затвердження плану. План складай українською.

Завдання: додай над каталогом покемонів поле пошуку за назвою.
- Пошук без урахування регістру, з обрізанням пробілів на початку і в кінці.
- Порожнє поле повертає повний каталог.
- Публічне API https://pokeapi.co/api/v2 не має ендпоінта для пошуку за частиною назви. Запропонуй і поясни варіант (фільтрація вже завантажених карток або один раз завантажений повний список назв) і запитай мене перед планом, який обрати.
- Якщо потрібен запит до API, використай наявну функцію fetchPokemonList із файлу pokeApi (знайди його в проєкті) і не дублюй код запиту.
- Коли нічого не знайдено, сторінка показує повідомлення про це.
- Збережи наявні індикатор завантаження і повідомлення про помилку.

Готово, коли:
- коли результати є: показуються лише картки, назви яких містять введений текст (наприклад, "char" залишає charmander, charmeleon, charizard);
- коли результатів немає (наприклад, "zzzz"): картки не показуються, видно повідомлення, що нічого не знайдено;
- коли поле порожнє: показується повний каталог;
- під час завантаження і при помилці запиту індикатор і повідомлення працюють як раніше;
- у консолі браузера немає помилок.

Перевірка: запусти dev-сервер (npm run dev) і перевір усі три випадки пошуку в браузері (через Claude in Chrome або інший доступний інструмент). Покажи, що саме перевірив, що побачив і чого не перевірив. Якщо браузера немає, прямо скажи про це, не вигадуй результат. Якщо в консолі є помилки, наведи їх дослівно.

Перед планом задай мені всі питання, що залишилися незрозумілими (не більше 5 за раз).

Після затвердження плану, перед написанням коду, додай у кінець NOTES.md (нічого не видаляючи, зокрема розділ «Feature 1») розділ «## Feature 2» з підрозділами «### Prompt», «### Plan changes» і «### Plan»:
- Prompt: повний текст цього запиту дослівно.
- Plan changes: українською перелічи, що я просив змінити в плані, або напиши None.
- Plan: затверджений план без змін, лише заголовки зроби на три рівні нижчими (максимум до рівня ######; заголовки глибші за шостий рівень зроби жирним текстом).

Потім виконай план. Коміт не роби.

### Plan changes

None

### Plan

#### Feature 2: пошук покемонів за назвою

##### Context
Каталог (`src/App.jsx`) показує 20 карток, які завантажує хук `usePokemonCatalog` (`src/hooks/usePokemonCatalog.js`). Над каталогом треба додати поле пошуку за назвою: регістр не враховується, пробіли на початку й у кінці обрізаються, порожнє поле показує повний каталог, а коли нічого не знайдено, з'являється повідомлення. Індикатор завантаження і повідомлення про помилку мають працювати як раніше.

Відповіді на уточнювальні питання:
- **Підхід:** варіант A, тобто фільтрувати вже завантажені 20 карток на клієнті. Нових запитів до API немає, тому `fetchPokemonList` (`src/api/pokeApi.js`) і далі викликається лише в хуку, як зараз, і код запиту не дублюється. Обмеження: шукаються тільки перші 20 покемонів.
- **Тригер:** фільтр оновлюється під час введення, без кнопки.
- **Мова UI:** англійська.
- **Додатково:** лічильник результатів і кнопка очищення (×).

##### Кроки

###### 1. Компонент `src/components/SearchBar.jsx` (новий)
- Пропси: `value`, `onChange(value)`, `total`, `shown`.
- `<label>` «Search by name» (візуально прихований, але доступний для скрінрідерів) і `<input type="search" placeholder="Search Pokémon by name…" autoComplete="off">`.
- Кнопка очищення `×` з `aria-label="Clear search"` показується лише тоді, коли поле не порожнє. Вона викликає `onChange('')` і повертає фокус у поле. Нативний хрестик `type="search"` ховаю через `::-webkit-search-cancel-button { appearance: none }`, щоб не було двох хрестиків.
- Лічильник `Showing {shown} of {total}` з `aria-live="polite"` показується, коли запит після `trim()` не порожній.
- Стилі через styled-components, лише кольори з теми (`surface`, `border`, `text`, `textMuted`, `accent` для `:focus-visible`, `radius`). Тему не змінюю.

###### 2. `src/App.jsx`
- Стан `const [query, setQuery] = useState('')`.
- `const normalized = query.trim().toLowerCase()`.
- `const visibleItems = useMemo(() => normalized ? items.filter((item) => item.name.toLowerCase().includes(normalized)) : items, [items, normalized])`. Фільтр іде за `item.name`, тому картки з помилкою деталей (`PokemonCardError`) теж фільтруються.
- Гілки `loading` і `error` залишаю без змін. `SearchBar` рендериться лише в гілці `success`, над сіткою.
- Якщо `visibleItems.length === 0`, замість `CardGrid` показую блок `NoResults` (`role="status"`) з текстом `No Pokémon found for "{query.trim()}"`. Інакше показую `CardGrid` з `visibleItems`.

###### 3. `NOTES.md`
Перед написанням коду додаю в кінець розділ `## Feature 2` з підрозділами `### Prompt` (запит дослівно), `### Plan changes` (`None`, якщо план не змінювали) і `### Plan` (цей план, заголовки на три рівні нижче, глибші за `######` жирним). Нічого не видаляю, розділ «Feature 1» лишається.

###### 4. Коміт не роблю.

##### Перевірка
1. `npm run lint` і `npm run build` проходять без помилок.
2. `npm run dev`, сторінка http://localhost:5173/claudeCode-hw-01/ у Claude in Chrome:
   - **Порожнє поле:** 20 карток, лічильника немає.
   - **"char":** через `form_input` або введення тексту лишаються саме charmander, charmeleon і charizard, лічильник «Showing 3 of 20». Також перевіряю `"  CHAR  "` (регістр і пробіли), результат має бути той самий.
   - **"zzzz":** карток немає (`document.querySelectorAll('article').length === 0`), видно `No Pokémon found for "zzzz"`.
   - **Очищення:** кнопка × повертає 20 карток.
   - **Завантаження й помилка:** тимчасово додаю затримку в хук і перевіряю «Loading…». Потім тимчасово міняю `BASE_URL` на неправильний і перевіряю повідомлення про помилку. Після цього повертаю все назад і через `git diff` переконуюся, що тимчасових змін не лишилося.
   - **Консоль:** `read_console_messages` з `onlyErrors`. Якщо помилки є, наводжу їх дослівно (помилки, які я спричинив навмисно неправильною адресою, позначаю окремо).
   - Роблю скриншоти для кожного випадку.
3. У звіті окремо: що перевірив, що побачив і чого не перевірив. Якщо браузер недоступний, прямо про це кажу.
