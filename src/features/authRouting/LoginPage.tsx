import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button, Field, Form, Input } from "shared/ui";
import { useAuth } from "./useAuth";

export function LoginPage() {
    const { login, isAuth } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);
        try {
            await login({ email, password });
            navigate("/profile", { replace: true });
        } catch (err) {
            setError(err instanceof Error ? err.message : "Ошибка входа");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isAuth) {
        return (
            <p>
                Вы уже вошли. <Link to="/profile">Перейти в профиль</Link>
            </p>
        );
    }

    return (
        <Form onSubmit={onSubmit} aria-label="Форма входа">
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
                    placeholder="Ваш пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </Field>

            <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Вход..." : "Войти"}
            </Button>

            <p>
                Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
            </p>
        </Form>
    );
}
