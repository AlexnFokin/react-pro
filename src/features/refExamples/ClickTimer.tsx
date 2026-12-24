import { useRef } from "react";
import { Button } from "shared/ui";

interface ClickData {
    startTime: number | null;
    clickCount: number;
}

export function ClickTimer() {
    const clickDataRef = useRef<ClickData>({ startTime: null, clickCount: 0 });

    const handleClick = () => {
        const data = clickDataRef.current;
        data.clickCount += 1;
        if (data.startTime === null) {
            data.startTime = Date.now();
        }
        console.log(
            `Клик #${data.clickCount}: прошло ${Date.now() - data.startTime} мс с первого клика`,
        );
    };

    return <Button onClick={handleClick}>Кликать</Button>;
}
