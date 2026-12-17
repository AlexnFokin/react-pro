import { z } from "zod";

export type LoginFormData = {
    email: string;
    password: string;
};

export const loginSchema = z.object({
    email: z.email("Email должен содержать @"),
    password: z.string().min(1, "Пароль обязателен"),
});
