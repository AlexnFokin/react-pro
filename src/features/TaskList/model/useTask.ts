import type { Task } from "entities/task";

export type Filter = 'all' | 'completed' | 'incomplete';

function useTasks(initial: Task[]): {
    task: Task[];
    filter: Filter;
    setFilter: (f: Filter) => void;
    removeTask: (id: string) => void
}