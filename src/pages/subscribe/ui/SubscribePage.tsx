import { SubscribeWizard } from "features/SubscribeWizard";
import styles from "../../Page.module.scss";

export function SubscribePage() {
    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <h2 className={styles.title}>Подписка</h2>
                <p className={styles.subtitle}>Мини-wizard на 2 шага (React 19 useActionState)</p>
                <SubscribeWizard />
            </div>
        </div>
    );
}
