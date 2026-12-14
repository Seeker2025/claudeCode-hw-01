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

### Code review

Рев'ю і перевірку в браузері провели вже після коміту фічі (`5df4946 feat: add Pokémon catalog with detail cards`). Рев'ю запускали командою `/code-review 5df4946^..5df4946`. Виправлення закомічене окремо в гілці `feat/theme-toggle`.

- **Знахідка (important), `src/hooks/usePokemonCatalog.js:28`:** `toPokemonCard` викликається всередині `settled.map` у зовнішньому `try`. Якщо одна відповідь з деталями має несподівану форму (немає `stats` чи `types`, або `sprites` дорівнює `null`), помилку ловить загальний `catch`. Він ставить `status: 'error'`, і замість каталогу показується повноекранне «Could not load Pokémon». Через це `Promise.allSettled` перестає ізолювати картки одна від одної.
  **Рішення:** виправити. Виклик `toPokemonCard` обгорнуто в окремий `try/catch`, який для такої картки повертає `{ name, url, status: 'error', message }`. Попутно `result.reason.message` замінено на `result.reason?.message`. Коміт `09d0e6c fix: isolate per-card errors in usePokemonCatalog`.

### After review

- Виправити знахідку рев'ю.
- Пояснити, чи правка прибирає причину, чи лише ховає симптом. Відповідь: вона прибирає причину бага з рев'ю, тобто завеликий `catch`, через який помилка однієї картки валила весь каталог. Сама `toPokemonCard` і далі кидає помилку на відповідь без потрібних полів, і так зроблено навмисно: поблажлива функція показала б зламані дані як нормальну картку з нулями. Вікно деталей окремої правки не потребує, бо `toPokemonDetails` викликається всередині `.then` і помилка потрапляє в `.catch`.
- Показати `git diff` і `git status`. Змінено лише `src/hooks/usePokemonCatalog.js`.
- Перевірити виправлення в браузері, не змінюючи файлів проєкту, і перевірити звичайний сценарій.
- Не комітити до окремої команди й лишатися на `feat/theme-toggle`. Потім закомітити з повідомленням `fix: isolate per-card errors in usePokemonCatalog`.

### Browser check

Dev-сервер Vite на `http://localhost:5179/claudeCode-hw-01/`, Claude in Chrome. Помилки моделювалися підміною `window.fetch` через JavaScript на сторінці та перемонтуванням застосунку (новий `#root` і повторний імпорт `main.jsx`). Файли проєкту не змінювалися.

- **Звичайне завантаження:** відкрив сторінку. Побачив 20 карток з картинками, типами, зростом, вагою і характеристиками.
- **Відповідь без `stats` для Charmander (`/pokemon/4/`):** підміна видаляла `stats` зі справжньої відповіді, потім перемонтування. Побачив 19 звичайних карток і картку Charmander «Failed to load details» з текстом «Cannot read properties of undefined (reading 'find')». Повноекранного «Could not load Pokémon» немає, у консолі `Unexpected details shape for charmander`.
- **Індикатор завантаження:** затримав запит списку на 4 с, перемонтував. Побачив спінер «Loading Pokémon…», потім 20 карток.
- **Зламана адреса списку:** підміна надсилала запит на `/pokemonnn?limit=20`, перемонтування. Побачив повноекранне «Could not load Pokémon» з текстом «PokeAPI responded with 400».
- **Повернення правильної адреси:** перезавантажив сторінку, після чого підміни вже немає. Побачив 20 карток без помилок; `git status` показує лише `src/hooks/usePokemonCatalog.js`.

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

## Feature 3

### Prompt

Працюй у режимі планування. Файли не змінюй до затвердження плану. План складай українською.

