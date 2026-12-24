import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
    AuthProvider,
    LoginPage,
    RegisterPage,
    ProtectedRoute,
    useAuth,
} from "features/authRouting";
import { ProfilePage } from "pages/auth/ui/ProfilePage";
import { PublicPage } from "pages/auth/ui/PublicPage";
import { TaskPage } from "pages/tasks/ui/TaskPage";
import { RegistrationPage } from "pages/registration/ui/RegistrationPage";
import { SubscribePage } from "pages/subscribe/ui/SubscribePage";
import { RefExamplesPage } from "pages/refExamples/ui/RefExamplesPage";
import { AppNav, type NavItem } from "widgets/AppNav";
import { Button } from "shared/ui";
import page from "pages/Page.module.scss";
import styles from "./AppRouter.module.scss";

function Nav() {
    const location = useLocation();
    const navigate = useNavigate();
    const { isAuth, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/public", { replace: true });
    };

    const publicItems: NavItem<string>[] = [
        { value: "/public", label: "Публичная" },
        { value: "/registration", label: "Регистрация (форма)" },
        { value: "/subscribe", label: "Подписка" },
    ];

    const authItems: NavItem<string>[] = [
        { value: "/login", label: "Вход" },
        { value: "/register", label: "Регистрация" },
    ];

    const protectedItems: NavItem<string>[] = [
        { value: "/profile", label: "Профиль" },
        { value: "/tasks", label: "Задачи" },
        { value: "/ref-examples", label: "useRef" },
    ];

    const navItems: NavItem<string>[] = isAuth
        ? [...publicItems, ...protectedItems]
        : [...authItems, ...publicItems];

    return (
        <div className={styles.navWrapper}>
            <AppNav items={navItems} active={location.pathname} onSelect={navigate} />
            {isAuth && (
                <Button variant="secondary" onClick={handleLogout} className={styles.logoutBtn}>
                    Выйти
                </Button>
            )}
        </div>
    );
}

function AuthedLayout() {
    return (
        <div className={page.page}>
            <div className={page.card}>
                <ProfilePage />
            </div>
        </div>
    );
}

function PublicLayout() {
    return (
        <div className={page.page}>
            <div className={page.card}>
                <h2 className={page.title}>Публичная страница</h2>
                <p className={page.subtitle}>Доступна всем пользователям</p>
                <PublicPage />
            </div>
        </div>
    );
}

function RegisterLayout() {
    return (
        <div className={page.page}>
            <div className={page.card}>
                <h2 className={page.title}>Регистрация</h2>
                <p className={page.subtitle}>Создайте аккаунт — все поля обязательны</p>
                <RegisterPage />
            </div>
        </div>
    );
}

export function AppRouter() {
    return (
        <AuthProvider>
            <Nav />
            <Routes>
                <Route
                    path="/login"
                    element={
                        <div className={page.page}>
                            <div className={page.card}>
                                <h2 className={page.title}>Вход</h2>
                                <p className={page.subtitle}>
                                    Введите email и пароль для доступа к профилю
                                </p>
                                <LoginPage />
                            </div>
                        </div>
                    }
                />
                <Route path="/public" element={<PublicLayout />} />
                <Route path="/register" element={<RegisterLayout />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/profile" element={<AuthedLayout />} />
                    <Route path="/tasks" element={<TaskPage />} />
                    <Route path="/ref-examples" element={<RefExamplesPage />} />
                </Route>
                <Route path="/registration" element={<RegistrationPage />} />
                <Route path="/subscribe" element={<SubscribePage />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </AuthProvider>
    );
}
