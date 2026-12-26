export function Textarea({
    id,
    label,
    error,
    rows = 3,
    className= '',
    ...props
}) {
    return (
        <div>
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
                    {label}
                </label>
            )}
            <textarea 
                id={id} 
                rows={rows}
                aria-invalid={Boolean(error)}
                className={`w-full px-3 py-2 border rounded-lg text-sm resize-y focus:outline-none focus:ring-2 ${
                error
                    ? 'border-red-400 focus:ring-red-500'
                    : 'border-slate-300 focus:ring-indigo-500'
                } ${className}`}
                {...props}    
            />
            {error && (
                <p className="mt-1 text-xs text-red-600" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}