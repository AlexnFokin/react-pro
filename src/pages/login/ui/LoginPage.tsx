import { LoginForm } from "features/LoginForm";
import styles from "../../Page.module.scss";

export function LoginPage() {
    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <h2 className={styles.title}>Вход</h2>
                <p className={styles.subtitle}>Введите email и пароль</p>
                <LoginForm />
            </div>
        </div>
    );
}