Завдання: додай перемикач світлої і темної теми.
- Розшир наявну тему на styled-components (ThemeProvider і createGlobalStyle), а не створюй окрему систему. Усі кольори мають задаватися в одному місці.
- Світлу палітру запропонуй сам і узгодь зі мною в питаннях перед планом.
- Перемикач розмісти у видимому місці сторінки (над каталогом), з зрозумілою підписом і атрибутом aria-label. Стан теми має бути зрозумілий за зовнішнім виглядом перемикача.
- Вибрана тема зберігається в localStorage і застосовується після перезавантаження сторінки. Тему читай до першого рендеру, щоб не було короткого мигання неправильної теми.
- Якщо в localStorage немає значення, ще не вибрано тему або значення некоректне, використовуй тему за замовчуванням (запитай мене, яку: темну чи системну за prefers-color-scheme). Якщо localStorage недоступне, застосунок не повинен падати.
- Контраст тексту й фону не нижчий за WCAG AA (4.5:1) в обох темах.
- Збережи наявні картки, пошук, індикатор завантаження і повідомлення про помилку.

Готово, коли:
- у темній темі сторінка виглядає темною зі світлим текстом, у світлій теми світлою з темним текстом, усі елементи (картки, поле пошуку, перемикач) змінюють вигляд;
- після вибору теми і перезавантаження сторінки (F5) залишається вибрана тема, без мигання іншої;
- після очищення localStorage сторінка відкривається з темою за замовчуванням;
- у консолі браузера немає помилок.

Перевірка: запусти dev-сервер (npm run dev) і перевір усі пункти в браузері (через Claude in Chrome або інший доступний інструмент). Покажи, що саме перевірив, що побачив і чого не перевірив. Якщо браузера немає, прямо скажи про це, не вигадуй результат. Якщо в консолі є помилки, наведи їх дослівно.

Перед планом задай мені всі питання, що залишилися незрозумілими (не більше 5 за раз).

