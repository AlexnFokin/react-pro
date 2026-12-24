import { useEffect, useId, useRef } from "react";
import { Input } from "shared/ui";
import cls from "./RefExamples.module.scss";

export function DebouncedLogger() {
    const timeoutRef = useRef<number | undefined>(undefined);
    const inputId = useId();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        window.clearTimeout(timeoutRef.current);
        const value = event.target.value;
        timeoutRef.current = window.setTimeout(() => {
            console.log(`Введённый текст: ${value}`);
        }, 1000);
    };

    useEffect(() => {
        return () => window.clearTimeout(timeoutRef.current);
    }, []);

    return (
        <label className={cls.label} htmlFor={inputId}>
            Текст
            <Input id={inputId} placeholder="Печатайте..." onChange={handleChange} />
        </label>
    );
}
