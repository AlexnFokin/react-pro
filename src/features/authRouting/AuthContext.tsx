import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";

const TOKEN_KEY = "auth_token";
const API_URL = import.meta.env.VITE_AUTH_API_URL;
if (!API_URL) throw new Error("VITE_AUTH_API_URL is not defined");

type AuthUser = { name: string; email: string };

type AuthContextValue = {
    token: string | null;
    user: AuthUser | null;
    isAuth: boolean;
    login: (credentials: { email: string; password: string }) => Promise<void>; // eslint-disable-line no-unused-vars
    register: (data: { email: string; password: string; name: string }) => Promise<void>; // eslint-disable-line no-unused-vars
    logout: () => void;
    fetchProfile: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
    const [user, setUser] = useState<AuthUser | null>(null);

    const login = useCallback(async ({ email, password }: { email: string; password: string }) => {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        if (!res.ok) throw new Error("Неверный email или пароль");
        const data = await res.json();
        const accessToken: string = data.accessToken;
        localStorage.setItem(TOKEN_KEY, accessToken);
        setToken(accessToken);
    }, []);

    const register = useCallback(
        async ({ email, password, name }: { email: string; password: string; name: string }) => {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, name, roles: ["USER"] }),
            });
            if (res.status === 409) throw new Error("Пользователь уже зарегистрирован");
            if (!res.ok) throw new Error("Не удалось зарегистрироваться");
            const data = await res.json();
            const accessToken: string = data.accessToken;
            localStorage.setItem(TOKEN_KEY, accessToken);
            setToken(accessToken);
        },
        [],
    );

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
    }, []);

    const fetchProfile = useCallback(async () => {
        if (!token) return;
        const res = await fetch(`${API_URL}/users/me`, {
            headers: { Authorization: token },
        });
        if (!res.ok) throw new Error("Не удалось загрузить профиль");
        const data = await res.json();
        setUser({ name: data.name, email: data.email });
    }, [token]);

    const value = useMemo(
        () => ({ token, user, isAuth: Boolean(token), login, register, logout, fetchProfile }),
        [token, user, login, register, logout, fetchProfile],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
