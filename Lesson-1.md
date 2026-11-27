# LESSON-1 — Архитектура React-приложений. FSD

Ветка: lesson-1

## Запуск

```bash
npm ci
npm run dev
npm run build
npm run lint

Чек-лист
☑ Проект запускается без ошибок — 1 балл
☑ Структура соответствует FSD (app, entities, features, shared, pages, widgets) — 1 балл
☑ Настроены ESLint и Prettier с конфигурацией, отражающей принципы FSD — 1 балл
☑ Типизация и структура сущности Task — 1 балл
☑ Компонент TaskCard с правильной презентационной логикой — 1 балл
☑ Стили через .module.scss (CSS-модули) — 1 балл
☑ Хук useTasks корректно реализует фильтрацию и удаление — 1 балл
☑ Компонент TaskList правильно отображает отфильтрованные задачи — 1 балл
☑ Используется state-хук и проброс пропсов — 1 балл
☑ Страница TaskPage и виджет TaskWidget работают корректно — 1 балл
☑ Читаемый, чистый и модульный код — 1 балл
☑ Бонус: FilterButton вынесен в shared/ui — 1 балл
Что сделано
Инициализирован проект Vite + React + TypeScript.

Настроена структура FSD: app/, entities/, features/, shared/, pages/, widgets/.

Настроены ESLint (flat config) + Prettier + eslint-plugin-boundaries для проверки границ слоёв FSD.

Настроены абсолютные импорты через tsconfig.json (baseUrl: "src", paths).

Реализована сущность Task: тип, моковые данные, презентационный TaskCard на CSS-модулях.

Реализован хук useTasks с фильтрацией (all / completed / incomplete) и удалением.

Реализован TaskList в features/taskList с таблицей на Tailwind и фильтрами.

Реализован виджет TaskWidget и страница TaskPage.

Бонус: FilterButton вынесен в shared/ui.

