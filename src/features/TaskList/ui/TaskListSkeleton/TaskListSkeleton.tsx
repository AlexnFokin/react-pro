import { Skeleton } from "shared/ui";
import styles from "./TaskListSkeleton.module.scss";

export interface TaskListSkeletonProps {
    rows?: number;
}

export const TaskListSkeleton = ({ rows = 5 }: TaskListSkeletonProps) => (
    <div className={styles.wrapper}>
        {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className={styles.row}>
                <Skeleton width={40} height={16} />
                <Skeleton height={16} />
                <Skeleton width={90} height={24} />
                <Skeleton width={80} height={32} />
            </div>
        ))}
    </div>
);
