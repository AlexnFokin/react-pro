import { RegisterForm } from "features/RegistrationForm";
import styles from "../../Page.module.scss";

export function RegistrationPage() {
    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <h2 className={styles.title}>Регистрация</h2>
                <p className={styles.subtitle}>Создайте аккаунт — все поля обязательны</p>
                <RegisterForm />
            </div>
        </div>
    );
}
