export function AuthCard({ title, footer, children }) {
    return (
        <main className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
            <div className="w-full max-w-sm bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">{title}</h1>
                {children}
                {footer && (
                    <p className="mt-4 text-center text-sm text-slate-600">
                        {footer}
                    </p>
                )}
            </div>
        </main>
    );
}