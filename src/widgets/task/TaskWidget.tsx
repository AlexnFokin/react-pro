import { TaskList, useTasks } from "features/TaskList";

export function TaskWidget() {
    const { tasks, filter, setFilter, removeTask, isReady, isError } = useTasks();

    return (
        <section>
            <h2>Список задач</h2>
            <TaskList
                tasks={tasks}
                activeFilter={filter}
                onFilterChange={setFilter}
                onRemove={removeTask}
                isReady={isReady}
                isError={isError}
            />
        </section>
    );
}
