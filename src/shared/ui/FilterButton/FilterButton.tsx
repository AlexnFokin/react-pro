import { classNames } from "shared/lib/classNames";
import cls from "./FilterButton.module.scss";

interface FilterButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    active: boolean;
}

export const FilterButton = ({
    active,
    className,
    children,
    ...rest
}: FilterButtonProps) => {
    return (
        <button
            {...rest}
            className={classNames(cls.button, { [cls.active]: active }, [className])}
        >
            {children}
        </button>
    );
};
