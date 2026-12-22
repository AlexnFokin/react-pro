import { Button } from "shared/ui";
import styles from "./SubscribeWizard.module.scss";

export interface ConfirmStepProps {
    email: string;
    isPending: boolean;
    message?: string;
    onBack: () => void;
}

export function ConfirmStep({ email, isPending, message, onBack }: ConfirmStepProps) {
    return (
        <div className={styles.field}>
            <p className={styles.confirmText}>
                Подтвердите подписку на <b>{email}</b>
            </p>

            <input name="email" type="hidden" value={email} readOnly />

            {message && (
                <div role="alert" className={styles.errorBox}>
                    {message}
                </div>
            )}

            <div className={styles.actions}>
                <Button type="submit" disabled={isPending}>
                    {isPending ? "Отправка..." : "Подтвердить подписку"}
                </Button>
                <Button type="button" variant="secondary" disabled={isPending} onClick={onBack}>
                    Назад
                </Button>
            </div>
        </div>
    );
}
