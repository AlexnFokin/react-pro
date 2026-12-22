import { useCallback, useEffect, useMemo, useState } from "react";
import type { Task } from "entities/task";
import { useGetTasksQuery } from "entities/task";

export type Filter = "all" | "completed" | "incomplete";

export function useTasks() {
    const { data = [], isLoading, isError } = useGetTasksQuery();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<Filter>("all");

    // синк: один раз копируем данные из RTK Query в локальный useState
    useEffect(() => {
        if (data.length > 0 && tasks.length === 0) {
            // eslint-disable-next-line react-hooks/set-state-in-effect -- ТЗ требует копирование данных в useState через useEffect
            setTasks(data);
        }
    }, [data, tasks.length]);

    const filteredTasks = useMemo(() => {
        return tasks.filter((t) => {
            if (filter === "completed") return t.completed;
            if (filter === "incomplete") return !t.completed;
            return true;
        });
    }, [tasks, filter]);

    const removeTask = useCallback((id: number) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    }, []);

    // true, когда можно показывать таблицу или "Задач нет"
    const isReady = !isLoading && !isError && (tasks.length > 0 || data.length === 0);

    return {
        tasks: filteredTasks,
        filter,
        setFilter,
        removeTask,
        isReady,
        isError,
    };
}
