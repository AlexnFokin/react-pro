# LESSON-6 — Защищённые маршруты: авторизация, ProtectedRoute, Outlet

**Ветка:** `lesson-6`

## Запуск

```bash
npm ci
npm run dev
npm run build
npm run lint
```

## Чек-лист

### Основная часть (9 баллов)

**1. Компонент ProtectedRoute и useAuth (3 балла)**

☑ Проверка доступа идёт через `AuthContext` (`useContext`), а не напрямую через `localStorage` — 1 балл

☑ При отсутствии авторизации выполнен редирект на `/login` через `<Navigate replace />` — 1 балл

☑ Вложенные маршруты отображаются через `<Outlet />`; поведение корректно при обновлении страницы (токен читается из `localStorage` при монтировании провайдера) — 1 балл

**2. Страница LoginPage (3 балла)**

☑ Логин работает и сохраняет токен: `POST /auth/login`, токен кладётся в `localStorage` — 1 балл

☑ Контекст авторизации обновляется корректно (`setToken` → `isAuth` становится `true`) — 1 балл

☑ После успешного входа происходит редирект на `/profile` (`navigate("/profile", { replace: true })`) — 1 балл

**3. Защищённая страница ProfilePage (3 балла)**

☑ Проверка авторизации работает: страница обёрнута в `ProtectedRoute`, без токена недоступна — 1 балл

☑ Информация загружается с сервера: `GET /users/me` с `Authorization: <accessToken>`, отображаются имя и email — 1 балл

☑ Поведение корректно после F5: токен есть в `localStorage`, профиль восстанавливается повторным запросом — 1 балл

### Бонус (3 балла)

**4. PublicPage + автоматический выход (3 балла)**

☑ Кнопка «Выйти» работает и очищает контекст: токен удаляется из `localStorage`, `token`/`user` обнуляются — 1 балл

☑ Происходит редирект на `/login`: после `logout` маршрут `/profile` перестает быть авторизованным, пользователь оказывается на `/login` — 1 балл

☑ После выхода доступ к `/profile` невозможен: следующий рендер `ProtectedRoute` даёт `<Navigate to="/login" replace />` — 1 балл

## Реализация

**Структура (адаптация ТЗ под FSD):**

```
src/
├── app/
│   ├── App.tsx            — BrowserRouter + StoreProvider + AppRouter
│   └── AppRouter.tsx      — <Routes>, <AuthProvider>, навигация
├── features/authRouting/
│   ├── AuthContext.tsx    — AuthContext + AuthProvider (login/register/logout/fetchProfile)
│   ├── useAuth.ts         — хук доступа к контексту
│   ├── ProtectedRoute.tsx — <Outlet /> | <Navigate to="/login" replace />
│   ├── LoginPage.tsx      — форма входа (email + password)
│   ├── RegisterPage.tsx   — форма регистрации (открытый маршрут /register)
│   ├── AuthRouting.module.scss
│   └── index.ts           — barrel
└── pages/auth/ui/
    ├── ProfilePage.tsx    — имя/email из GET /users/me + кнопка «Выйти»
    └── PublicPage.tsx     — открытый маршрут /public
```

Страницы вынесены в `pages/auth` (pages → features разрешено границами FSD), а маршрутизация собрана в `app/AppRouter.tsx` (app → всё разрешено). Все семь файлов из ТЗ присутствуют; `AppRouter` отвечает за композицию `<Routes>`.

**AuthContext:** токен инициализируется лениво из `localStorage` (`useState(() => localStorage.getItem(...))`) — именно это обеспечивает работу после F5. `login` вызывает `POST /auth/login`, `register` — `POST /auth/register` (при `409` показывает «Пользователь уже зарегистрирован»); оба сохраняют `accessToken` и обновляют состояние; `logout` чистит `localStorage` и обнуляет `token`/`user`; `fetchProfile` делает `GET /users/me` с токеном. Контекст отдаётся через `useMemo`, действия обёрнуты в `useCallback`.

**useAuth:** тонкая обёртка над `useContext(AuthContext)` с проверкой «вне провайдера» — единственная точка чтения авторизации для компонентов.

**ProtectedRoute:** читает `isAuth` из контекста; авторизован → `<Outlet />` (вложенные маршруты), нет → `<Navigate to="/login" replace />`. Проверка только через контекст, без обращений к `localStorage` в компоненте.

**LoginPage:** controlled-форма на `shared/ui` (`Form`, `Field`, `Input`, `Button`), асинхронная отправка, состояние ошибки (`role="alert"` через `Field`), после успеха — `navigate("/profile", { replace: true })`. Если пользователь уже авторизован (`isAuth`), форма не рендерится — вместо неё ссылка «Вы уже вошли. Перейти в профиль».

**ProfilePage:** при монтировании без `user` вызывает `fetchProfile()` (показывает `Skeleton`), отображает имя и email, кнопка «Выйти» вызывает `logout` — контекст очищается, `ProtectedRoute` редиректит на `/login`.

**AppRouter:** `<AuthProvider>` оборачивает навигацию и `<Routes>`; маршруты: `/login`, `/register`, `/public`, `/registration`, `/subscribe`, `/ref-examples` — открытые, `/profile` и `/tasks` — внутри `<Route element={<ProtectedRoute />}>` (доступ только залогиненным), `*` → `<Navigate to="/login" replace />`. Навигация (`widgets/AppNav`) управляется через `useLocation`/`useNavigate`; пункты меню фильтруются по `isAuth`: гость видит «Вход», «Регистрация» + открытые страницы; залогиненный — открытые страницы + «Профиль», «Задачи» (кнопки «Вход»/«Регистрация» скрыты). Когда пользователь залогинен, справа в навигации показывается кнопка «Выйти» (`shared/ui/Button`, variant secondary): вызывает `logout()` и редиректит на `/public` (`navigate("/public", { replace: true })`). Все страницы lessons 1–5 доступны через маршруты, не удаляя старый state-based код.

**App.tsx:** заменён state-based переключатель страниц на `<BrowserRouter>` + `<AppRouter />` (Redux-провайдер сохранён для совместимости с Lesson-3).

**API:** базовый URL задаётся в `.env` (`VITE_AUTH_API_URL='https://api.v2.react-learning.ru'`, проверено по Swagger и живыми запросами), читается через `import.meta.env.VITE_AUTH_API_URL` с проверкой на `undefined`.

- `POST /auth/register` — тело `{ email, password, name }` (опц. `avatarPath`, `about`, `phone`, `roles`), ответ `201` → `{ user: { id, email }, accessToken: "Bearer <JWT>" }`, `409` → «Пользователь уже зарегистрирован». Используется на открытом маршруте `/register`.
- `POST /auth/login` — тело `{ email, password }`, ответ `201` → `{ user: { id, email }, accessToken: "Bearer <JWT>" }`.
- `GET /users/me` — заголовок `Authorization: <accessToken>` (значение `accessToken` уже содержит префикс `Bearer `; дублировать префикс нельзя — будет `401`), ответ содержит `name`, `email`, `about`, `phone` и др.

**Проверка:** `npm run build` (tsc + vite) и `npm run lint` проходят без ошибок в `src/`.