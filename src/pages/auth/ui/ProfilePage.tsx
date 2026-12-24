import { useEffect, useState } from "react";
import { Button, Skeleton } from "shared/ui";
import { useAuth } from "features/authRouting";
import cls from "features/authRouting/AuthRouting.module.scss";

export function ProfilePage() {
    const { user, fetchProfile, logout } = useAuth();
    const [loading, setLoading] = useState(!user);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (user) return;
        fetchProfile()
            .catch((err) => setError(err instanceof Error ? err.message : "Ошибка загрузки"))
            .finally(() => setLoading(false));
    }, [user, fetchProfile]);

    if (loading) return <Skeleton height={24} />;
    if (error) return <p className={cls.error}>{error}</p>;

    return (
        <div>
            <div className={cls.header}>
                <div>
                    <p className={cls.name}>{user?.name}</p>
                    <p className={cls.email}>{user?.email}</p>
                </div>
                <Button variant="secondary" onClick={logout}>
                    Выйти
                </Button>
            </div>
        </div>
    );
}
