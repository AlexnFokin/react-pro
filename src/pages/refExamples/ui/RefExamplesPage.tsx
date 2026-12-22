import {
    ClickTimer,
    DebouncedLogger,
    FocusTracker,
    PreviousInput,
    WebSocketLogger,
} from "features/refExamples";
import cls from "../../Page.module.scss";
import styles from "features/refExamples/RefExamples.module.scss";

export function RefExamplesPage() {
    return (
        <div className={cls.page}>
            <div className={cls.card}>
                <h2 className={cls.title}>useRef</h2>
                <p className={cls.subtitle}>
                    Данные между рендерами без useState — смотрите консоль
                </p>

                <section className={styles.block}>
                    <h3 className={styles.title}>ClickTimer</h3>
                    <p className={styles.hint}>
                        В консоли — разница с первым кликом и общее количество кликов
                    </p>
                    <ClickTimer />
                </section>

                <section className={styles.block}>
                    <h3 className={styles.title}>PreviousInput</h3>
                    <p className={styles.hint}>Предыдущее значение поля хранится в ref</p>
                    <PreviousInput />
                </section>

                <section className={styles.block}>
                    <h3 className={styles.title}>FocusTracker</h3>
                    <p className={styles.hint}>
                        В консоли — сколько раз фокус переходил между полями
                    </p>
                    <FocusTracker />
                </section>

                <section className={styles.block}>
                    <h3 className={styles.title}>DebouncedLogger</h3>
                    <p className={styles.hint}>
                        Текст выводится в консоль через 1 секунду после остановки ввода
                    </p>
                    <DebouncedLogger />
                </section>

                <section className={styles.block}>
                    <h3 className={styles.title}>WebSocketLogger</h3>
                    <p className={styles.hint}>
                        Сообщения эхо-сервера логируются в консоль; соединение хранится в ref и
                        закрывается при размонтировании
                    </p>
                    <WebSocketLogger />
                </section>
            </div>
        </div>
    );
}
