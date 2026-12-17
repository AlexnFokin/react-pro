import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Field, Form, Input } from "shared/ui";
import { loginSchema, type LoginFormData } from "../model/schema";

export function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", password: "" },
    });

    const onSubmit = (data: LoginFormData) => {
        console.log("Вход:", data);
        alert("Вход выполнен. Данные в консоли.");
    };

    return (
        <Form onSubmit={handleSubmit(onSubmit)} aria-label="Форма входа">
            <Field label="Email" error={errors.email?.message}>
                <Input type="email" placeholder="ivan@example.com" {...register("email")} />
            </Field>

            <Field label="Пароль" error={errors.password?.message}>
                <Input type="password" placeholder="Ваш пароль" {...register("password")} />
            </Field>

            <Button type="submit" disabled={isSubmitting}>
                Войти
            </Button>
        </Form>
    );
}
