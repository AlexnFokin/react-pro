import type { Task } from "entities/task";
import type { Filter } from "..";
import { TaskCard } from "entities/task";
import { classNames } from "shared/lib/classNames";
import { FilterButton } from "shared/ui";
import styles from "./TaskList.module.scss";

export interface TaskListProps {
    tasks: Task[];
    activeFilter: Filter;
    onFilterChange: React.Dispatch<React.SetStateAction<Filter>>;
    onRemove: (_id: number) => void;
    isReady?: boolean;
    isError?: boolean;
}

const filters: { value: Filter; label: string }[] = [
    { value: "all", label: "Все" },
    { value: "completed", label: "Выполненные" },
    { value: "incomplete", label: "В работе" },
];

export const TaskList = ({
    tasks,
    activeFilter,
    onFilterChange,
    onRemove,
    isReady,
    isError,
}: TaskListProps) => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.filters}>
                {filters.map((f) => (
                    <FilterButton
                        key={f.value}
                        active={activeFilter === f.value}
                        onClick={() => onFilterChange(f.value)}
                        type="button"
                    >
                        {f.label}
                    </FilterButton>
                ))}
            </div>

            {!isReady && !isError ? (
                <div className={styles.listWrapper}>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className={styles.skeletonRow}>
                            <div className={classNames(styles.skeletonCell, styles.skeletonCellShort, [])} />
                            <div className={styles.skeletonCell} />
                            <div className={classNames(styles.skeletonCell, styles.skeletonCellBadge, [])} />
                            <div className={classNames(styles.skeletonCell, styles.skeletonCellButton, [])} />
                        </div>
                    ))}
                </div>
            ) : isError ? (
                <p className={styles.empty}>Не удалось загрузить задачи</p>
            ) : tasks.length === 0 ? (
                <p className={styles.empty}>Задач нет</p>
            ) : (
                <div className={styles.listWrapper}>
                    <table className={styles.table}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader}>ID</th>
                                <th className={styles.tableHeader}>Задача</th>
                                <th className={styles.tableHeader}>Статус</th>
                                <th className={styles.tableHeader}>Действия</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.map((task) => (
                                <tr key={task.id} className={styles.tableRow}>
                                    <td className={styles.tableCell}>{task.id}</td>
                                    <td className={styles.tableCell}>
                                        <TaskCard {...task} />
                                    </td>
                                    <td className={styles.tableCell}>
                                        <span
                                            className={classNames(
                                                styles.badge,
                                                {
                                                    [styles.completed]: task.completed,
                                                    [styles.pending]: !task.completed,
                                                },
                                                [],
                                            )}
                                        >
                                            {task.completed ? "Выполнено" : "В работе"}
                                        </span>
                                    </td>
                                    <td className={styles.tableCell}>
                                        <button
                                            type="button"
                                            onClick={() => onRemove(task.id)}
                                            className={styles.remove}
                                        >
                                            Удалить
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};