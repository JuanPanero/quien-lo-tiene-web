export function Select({ id, label, error, className = '', children, ...props }) {
    return (
        <div>
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
                    {label}
                </label>
            )}
            <select
                id={id}
                aria-invalid={Boolean(error)}
                className={`w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 ${
                    error
                        ? 'border-red-400 focus:ring-red-500'
                        : 'border-slate-300 focus:ring-indigo-500'
                } ${className}`}
                {...props}
            >
                {children}
            </select>
            {error && (
                <p className="mt-1 text-xs text-red-600" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}