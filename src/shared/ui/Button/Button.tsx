import { classNames } from "shared/lib/classNames";
import cls from "./Button.module.scss";

type ButtonVariant = "primary" | "secondary" | "danger" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
}

export function Button({ variant = "primary", className, type = "button", ...rest }: ButtonProps) {
    return (
        <button
            type={type}
            className={classNames(cls.button, { [cls[variant]]: true }, [className])}
            {...rest}
        />
    );
}
