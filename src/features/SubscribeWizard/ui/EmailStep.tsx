import { useState } from "react";
import { Button, Field, Input } from "shared/ui";
import styles from "./SubscribeWizard.module.scss";
import { validateEmail } from "shared/lib/validation";

export interface EmailStepProps {
    initialEmail?: string;
    message?: string;
    onNext: (_email: string) => void;
}

export function EmailStep({ initialEmail = "", message, onNext }: EmailStepProps) {
    const [email, setEmail] = useState(initialEmail);
    const [localError, setLocalError] = useState<string | undefined>(undefined);

    const handleNext = () => {
        const error = validateEmail(email);
        if (error) {
            setLocalError(error);
            return;
        }
        setLocalError(undefined);
        onNext(email.trim());
    };

    const errorText = localError ?? message;

    return (
        <div className={styles.field}>
            <Field label="Введите email">
                <Input
                    name="email"
                    type="text"
                    placeholder="ivan@example.com"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        if (localError) setLocalError(undefined);
                    }}
                />
            </Field>

            {errorText && (
                <div role="alert" className={styles.errorBox}>
                    {errorText}
                </div>
            )}

            <Button type="button" disabled={!email.trim()} onClick={handleNext}>
                Далее
            </Button>
        </div>
    );
}
