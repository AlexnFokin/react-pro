import { useCallback, useMemo, useState } from "react";
import type { Task } from "entities/task";

export type Filter = "all" | "completed" | "incomplete";

export function useTasks(initial: Task[]) {
    const [tasks, setTasks] = useState<Task[]>(initial);
    const [filter, setFilter] = useState<Filter>("all");

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            if (filter === "completed") return task.completed;
            if (filter === "incomplete") return !task.completed;
            return true;
        });
    }, [tasks, filter]);

    const removeTask = useCallback((id: string) => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    }, []);

    return {
        tasks: filteredTasks,
        filter,
        setFilter,
        removeTask,
    };
}
