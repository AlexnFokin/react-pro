import { useEffect, useRef } from "react";
import cls from "./RefExamples.module.scss";

const WS_URL = "wss://echo.websocket.org";

export function WebSocketLogger() {
    const socketRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        const socket = new WebSocket(WS_URL);
        socketRef.current = socket;

        socket.onmessage = (event) => {
            console.log(`Сообщение из WebSocket: ${event.data}`);
        };

        return () => {
            socket.close();
            socketRef.current = null;
        };
    }, []);

    return <p className={cls.status}>WebSocket: соединение установлено</p>;
}
