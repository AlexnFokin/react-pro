import { useEffect, useId, useRef, useState } from "react";
import { Input } from "shared/ui";
import cls from "./RefExamples.module.scss";

export function PreviousInput() {
    const [value, setValue] = useState("");
    const prevValueRef = useRef("");
    const inputId = useId();

    useEffect(() => {
        prevValueRef.current = value;
    }, [value]);

    return (
        <>
            <label className={cls.label} htmlFor={inputId}>
                Текст
                <Input id={inputId} value={value} onChange={(e) => setValue(e.target.value)} />
            </label>
            <p className={cls.previous}>
                {/* eslint-disable-next-line react-hooks/refs -- по ТЗ предыдущее значение хранится в ref и читается при рендере */}
                Предыдущее значение: {prevValueRef.current}
            </p>
        </>
    );
}
