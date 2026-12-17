import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Field, Form, Input } from "shared/ui";
import { registerSchema, type RegisterFormData } from "../model/schema";
import styles from "./RegisterForm.module.scss";

export function RegisterForm() {
    const {
        register,
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
            socials: [{ url: "" }],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "socials",
    });

    const onSubmit = (data: RegisterFormData) => {
        console.log("Регистрация:", data);
        alert("Форма отправлена. Данные в консоли.");
    };

    return (
        <Form onSubmit={handleSubmit(onSubmit)} aria-label="Форма регистрации">
            <Field label="Имя пользователя" error={errors.username?.message}>
                <Input type="text" placeholder="ivan777" {...register("username")} />
            </Field>

            <Field label="Email" error={errors.email?.message}>
                <Input type="email" placeholder="ivan@example.com" {...register("email")} />
            </Field>

            <Field label="Пароль" error={errors.password?.message}>
                <Input type="password" placeholder="Минимум 6 символов" {...register("password")} />
            </Field>

            <Field label="Подтверждение пароля" error={errors.confirmPassword?.message}>
                <Input
                    type="password"
                    placeholder="Повторите пароль"
                    {...register("confirmPassword")}
                />
            </Field>

            <fieldset className={styles.socials} aria-label="Социальные ссылки">
                <legend className={styles.socialsLegend}>Социальные ссылки</legend>
                <div className={styles.socialsList}>
                    {fields.map((field, index) => {
                        const error = errors.socials?.[index]?.url;
                        const errorId = `social-${field.id}-error`;
                        return (
                            <div key={field.id} className={styles.socialRow}>
                                <div className={styles.socialField}>
                                    <Input
                                        type="text"
                                        placeholder="https://github.com/user"
                                        aria-label={`Ссылка ${index + 1}`}
                                        aria-describedby={error ? errorId : undefined}
                                        invalid={Boolean(error)}
                                        {...register(`socials.${index}.url`)}
                                    />
                                    {error && (
                                        <div
                                            id={errorId}
                                            className={styles.socialError}
                                            role="alert"
                                        >
                                            {error.message}
                                        </div>
                                    )}
                                </div>
                                <Button
                                    variant="icon"
                                    onClick={() => remove(index)}
                                    aria-label={`Удалить ссылку ${index + 1}`}
                                >
                                    ×
                                </Button>
                            </div>
                        );
                    })}
                </div>
                <Button variant="secondary" onClick={() => append({ url: "" })}>
                    + Добавить ссылку
                </Button>
            </fieldset>

            <Button type="submit" disabled={isSubmitting}>
                Зарегистрироваться
            </Button>
        </Form>
    );
}
