import { memo } from "react";
import { classNames } from "shared/lib/classNames";
import type { Task } from "../../model/types/task";
import cls from "./TaskCard.module.scss";
import { log } from "shared/lib/logger";

export type TaskCardProps = Task;

export const TaskCard = memo(({ title, completed }: TaskCardProps) => {
    //
    log("TaskCard render:", title);
    return (
        <div className={classNames(cls.card, {}, [])}>
            <h2 className={classNames(cls.title, {}, [])}>{title}</h2>
            <span
                className={classNames(
                    cls.status,
                    { [cls.done]: completed, [cls.pending]: !completed },
                    [],
                )}
            >
                {completed ? "✓ Выполнено" : "○ В работе"}
            </span>
        </div>
    );
});

TaskCard.displayName = "TaskCard";
