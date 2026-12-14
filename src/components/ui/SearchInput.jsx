export function SearchInput({
    value,
    onChange,
    placeholder = 'Buscar...',
    ariaLabel = 'Buscar',
}) {
    return (
        <div className="relative">
            <input
                type="search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                aria-label={ariaLabel}
                className="w-full px-3 py-2 pr-9 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none
                focus:ring-2 focus:ring-indigo-500"
            />
            {value && (
                <button
                    type="button"
                    onClick={() => onChange('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 px-1.5 py-0.5
                    text-sm"
                >
                    ✕
                </button>
            )}
        </div>
    );
}