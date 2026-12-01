import { TaskList, useTasks } from "features/TaskList";
import { mockTasks } from "entities/task";

export function TaskWidget() {
  const { tasks, filter, setFilter, removeTask } = useTasks(mockTasks);
  return (
    <section>
      <h2>Список задач</h2>
      <TaskList
        tasks={tasks}
        activeFilter={filter}
        onFilterChange={setFilter}
        onRemove={removeTask}
      />
    </section>
  );
}
