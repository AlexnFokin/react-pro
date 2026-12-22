# LESSON-4 — Формы: React Hook Form + Zod

**Ветка:** `lesson-4`

## Запуск

```bash
npm ci
npm run dev
npm run build
npm run lint
```

## Чек-лист

### Основная часть (10 баллов)

**1. Форма регистрации пользователя (4 балла)**

☑ Форма реализована на React Hook Form (`useForm` + `zodResolver`) — 1 балл

☑ Все поля обязательны: username, email, password, confirmPassword — 1 балл

☑ Корректная валидация: email содержит `@`, пароль ≥ 6 символов, подтверждение совпадает с паролем — 1 балл

☑ Ошибки отображаются рядом с соответствующими полями (под инпутом, через `Field`) — 1 балл

**2. Подключение zod (2 балла)**

☑ Валидация вынесена в схему `zod` (`registerSchema`), ручной логики нет — 1 балл

☑ Сообщения об ошибках из схемы корректно показываются у полей — 1 балл

**3. Динамическое поле: социальные ссылки (4 балла)**

☑ Использован `useFieldArray` для списка ссылок — 1 балл

☑ Форма корректно обрабатывает массив ссылок — 1 балл

☑ Добавление (`append`) и удаление (`remove`) работают без ошибок — 1 балл

☑ Каждая ссылка валидируется как URL (`z.url()` → «Некорректный URL») — 1 балл

### Бонус (2 балла)

**4. Мини-wizard на `useActionState` (React 19)**

☑ Реализована форма из 2 шагов (email → подтверждение) через `useActionState` — 1 балл

☑ Отображаются UI-состояния: `pending` («Отправка...»), `error` (пустой/невалидный email), `success` (сообщение об успехе) — 1 балл

## Реализация

**Схема валидации:** `features/RegistrationForm/model/schema.ts` — `registerSchema` (zod): обязательность полей, `z.email`, minLength пароля, совпадение паролей и URL соцссылок через `superRefine`.

**Форма регистрации:** `features/RegistrationForm/ui/RegisterForm.tsx` — `useForm` + `zodResolver`, `useFieldArray` для динамических ссылок.

**Форма входа:** `features/LoginForm/` — упрощённый вариант (email + пароль) на том же стеке.

**Wizard подписки:** `features/SubscribeWizard/ui/SubscribeWizard.tsx` — встроенный API React 19 `useActionState`, два шага с состояниями pending/error/success.

**Общие примитивы (shared/ui):** `Form`, `Field` (label + error; связывает label и контрол через `useId` + `cloneElement`, сам ничего не знает про конкретный инпут), `Input` (чистый примитив без знания о `Field` — принимает `invalid` и любые props инпута), `Button` (варианты `primary` / `secondary` / `danger` / `icon`).

**Страницы:** `pages/registration`, `pages/login`, `pages/subscribe` — карточка + заголовок (`pages/Page.module.scss`).

**Навигация:** `widgets/AppNav` — generic-виджет (`NavItem<T>`, `active`, `onSelect`); в `app/App.tsx` остаётся только провайдер, состояние текущей страницы и конфиг пунктов.

**Доступность:** ошибки полей с `role="alert"`, связка label↔input через `useId`/`cloneElement` в `Field`, `aria-invalid`/`aria-describedby` на инпутах, `aria-current="page"` у активной вкладки, `focus-visible`-обводка у кнопок.

## Не сделано / вопросы

- **`useFieldArray` и массивы примитивов.** Поле типа `string[]` не типизируется: `FieldArrayPath<T>` в позиции ограничения дженерика сворачивается в `never` (`append("")` → TS2322 «string not assignable to never»). Поэтому соцссылки хранятся как массив объектов `{ url: string }[]` — это типизируется корректно и является каноничным паттерном RHF.
- **Кнопка удаления ссылки.** Текстовая кнопка «Удалить» перекрывала инпут из-за отсутствия `min-width: 0` у флекс-элемента (инпут с `width: 100%` не сжимался). Исправлено: добавлен `min-width: 0`, а кнопка заменена на компактный крестик (`Button variant="icon"`).