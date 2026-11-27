import { classNames } from 'shared/lib/classNames/classNames';
import cls from './TaskCard.module.scss'
import type { Task } from '../../model/types/task';

export type TaskCardProps = Task;

export const TaskCard: React.FC<TaskCardProps> = (props) => {
    const { id, title, completed } = props;

    return (
        <div className={classNames(cls.TaskCard, {}, [])}>
            <h2>{title}</h2>
            <p>{completed}</p>
        </div>
    )
}