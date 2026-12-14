export function EmptyState({ title, description, action }) {
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
            <h2 className="text-base font-semibold text-slate-900">{title}</h2>
            {description && (
                <p className="text-sm text-slate-600 mt-1">{description}</p>
            )}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}