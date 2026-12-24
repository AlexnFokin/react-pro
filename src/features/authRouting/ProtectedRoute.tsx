import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./useAuth";

export function ProtectedRoute() {
    const { isAuth } = useAuth();
    return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
}
