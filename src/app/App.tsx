import { useState } from "react";
import { StoreProvider } from "./providers/StoreProvider";
import "./styles/index.scss";
import { AppNav, type NavItem } from "widgets/AppNav";
import { TaskPage } from "pages/tasks/ui/TaskPage";
import { RegistrationPage } from "pages/registration/ui/RegistrationPage";
import { LoginPage } from "pages/login/ui/LoginPage";
import { SubscribePage } from "pages/subscribe/ui/SubscribePage";

type Page = "tasks" | "registration" | "login" | "subscribe";

const navItems: NavItem<Page>[] = [
    { value: "registration", label: "Регистрация" },
    { value: "login", label: "Вход" },
    { value: "subscribe", label: "Подписка (wizard)" },
    { value: "tasks", label: "Задачи" },
];

function App() {
    const [page, setPage] = useState<Page>("registration");

    return (
        <StoreProvider>
            <AppNav items={navItems} active={page} onSelect={setPage} />
            {page === "tasks" && <TaskPage />}
            {page === "registration" && <RegistrationPage />}
            {page === "login" && <LoginPage />}
            {page === "subscribe" && <SubscribePage />}
        </StoreProvider>
    );
}

export default App;
