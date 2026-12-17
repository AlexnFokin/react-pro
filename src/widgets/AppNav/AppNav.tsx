import { classNames } from "shared/lib/classNames";
import cls from "./AppNav.module.scss";

export interface NavItem<T extends string> {
    value: T;
    label: string;
}

interface AppNavProps<T extends string> {
    items: NavItem<T>[];
    active: T;
    onSelect: (_value: T) => void;
}

export function AppNav<T extends string>({ items, active, onSelect }: AppNavProps<T>) {
    return (
        <nav className={cls.nav} aria-label="Основная навигация">
            {items.map(({ value, label }) => (
                <button
                    key={value}
                    type="button"
                    className={classNames(cls.navButton, {
                        [cls.navButtonActive]: value === active,
                    })}
                    aria-current={value === active ? "page" : undefined}
                    onClick={() => onSelect(value)}
                >
                    {label}
                </button>
            ))}
        </nav>
    );
}
