import { Button } from "../ui/Button.jsx";

export function ItemCard({ item, onEdit, onDelete }){

    return (
        <article className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-slate-900 truncate">
                        {item.name}
                    </h3>
                    <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-medium px-2 py-0.5 rounded-full">
                        {item.category}
                    </span>
                </div>

                {item.notes &&(
                    <p className="text-sm text-slate-600 line-clamp-2">
                        {item.notes}
                    </p>
                )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
                <Button size="sm" variant="secondary" onClick={() => onEdit(item)}>
                    Editar
                </Button>
                <Button size="sm" variant="ghost" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => onDelete(item)}>
                    Eliminar
                </Button>
            </div>
        </article>
    );
}