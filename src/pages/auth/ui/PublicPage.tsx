import { Link } from "react-router-dom";
import { useAuth } from "features/authRouting";
import cls from "features/authRouting/AuthRouting.module.scss";

export function PublicPage() {
    const { isAuth } = useAuth();

    return (
        <div>
            <p>Это открытая страница, доступная всем пользователям.</p>
            <Link to={isAuth ? "/profile" : "/login"} className={cls.link}>
                {isAuth ? "В профиль" : "Войти"}
            </Link>
        </div>
    );
}
