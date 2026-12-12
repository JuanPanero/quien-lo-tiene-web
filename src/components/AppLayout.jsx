import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from '../context/useAuth.js';

const NAV_ITEMS = [
    { to: '/', label: 'Prestamos', end: true },
    { to: '/items', label: 'Mis Cosas', end: false},
    { to: '/contacts', label: 'Contactos', end: false}
];

export function AppLayout() {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="sticky top-0 z-10 bg-white border-b border-slate-200">
                <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
                    <span className="font-bold text-slate-900">¿Quien lo tiene?</span>
                    <nav className="hidden sm:flex items-center gap-4">
                        {NAV_ITEMS.map((item) => (
                            <NavLink 
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) =>
                                    `text-sm transition-colors ${
                                    isActive
                                        ? 'text-indigo-600 font-semibold'
                                        : 'text-slate-600 hover:text-slate-900'
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                    <div className="flex items-center gap-3">
                        <span className="hidden sm:inline text-sm text-slate-600">
                            {user?.name}
                        </span>
                        <button
                            onClick={logout}
                            className="text-sm px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
                        >
                            Salir
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-6 pb-20 sm:pb-6">
                <Outlet />
            </main>

            <nav className="fixed bottom-0 inset-x-0 z-10 bg-white border-t border-slate-200 sm:hidden">
                <div className="grid grid-cols-3 h-14">
                  {NAV_ITEMS.map((item) => (
                    <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                        `flex items-center justify-center text-sm transition-colors ${
                        isActive
                            ? 'text-indigo-600 font-semibold border-t-2 border-indigo-600'
                            : 'text-slate-500 hover:text-slate-900'
                        }`
                    }
                    >
                    {item.label}
                    </NavLink>
                ))}
                </div>
            </nav>
        </div>
    );
}