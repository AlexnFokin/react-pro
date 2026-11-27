import { classNames } from "shared/lib/classNames/classNames";
import type { Task } from "../../model/types/task";
import cls from "./TaskCard.module.scss";

export type TaskCardProps = Task;

export const TaskCard = ({ title, completed }: TaskCardProps) => {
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
};
