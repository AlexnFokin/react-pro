import { useState } from "react";
import { StoreProvider } from "./providers/StoreProvider";
import "./styles/index.scss";
import { AppNav, type NavItem } from "widgets/AppNav";
import { TaskPage } from "pages/tasks/ui/TaskPage";
import { RegistrationPage } from "pages/registration/ui/RegistrationPage";
import { LoginPage } from "pages/login/ui/LoginPage";
import { SubscribePage } from "pages/subscribe/ui/SubscribePage";
import { RefExamplesPage } from "pages/refExamples/ui/RefExamplesPage";

type Page = "registration" | "login" | "subscribe" | "tasks" | "refExamples";

const navItems: NavItem<Page>[] = [
    { value: "registration", label: "Регистрация" },
    { value: "login", label: "Вход" },
    { value: "subscribe", label: "Подписка (wizard)" },
    { value: "tasks", label: "Задачи" },
    { value: "refExamples", label: "useRef" },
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
            {page === "refExamples" && <RefExamplesPage />}
        </StoreProvider>
    );
}

export default App;
