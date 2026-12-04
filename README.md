# ЗВИЧАЇКА

Багатосторінковий сайт консультацій з управління знаннями для бізнесу. Зібраний на React, TypeScript і Vite.

## Сторінки

- `index.html` — головна сторінка: `src/App.tsx` збирає секції з `src/components/sections/`.
- `consultation.html` — форма консультації: `src/consultation-main.tsx`.
- `survey.html` — діагностика компанії: `src/survey-main.tsx`, форма в `src/components/MultiStepFormModal.tsx`, поля восьми кроків у `src/components/survey/`.
- `faq.html` — часті питання: `src/faq-main.tsx`.
- `privacy.html` — політика конфіденційності: `src/privacy-main.tsx`.

## Структура коду

- `src/components/HeroSection.tsx` — головний екран і його canvas-анімація.
- `src/components/sections/` — секції головної сторінки.
- `src/components/footer/` — підвал, FAQ і політика конфіденційності.
- `src/components/survey/` — поля кожного кроку діагностичної форми.
- `src/data/` — тексти сторінки, пакети послуг та початкові дані форми.
- `src/utils/` — спільні функції для форм, анімації та малювання.
- `public/` — статичні файли, індексація та вебманіфест.

## Команди

- `npm run dev` — локальний сервер розробки.
- `npm run build` — production-збірка всіх HTML-сторінок у `dist/`.
- `npm run preview` — перегляд зібраного сайту.
- `npm run lint` — перевірка ESLint.
- `npm run deploy` — публікація `dist/` через GitHub Pages.
