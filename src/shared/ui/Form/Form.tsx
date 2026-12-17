import { classNames } from "shared/lib/classNames";
import cls from "./Form.module.scss";

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
    children: React.ReactNode;
}

export function Form({ className, children, ...rest }: FormProps) {
    return (
        <form className={classNames(cls.form, {}, [className])} {...rest}>
            {children}
        </form>
    );
}
