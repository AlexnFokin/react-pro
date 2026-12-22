const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | undefined {
    const value = email.trim();
    if (!value) return "Email обязателен";
    if (!EMAIL_RE.test(value)) return "Некорректный email";
    return undefined;
}