import dayjs from "dayjs";
import { Button } from "../ui/Button";

const STATUS_CONFIG = {
    active: {
        label: "Activo",
        className: "bg-blue-50 text-blue-700",
    },
    overdue: {
        label: "Vencido",
        className: "bg-red-50 text-red-700",
    },
    returned: {
        label: "Devuelto",
        className: "bg-emerald-50 text-emerald-700",
    },
};

function formatDate(date) {
    return date ? dayjs(date).format("DD/MM/YYYY"): "-";
}

export function LoanCard ({ loan, onReturn}) {

    const isPastDue =
        loan.status === "active" && dayjs(loan.due_date).isBefore(dayjs(), "day");

    const effectiveStatus = isPastDue ? "overdue" : loan.status;
    const statusInfo = STATUS_CONFIG[effectiveStatus] ?? STATUS_CONFIG.active;
    const isReturned = loan.status === "returned";

    return (
        <article className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-slate-900 truncate">
                        {loan.item?.name}
                    </h3>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusInfo.className}`}>
                        {statusInfo.label}
                    </span>
                </div>
                <p className="text-sm text-slate-700">
                    Prestado a: <span className="font-medium">{loan.contact?.name}</span>
                </p>
                <div className="text-xs text-slate-500 flex flex-wrap gap-x-4 gap-y-1">
                    <span>Prestado: {formatDate(loan.loan_date)}</span>
                    <span className={effectiveStatus === "overdue" ? "text-red-600 font-medium" : ""}>Vence: {formatDate(loan.due_date)}</span>
                    {isReturned && loan.returned_at && (
                        <span>Devuelto: {formatDate(loan.returned_at)}</span>
                    )}
                </div>
            </div>
            {!isReturned && (
                <div className="shrink-0">
                    <Button size="sm" variant="primary" onClick={()=>onReturn(loan)}>
                        Marcar devuelto
                    </Button>
                </div>
            )}
        </article>
    );
}