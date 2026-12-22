import { cloneElement, isValidElement, useId, type ReactElement } from "react";
import { classNames } from "shared/lib/classNames";
import cls from "./Field.module.scss";

interface FieldProps {
    label: string;
    error?: string;
    children: React.ReactNode;
    className?: string;
}

export function Field({ label, error, children, className }: FieldProps) {
    const id = useId();
    const errorId = error ? `${id}-error` : undefined;

    // Field владеет связкой label↔control, поэтому сам передаёт
    // инпуту id, состояние ошибки и ссылку на текст ошибки.
    const control = isValidElement(children)
        ? cloneElement(children as ReactElement<Record<string, unknown>>, {
              id,
              invalid: Boolean(error),
              "aria-describedby": errorId,
          })
        : children;

    return (
        <div className={classNames(cls.field, {}, [className])}>
            <label className={cls.label} htmlFor={id}>
                {label}
            </label>
            {control}
            {error && (
                <div id={errorId} className={cls.error} role="alert">
                    {error}
                </div>
            )}
        </div>
    );
}
