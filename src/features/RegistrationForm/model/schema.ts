import { z } from "zod";

export type RegisterFormData = {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    socials: { url: string }[];
};

// Шаги 1-2 выполнены сразу через схему (zod + zodResolver):
// все поля обязательны, email содержит @, пароль >= 6 символов,
// подтверждение пароля совпадает, каждая соцссылка валидируется как URL.
export const registerSchema = z
    .object({
        username: z.string().min(1, "Имя пользователя обязательно"),
        email: z.email("Email должен содержать @"),
        password: z.string().min(6, "Пароль должен быть не менее 6 символов"),
        confirmPassword: z.string().min(1, "Подтвердите пароль"),
        socials: z.array(z.object({ url: z.string() })),
    })
    .superRefine((data, ctx) => {
        data.socials.forEach((item, index) => {
            if (item.url.trim() === "") {
                ctx.addIssue({
                    code: "custom",
                    path: ["socials", index, "url"],
                    message: "Укажите ссылку",
                });
                return;
            }
            if (!z.url().safeParse(item.url).success) {
                ctx.addIssue({
                    code: "custom",
                    path: ["socials", index, "url"],
                    message: "Некорректный URL",
                });
            }
        });

        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["confirmPassword"],
                message: "Пароли не совпадают",
            });
        }
    });
