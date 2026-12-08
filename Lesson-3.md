# LESSON-3 — RTK Query и управление задачами

**Ветка:** `lesson-3`

## Запуск

```bash
npm ci
npm run dev
npm run build
npm run lint
```

Чек-лист
Основная часть (9 баллов)

1. Создание API-модуля через RTK Query (3 балла)

☑ tasksApi создан через createApi и fetchBaseQuery в entities/task/api/tasksApi.ts — 1 балл

☑ Настроены reducerPath, baseQuery, tagTypes — 1 балл

☑ Endpoint getTasks использует transformResponse: (response) => response и возвращает Task[] — 1 балл

☑ Экспортируется хук useGetTasksQuery

2. Отображение задач в интерфейсе (3 балла)

☑ Хук useTasks загружает данные через useGetTasksQuery — 1 балл

☑ Загруженные данные копируются в локальное состояние (useState) через useEffect — 1 балл

☑ TaskList рендерит список из TaskCard — 1 балл

☑ Код структурирован по FSD (entities / features / widgets / pages / app / shared)

3. Локальное удаление задачи (3 балла)

☑ removeTask(id: number) удаляет задачу из useState — 1 балл

☑ Использован useEffect для однократного копирования данных в useState (без бесконечного цикла) — 1 балл

☑ После удаления задача исчезает из UI, запросы на сервер не отправляются — 1 балл

4. Дополнительная задача (3 бонусных балла)

☑ baseApi создан в shared/api/baseApi.ts, reducerPath: 'api', tagTypes включает Tasks — 1 балл

☑ tasksApi переписан на baseApi.injectEndpoints(...), getTasks возвращает Task[] — 1 балл

☑ В store подключены baseApi.reducer и baseApi.middleware один раз — 1 балл

☑ useGetTasksQuery работает без изменений в местах использования


### Реализация


API: entities/task/api/tasksApi.ts — RTK Query, getTasks.

Хук: features/TaskList/model/useTasks.ts — useGetTasksQuery + useState + useEffect, локальное removeTask.

UI: features/TaskList/ui/TaskList.tsx — таблица, фильтры, скелетон, TaskCard.

Скелетон: shared/ui/Skeleton (примитив) + features/TaskList/ui/TaskListSkeleton (составной).

Store: app/store/store.ts — baseApi.reducer + baseApi.middleware.

Провайдер: app/providers/StoreProvider.tsx — react-redux Provider.

### Не сделано / вопросы
В ТЗ для бонусной задачи указано transformResponse → response.todos, но jsonplaceholder.typicode.com/todos возвращает массив, а не объект { todos }. Реализовано transformResponse: (response: Task[]) => response — иначе таблица была бы пустой. 