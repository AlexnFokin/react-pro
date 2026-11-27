import type { Task } from "../types/task";

export const mockTasks: Task[] = [
  { id: "1", title: "Создать проект по FSD", completed: true },
  { id: "2", title: "Настроить ESLint и Prettier", completed: true },
  { id: "3", title: "Реализовать сущность Task", completed: true },
  { id: "4", title: "Создать компонент TaskCard", completed: true },
  { id: "5", title: "Создать компонент «Список задач»", completed: true },
  { id: "6", title: "Реализовать хук useTasks", completed: true },
  { id: "7", title: "Вывести задачи на странице", completed: true },
  { id: "8", title: "Создать виджет TaskWidget", completed: true },
  { id: "9", title: "Вынести FilterButton в shared/ui", completed: true },
  { id: "10", title: "Настроить абсолютные импорты", completed: true },
  { id: "11", title: "Добавить фильтрацию по статусу", completed: true },
  { id: "12", title: "Реализовать удаление задачи", completed: true },
  { id: "13", title: "Написать тесты для useTasks", completed: false },
  { id: "14", title: "Добавить анимации при удалении", completed: false },
  { id: "15", title: "Сделать адаптивную вёрстку", completed: false },
];
