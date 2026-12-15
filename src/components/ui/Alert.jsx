const VARIANTS = {
    error: 'bg-red-50 text-red-700 border-red-200',
    info: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
};

export function Alert({ variant = 'error', className = '', children }) {
    return (
        <div
            role="alert"
            className={`p-3 rounded-lg text-sm border ${VARIANTS[variant]} ${className}`}
        >
            {children}
        </div>
    );
}