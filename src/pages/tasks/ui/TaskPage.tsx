import { TaskWidget } from "widgets/task/TaskWidget";
import styles from "./TaskPage.module.scss";

export function TaskPage() {
    return (
        <div className={styles.page}>
            <TaskWidget />
        </div>
    );
}