Після затвердження плану, перед написанням коду, додай у кінець NOTES.md (нічого не видаляючи, зокрема розділи «Feature 1» і «Feature 2») розділ «## Feature 3» з підрозділами «### Prompt», «### Plan changes» і «### Plan»:
- Prompt: повний текст цього запиту дослівно.
- Plan changes: українською перелічи, що я просив змінити в плані, або напиши None.
- Plan: затверджений план без змін, лише заголовки зроби на три рівні нижчими (максимум до рівня ######; заголовки глибші за шостий рівень зроби жирним текстом).

Потім виконай план. Коміт не роби.

### Plan changes

None

### Plan

#### Feature 3: перемикач світлої і темної теми

##### Context
Зараз застосунок має лише темну тему «Midnight Blue» (`src/styles/theme.js`). Її підключено через `ThemeProvider` у `src/main.jsx` і `GlobalStyle` (`createGlobalStyle`, де жорстко задано `color-scheme: dark`). Треба додати світлу тему і перемикач над каталогом. Вибір зберігається в `localStorage` і застосовується до першого рендеру, без мигання. Контраст в обох темах має бути ≥ 4.5:1. Картки, пошук, індикатор завантаження і повідомлення про помилку мають працювати як раніше.

Відповіді на уточнювальні питання:
- **Світла палітра «Daylight»:** фон `#FFFFFF`, поверхня `#F6F8FA`, текст `#1F2328`, приглушений текст `#59636E`, акцент `#0969DA`, текст на акценті `#FFFFFF`, рамки `#D1D9E0`, помилка `#D1242F`.
- **Тема за замовчуванням:** системна, за `prefers-color-scheme` (`light` дає світлу тему, усе інше темну).
- **Перемикач:** switch (`role="switch"`, `aria-checked`) з видимим підписом «Dark theme», `aria-label="Dark theme"` і повзунком з іконкою ☀/☾, який зсувається і змінює колір.
- **Розміщення:** у рядку заголовка, праворуч від «Pokémon catalog». Його видно і під час завантаження, і при помилці.

##### Контраст «Daylight» (WCAG, пораховано)
| пара | на bg `#FFFFFF` | на surface `#F6F8FA` |
|---|---|---|
| text `#1F2328` | 15.80 | 14.84 |
| textMuted `#59636E` | 6.11 | 5.74 |
| accent `#0969DA` | 5.19 | 4.88 |
| error `#D1242F` | 5.24 | 4.93 |
| onAccent `#FFFFFF` / accent | 5.19 | — |

Бейджі типів мають власні пари `bg`/`text` (мінімум 5.58), тому однакові в обох темах. Виняток: бейдж `unknown` у світлій темі `#D1D9E0` / `#1F2328` (11.07).

##### Кроки

###### 1. Тема: `src/styles/theme.js` (єдине місце для кольорів)
- Спільні значення без кольорів фону (`radius`, `statMax`, `typeColors` без `unknown`) виношу в об'єкт `base`.
- `darkTheme` = `base` + наявні кольори «Midnight Blue» без змін + `mode: 'dark'` (для `color-scheme`) + `typeColors.unknown` + `stats` + `shadow`.
- `lightTheme` = `base` + палітра «Daylight» + `mode: 'light'`, `shadow: '0 1px 3px rgba(31, 35, 40, 0.12)'`, `stats`: hp `#1A7F37`, attack `#CF222E`, defense `#0969DA`, track `#D1D9E0`.
- Додаю `export const themes = { dark: darkTheme, light: lightTheme }`. Експорт `theme` прибираю, бо він використовується лише в `main.jsx`.
- Коментар з таблицею контрасту доповнюю значеннями світлої теми.
- Перемикач використовує наявні ключі: доріжка «вимк.» `textMuted`, «увімк.» `accent`, повзунок `bg`, текст `text`. Нових кольорів поза темою немає.

###### 2. Збереження: `src/styles/themeStorage.js` (новий)
- `THEME_STORAGE_KEY = 'theme'`, допустимі значення `'light'` / `'dark'`.
- `readStoredTheme()`: `try { localStorage.getItem }`, повертає значення лише якщо воно допустиме, інакше `null`; `catch` теж повертає `null`.
- `getSystemTheme()`: `window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'`.
- `getInitialTheme()` = `readStoredTheme() ?? getSystemTheme()`.
- `saveTheme(mode)`: `try { localStorage.setItem }`, `catch` ігнорує помилку, тема лише не збережеться.
- Тему зберігаю лише після явного кліку на перемикач, а не на mount. Тоді після очищення `localStorage` знову спрацьовує системна тема, і значення за замовчуванням не записується.

###### 3. Без мигання: `index.html` + `src/main.jsx`
- **`src/main.jsx`:** компонент `Root` з `useState(getInitialTheme)`. Тема читається синхронно до першого рендеру, тож перший рендер React уже має правильну тему і після mount не змінюється. `ThemeProvider theme={themes[mode]}`, `toggleTheme` змінює стан і викликає `saveTheme`. `mode` і `onToggleTheme` передаю в `App`.
- **`index.html`:** маленький inline-скрипт у `<head>` (до завантаження JS-бандла) з тією ж логікою в `try/catch`: ставить `document.documentElement.style.colorScheme = 'light' | 'dark'`. Він не містить кольорів, лише ключове слово, тому браузер одразу малює полотно потрібної світлоти і не показує білий екран перед темною темою. Справжні кольори все одно задає тільки `theme.js`. Ключ `'theme'` у скрипті дублюється, тому біля нього і в `themeStorage.js` пишу коментар-посилання.
- **`src/styles/GlobalStyle.js`:** `color-scheme: ${theme.mode}` замість жорсткого `dark`.

###### 4. Перемикач: `src/components/ThemeToggle.jsx` (новий)
- `<button type="button" role="switch" aria-checked={mode === 'dark'} aria-label="Dark theme" onClick={onToggle}>`.
- Усередині: видимий підпис «Dark theme» і доріжка з повзунком. У темній темі доріжка має колір `accent`, повзунок праворуч з ☾. У світлій доріжка `textMuted`, повзунок ліворуч з ☀. Іконки `aria-hidden`.
- `:focus-visible` з outline `accent`, `transition` на зсув повзунка з вимкненням через `prefers-reduced-motion`.

###### 5. `src/App.jsx`
- Приймає `mode`, `onToggleTheme`.
- `Title` загортаю в `Header` (flex, `justify-content: space-between`, `flex-wrap: wrap`, `margin-bottom: 24px`), праворуч `ThemeToggle`.
- Гілки `loading` / `error` / `success`, пошук і картки не змінюю.

###### 6. `NOTES.md`
Перед написанням коду додаю в кінець розділ `## Feature 3` з підрозділами `### Prompt` (запит дослівно), `### Plan changes` (`None`, якщо план не змінювали) і `### Plan` (цей план, заголовки на три рівні нижче, глибші за `######` жирним). Нічого не видаляю, розділи «Feature 1» і «Feature 2» лишаються.

###### 7. Коміт не роблю.

##### Перевірка
1. `npm run lint` і `npm run build` без помилок.
2. Node-скрипт у scratchpad імпортує `themeStorage.js` без `window` / `localStorage`, а потім з `localStorage`, що кидає помилку, і зі значенням `'garbage'`. Очікую фолбек, а не виняток. Окремо порахую контраст усіх пар обох тем зі `theme.js`.
3. `npm run dev`, http://localhost:5173/claudeCode-hw-01/ у Claude in Chrome:
   - **Темна:** скриншот, темний фон і світлий текст; через JS перевіряю `getComputedStyle` у `body`, картки, поля пошуку і перемикача (`aria-checked="true"`).
   - **Світла:** клік по перемикачу, скриншот, ті самі computed-кольори змінилися, `aria-checked="false"`, `localStorage.theme === 'light'`.
   - **F5:** після перезавантаження тема лишається світлою. Мигання перевіряю так: значення `documentElement.style.colorScheme` встановлено inline-скриптом, і перший рендер іде з правильною темою (у `Root` немає ефекту, що змінює тему). Те саме для темної.
   - **Очищення:** `localStorage.clear()` + F5, тема відповідає `matchMedia('(prefers-color-scheme: light)').matches`. Записую, яка системна тема в цьому браузері. Протилежну системну тему, мабуть, не зможу емулювати й так і скажу.
   - **Некоректне значення:** `localStorage.theme = 'garbage'` + F5, маю отримати системну тему без помилок.
   - **Пошук і стани:** «char» у світлій темі дає 3 картки. Loader і ErrorMessage перевіряю через тимчасову затримку та неправильний `BASE_URL` в обох темах, потім усе повертаю і перевіряю `git diff`.
   - **Консоль:** `read_console_messages` з `onlyErrors`. Помилки наводжу дослівно, навмисно спричинені позначаю окремо.
4. У звіті окремо: що перевірив, що побачив і чого не перевірив (наприклад, візуальне мигання на рівні кадрів, протилежна системна тема).

## Feature 4

### Prompt

Працюй у режимі планування. Файли не змінюй до затвердження плану. План складай українською.

Завдання: створи модальне вікно. Клік по картці покемона відкриває модальне вікно з докладнішими даними про цього покемона.
Вікно закривається кнопкою, клавішею Esc і кліком поза вікном. Клік усередині вікна його не закриває.
Якщо в проєкті вже є компонент модального вікна, використай і розшир його, а не створюй другий.

Дані, які має показувати вікно:
- велике зображення з API (офіційне зображення sprites.other['official-artwork'].front_default; якщо його немає, запропонуй запасний варіант і спитай мене);
- назва покемона;
- типи цього покемона (наприклад, grass і poison у Bulbasaur, лише fire у Charmander): показуй ті, що є в даних, скільки б їх не було;
- зріст (Height) і вага (Weight): API віддає їх у дециметрах і гектограмах, переведи в метри і кілограми і вкажи одиниці;
- характеристики HP, Attack, Defense.
У вікні не має бути undefined, null, NaN і порожніх полів.

Деталі покемона запитуй за url зі списку (поле results). Використай наявну функцію запиту з файлу pokeApi (знайди його в проєкті), не дублюй код.
Поки дані завантажуються, у вікні видно індикатор завантаження. Якщо запит не вдався, видно повідомлення про помилку і кнопку закрити.

Також:
- вікно має бути доступним: роль dialog, aria-modal, підпис для кнопки закриття, фокус на вікні після відкриття і повернення фокусу на картку після закриття; під час відкритого вікна сторінка під ним не прокручується;
- вікно має виглядати добре в обох темах (світлій і темній) з Feature 3 і мати достатній контраст (WCAG AA);
- збережи наявні картки, пошук, перемикач теми, індикатор завантаження і повідомлення про помилку.

Готово, коли:
- клік по картці відкриває вікно з усіма полями, заповненими для цього покемона (перевір щонайменше трьох різних, зокрема з одним типом);
- вікно закривається кнопкою, Esc і кліком поза ним, а клік усередині не закриває;
- під час завантаження видно індикатор, а при помилці запиту видно повідомлення (перевір, тимчасово зламавши адресу API, потім поверни правильну);
- у вікні немає undefined, null, NaN і порожніх полів;
- у консолі браузера немає помилок.

Перевірка: запусти dev-сервер (npm run dev) і перевір усі пункти в браузері (через Claude in Chrome або інший доступний інструмент). Покажи, що саме перевірив, що побачив і чого не перевірив. Якщо браузера немає, прямо скажи про це, не вигадуй результат. Якщо в консолі є помилки, наведи їх дослівно.

Перед планом задай мені всі питання, що залишилися незрозумілими (не більше 5 за раз).

Після затвердження плану, перед написанням коду, додай у кінець NOTES.md (нічого не видаляючи, зокрема розділи «Feature 1», «Feature 2» і «Feature 3») розділ «## Feature 4» з підрозділами «### Prompt», «### Plan changes» і «### Plan»:
- Prompt: повний текст цього запиту дослівно.
- Plan changes: українською перелічи, що я просив змінити в плані, або напиши None.
- Plan: затверджений план без змін, лише заголовки зроби на три рівні нижчими (максимум до рівня ######; заголовки глибші за шостий рівень зроби жирним текстом).

Потім виконай план. Коміт не роби.

### Plan changes

None

### Plan

#### Feature 4: модальне вікно з деталями покемона

##### Context
Каталог (`src/App.jsx`) показує 20 карток (`src/components/PokemonCard.jsx`), є пошук, перемикач теми (Feature 3), `Loader` і `ErrorMessage`. Компонента модального вікна в проєкті немає (у `src/` немає ні `modal`, ні `dialog`), тож створюю один новий, загальний. Клік по картці має відкривати вікно з докладнішими даними: велике офіційне зображення, назва, номер, типи, зріст (м), вага (кг), HP / Attack / Defense. Дані вікно запитує за `url` зі списку (`results`) через наявну `fetchPokemonDetails` (`src/api/pokeApi.js`). Вікно має бути доступним, однаково добре виглядати в обох темах і мати контраст не нижче WCAG AA.

Відповіді на уточнювальні питання:
- **Запасне зображення:** ланцюжок `sprites.other['official-artwork'].front_default` → `sprites.other.home.front_default` → `sprites.front_default` (збільшений, `image-rendering: pixelated`) → плейсхолдер «No image available» (без порожнього `<img>`).
- **Реалізація:** нативний `<dialog>` + `showModal()`, без нових залежностей.
- **Картки з помилкою** (`PokemonCardError`) теж відкривають вікно: воно робить новий запит за `url`, а якщо той не вдасться, показує помилку.
- **Додаткове поле:** номер `#001`. Мова UI англійська.

##### Кроки

###### 1. API: `src/api/pokeApi.js`
- `fetchPokemonList`, `fetchPokemonDetails`, `toPokemonCard` не змінюю (крім того, що їх перевикористовую).
- Додаю `pickArtwork(sprites)`: повертає `{ src, pixelated }` за ланцюжком вище або `null`. Використовує `?.`, тож відсутні `other` / `home` не ламають код.
- Додаю `toPokemonDetails(data)` = `{ ...toPokemonCard(data), artwork: pickArtwork(data.sprites) }`. Нового коду запиту немає.

###### 2. Список з url: `src/hooks/usePokemonCatalog.js`
- Кожен елемент `items` отримує ще `url` з `list[i]` (`{ name, url, status, ... }`). Більше нічого не змінюю.

###### 3. Хук деталей: `src/hooks/usePokemonDetails.js` (новий)
- `usePokemonDetails(url)` → `{ status: 'idle' | 'loading' | 'error' | 'success', error, data }`.
- `useEffect` з `AbortController`: `fetchPokemonDetails(url, { signal })` → `toPokemonDetails`. `AbortError` ігнорується, інші помилки йдуть у `console.error` і стан `error` (так само, як у `usePokemonCatalog`). Скидання стану при зміні `url`; `url === null` дає `idle`.

###### 4. Загальний компонент `src/components/Modal.jsx` (новий)
- Пропси: `open`, `onClose`, `labelledBy`, `children`.
- `<dialog ref role="dialog" aria-modal="true" aria-labelledby={labelledBy} tabIndex={-1}>`.
- При `open`: запам'ятовую `document.activeElement` (картку-кнопку), викликаю `showModal()`, ставлю фокус на сам `<dialog>`, блокую прокрутку (`document.documentElement.style.overflow = 'hidden'`, попереднє значення відновлюю). При закритті / розмонтуванні: `close()`, відновлюю прокрутку і повертаю фокус на збережений елемент (`focus()`, якщо він ще в DOM).
- **Esc:** обробник `cancel` → `preventDefault()` + `onClose()` (стан керує React, а не браузер).
- **Клік поза вікном:** `<dialog>` без власного padding, увесь вміст лежить у внутрішньому `Panel`. Клік закриває вікно лише тоді, коли і `pointerdown`, і `click` мали `target === dialog` (тобто backdrop). Так клік усередині та виділення тексту з перетягуванням назовні не закривають вікно.
- **Кнопка закриття** у правому верхньому куті: `<button type="button" aria-label="Close dialog">×</button>`, `:focus-visible` з outline `accent`.
- Стилі: `surface` / `text` / `border` / `radius` / `shadow` з теми, `::backdrop` з новим кольором теми `colors.backdrop`, `max-height: calc(100vh - 32px)`, `overflow: auto`, ширина `min(480px, 100vw - 32px)`; анімація появи вимикається через `prefers-reduced-motion`.

###### 5. Вміст вікна: `src/components/PokemonDetailsModal.jsx` (новий)
- Пропси: `pokemon` (`{ name, url } | null`), `onClose`. Використовує `Modal` і `usePokemonDetails(pokemon?.url)`.
- Заголовок `<h2 id=…>` (назва з великої літери) є завжди, навіть під час завантаження й помилки (з `name` зі списку), тож `aria-labelledby` ніколи не вказує на порожнечу.
- **loading:** наявний `Loader` з «Loading details…».
- **error:** наявний `ErrorMessage` («Could not load details» + текст помилки) і кнопка «Close» (крім ×).
- **success:**
  - зображення 240×240 з `alt` = назва (`pixelated`, якщо фолбек — спрайт), або плейсхолдер «No image available»;
  - номер `#001` і назва;
  - бейджі всіх типів з `theme.typeColors` (стільки, скільки в даних);
  - `<dl>`: Height `0.7 m`, Weight `6.9 kg` — через `formatMeasure(value, unit)`: `Number.isFinite` → `toLocaleString('en', { maximumFractionDigits: 1 })` + одиниця, інакше «Unknown»;
  - HP / Attack / Defense числом і смужкою (як на картці).
- Щоб не дублювати розмітку, бейдж типу і рядок характеристики виношу з `PokemonCard.jsx` в експортовані `TypeBadge` і `StatList` і перевикористовую в обох місцях (вигляд картки не змінюється).
- Захист від undefined/null/NaN: порожній масив типів → бейдж «Unknown»; статі вже мають фолбек `0` у `toPokemonCard`; назва з даних або зі списку.

###### 6. Клікабельні картки: `src/components/PokemonCard.jsx`
- Картка отримує проп `onOpen`. Назва в `<h2>` стає `<button type="button" aria-haspopup="dialog">` з `::after { inset: 0 }` поверх усієї `Card` (`position: relative`), тож клік будь-де по картці відкриває вікно, а в DOM немає блокових елементів усередині кнопки. Фокус: `:focus-visible` дає outline `accent` на всій картці (`:has(:focus-visible)`), курсор `pointer`, легкий hover-ефект рамки `accent`.
- `PokemonCardError` теж отримує `onOpen` і ту саму кнопку на назві.

###### 7. `src/App.jsx`
- Стан `const [selected, setSelected] = useState(null)` (`{ name, url }`).
- Картки викликають `onOpen={() => setSelected({ name: item.name, url: item.url })}`.
- Під сіткою `<PokemonDetailsModal pokemon={selected} onClose={() => setSelected(null)} />`.
- Гілки `loading` / `error` / `success`, пошук, перемикач теми не змінюю.

###### 8. Тема: `src/styles/theme.js`
- Додаю `colors.backdrop`: темна `rgba(1, 4, 9, 0.8)`, світла `rgba(31, 35, 40, 0.5)`. Текст у вікні лежить на `surface`, тому використовую вже перевірені пари (text/surface 14.64 і 14.84, textMuted/surface 5.62 і 5.74, error/surface 6.86 і 4.93, бейджі ≥ 5.58). Рамку кнопки × і її фокус задаю `accent` (accent/surface 6.85 і 4.88, ≥ 3:1 для не-текстових елементів). Коментар з таблицею контрасту доповнюю.

###### 9. `NOTES.md`
Перед написанням коду додаю в кінець розділ `## Feature 4` з підрозділами `### Prompt` (запит дослівно), `### Plan changes` (`None`, якщо план не змінювали) і `### Plan` (цей план, заголовки на три рівні нижче, глибші за `######` жирним). Нічого не видаляю, розділи «Feature 1», «Feature 2», «Feature 3» лишаються.

###### 10. Коміт не роблю.

##### Перевірка
1. `npm run lint` і `npm run build` без помилок.
2. `npm run dev`, http://localhost:5173/claudeCode-hw-01/ у Claude in Chrome:
   - **Три покемони:** bulbasaur (grass + poison), charmander (лише fire), squirtle (лише water). Для кожного: клік по картці, скриншот, через JS читаю `dialog.innerText` і перевіряю назву, номер, типи, `… m`, `… kg`, HP/Attack/Defense, що `img.naturalWidth > 0` і `src` містить `official-artwork`, і що в тексті немає `undefined`, `null`, `NaN` і порожніх `dd` / бейджів.
   - **Доступність:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby` вказує на заголовок, `aria-label` у кнопки закриття; `document.activeElement === dialog` після відкриття; після закриття `activeElement` — кнопка тієї самої картки; поки вікно відкрите, `documentElement.style.overflow === 'hidden'` і `scrollY` не змінюється після прокручування.
   - **Закриття:** кнопкою ×, клавішею Esc, кліком по backdrop (координати поза панеллю); клік по зображенню / тексту всередині вікно не закриває.
   - **Теми:** скриншоти відкритого вікна у світлій і темній темах; computed-кольори панелі й тексту відповідають темі.
   - **Завантаження:** тимчасово додаю затримку 3 с у `usePokemonDetails`, перевіряю «Loading details…» у вікні, потім прибираю.
   - **Помилка:** тимчасово ламаю адресу в `usePokemonDetails` (наприклад, `url.replace('/pokemon/', '/pokemon-wrong/')`), перевіряю «Could not load details» і кнопку «Close», що вона закриває вікно. Повертаю правильну адресу, перевіряю, що вікно знову працює, і через `git diff` переконуюся, що тимчасових змін не лишилося.
   - **Регресія:** пошук «char» дає 3 картки й клік по них працює; перемикач теми працює; початковий Loader/ErrorMessage каталогу не чіпаю (перевіряю лише, що код цих гілок не змінився).
   - **Консоль:** `read_console_messages` з `onlyErrors`. Помилки наводжу дослівно, навмисно спричинені позначаю окремо.
3. У звіті окремо: що перевірив, що побачив і чого не перевірив (наприклад, роботу зі скрінрідером, фолбек зображення, якщо серед перших 20 немає покемона без official-artwork — тоді перевірю `pickArtwork` Node-скриптом у scratchpad на штучних даних).
