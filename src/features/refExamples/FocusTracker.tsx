import { useId, useRef } from "react";
import { Button, Input } from "shared/ui";
import cls from "./RefExamples.module.scss";

export function FocusTracker() {
    const firstRef = useRef<HTMLInputElement>(null);
    const secondRef = useRef<HTMLInputElement>(null);
    const switchCountRef = useRef(0);
    const firstId = useId();
    const secondId = useId();

    const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
        // считаем только переходы между двумя полями пары, а не с кнопки/ссылки
        const isPairField = (target: EventTarget | null) =>
            target === firstRef.current || target === secondRef.current;
        if (!isPairField(event.relatedTarget)) return;
        switchCountRef.current += 1;
        console.log(`Переходов фокуса между полями: ${switchCountRef.current}`);
    };

    return (
        <>
            <label className={cls.label} htmlFor={firstId}>
                Первое поле
                <Input id={firstId} ref={firstRef} onFocus={handleFocus} />
            </label>
            <label className={cls.label} htmlFor={secondId}>
                Второе поле
                <Input id={secondId} ref={secondRef} onFocus={handleFocus} />
            </label>
            <Button onClick={() => firstRef.current?.focus()}>Сфокусировать на первом</Button>
        </>
    );
}
