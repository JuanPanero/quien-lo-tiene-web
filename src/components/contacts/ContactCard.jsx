import { Button } from "../ui/Button.jsx";

export function ContactCard({ contact, onEdit, onDelete}) {
    const hasDetails = Boolean(contact.email || contact.phone);

    return (
        <article className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-start justify-between gap-3">
            <div className="min-w-0">
                <h3 className="font-semibold text-slate-900 truncate">
                    {contact.name}
                </h3>
                { contact.email && (
                    <p className="text-sm text-slate-600 truncate">{contact.email}</p>
                )}
                { contact.phone && (
                    <p className="text-sm text-slate-600">{contact.phone}</p>
                )}
                { !hasDetails && (
                    <p className="text-sm text-slate-400 italic">Sin datos de contacto</p>
                )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
                <Button size="sm" variant="secondary" onClick={() => onEdit(contact)}>
                    Editar
                </Button>
                <Button size="sm" variant="ghost" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => onDelete(contact)}>
                    Eliminar
                </Button>
            </div>
        </article>
    )
}