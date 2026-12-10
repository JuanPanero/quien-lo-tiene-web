import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute(){
    const { user, loading } = useAuth();

    if(loading) {
        return <p className="p-8 text center text-slate-500">Cargando...</p>
    }

    if(!user) {
        return <Navigate to='/login' replace />
    }

    return <Outlet />;
}