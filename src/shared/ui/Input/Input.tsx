import { classNames } from "shared/lib/classNames";
import cls from "./Input.module.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    invalid?: boolean;
}

export function Input({ invalid, className, ...rest }: InputProps) {
    return (
        <input
            className={classNames(cls.input, { [cls.invalid]: Boolean(invalid) }, [className])}
            aria-invalid={invalid || undefined}
            {...rest}
        />
    );
}
