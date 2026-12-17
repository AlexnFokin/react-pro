import { useState } from "react";
import { Button, Field, Input } from "shared/ui";
import styles from "./SubscribeWizard.module.scss";

export interface EmailStepProps {
    initialEmail?: string;
    message?: string;
    onNext: (_email: string) => void;
}

export function EmailStep({ initialEmail = "", message, onNext }: EmailStepProps) {
    const [email, setEmail] = useState(initialEmail);

    return (
        <div className={styles.field}>
            <Field label="Введите email">
                <Input
                    name="email"
                    type="text"
                    placeholder="ivan@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </Field>

            {message && (
                <div role="alert" className={styles.errorBox}>
                    {message}
                </div>
            )}

            <Button type="button" disabled={!email.trim()} onClick={() => onNext(email)}>
                Далее
            </Button>
        </div>
    );
}
