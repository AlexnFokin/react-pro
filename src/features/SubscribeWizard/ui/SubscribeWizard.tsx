import { useActionState, useState } from "react";
import { Form } from "shared/ui";
import { EmailStep } from "./EmailStep";
import { ConfirmStep } from "./ConfirmStep";
import styles from "./SubscribeWizard.module.scss";

type State = { message?: string; success?: boolean };

async function subscribeAction(_: State, formData: FormData): Promise<State> {
    const email = String(formData.get("email") ?? "").trim();
    await new Promise((r) => setTimeout(r, 500)); // имитация запроса
    if (!email) return { message: "Email обязателен" };
    if (!email.includes("@")) return { message: "Email должен содержать @" };
    return { success: true };
}

export function SubscribeWizard() {
    const [state, formAction, isPending] = useActionState<State, FormData>(subscribeAction, {});
    const [step, setStep] = useState<"email" | "confirm">("email");
    const [email, setEmail] = useState("");

    if (state.success) {
        return (
            <div className={styles.successCard} role="status">
                Подписка оформлена: {email}. Спасибо!
            </div>
        );
    }

    return (
        <Form action={formAction} aria-label="Мастер подписки">
            <ol className={styles.steps} aria-label="Шаги подписки">
                <li
                    className={step === "email" ? styles.stepActive : styles.stepDone}
                    aria-current={step === "email" ? "step" : undefined}
                >
                    1. Email
                </li>
                <li className={styles.stepLine} aria-hidden="true" />
                <li
                    className={step === "confirm" ? styles.stepActive : styles.step}
                    aria-current={step === "confirm" ? "step" : undefined}
                >
                    2. Подтверждение
                </li>
            </ol>

            {step === "email" ? (
                <EmailStep
                    initialEmail={email}
                    message={state.message}
                    onNext={(value) => {
                        setEmail(value);
                        setStep("confirm");
                    }}
                />
            ) : (
                <ConfirmStep
                    email={email}
                    isPending={isPending}
                    message={state.message}
                    onBack={() => setStep("email")}
                />
            )}
        </Form>
    );
}
