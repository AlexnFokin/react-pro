import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button, Field, Form, Input } from "shared/ui";
import { useAuth } from "./useAuth";

export function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);
        try {
            await register({ email, password, name });
            navigate("/profile", { replace: true });
        } catch (err) {
            setError(err instanceof Error ? err.message : "Ошибка регистрации");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Form onSubmit={onSubmit} aria-label="Форма регистрации">
            <Field label="Имя" error={error ?? undefined}>
                <Input
                    type="text"
                    required
                    placeholder="Иван"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </Field>

            <Field label="Email" error={error ?? undefined}>
                <Input
                    type="email"
                    required
                    placeholder="ivan@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </Field>

            <Field label="Пароль" error={error ?? undefined}>
                <Input
                    type="password"
                    required
                    placeholder="Придумайте пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </Field>

            <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Регистрация..." : "Зарегистрироваться"}
            </Button>

            <p>
                Уже есть аккаунт? <Link to="/login">Войти</Link>
            </p>
        </Form>
    );
}
