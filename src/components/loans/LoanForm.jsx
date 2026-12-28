import { useState } from 'react';
import { Alert } from '../ui/Alert.jsx';
import { Button } from '../ui/Button.jsx';
import { Input } from '../ui/Input.jsx';
import { Select } from '../ui/Select.jsx';
import dayjs from 'dayjs';

export function LoanForm({
    items = [],
    contacts = [],
    unavailableItemIds = new Set(),
    submitLabel= 'Crear préstamo',
    submitting = false,
    error = '',
    fieldErrors = {},
    onSubmit,
    onCancel,
}){
    const [itemId, setItemId] = useState('');
    const [contactId, setContactId] = useState('');
    const [loanDate, setLoanDate] = useState(() => dayjs().format('YYYY-MM-DD'));
    const [dueDate, setDueDate] = useState('');
    const [localError, setLocalError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setLocalError('');

        if(!itemId) {
            setLocalError('Seleccioná un objeto');
            return;
        }
        if (!contactId) {
            setLocalError('Seleccioná un contacto');
            return;
        }
        if (!dueDate) {
            setLocalError('La fecha de devolución es obligatoria');
            return;
        }
        if (loanDate && dueDate < loanDate) {
            setLocalError('La fecha de devolución no puede ser anterior a la fecha del préstamo');
            return;
        }

        onSubmit({ 
            item_id: Number(itemId),
            contact_id: Number(contactId),
            due_date: dayjs(dueDate).toISOString(),
            loan_date: loanDate? dayjs(loanDate).toISOString() : '', 
        });
    }

    const displayError = localError || error;

    return(
        <form onSubmit={handleSubmit} className="space-y-4">
            {displayError && <Alert>{displayError}</Alert>}

            <Select
                id="loan-item"
                label="Objeto *"
                required
                value={itemId}
                onChange={(e) => setItemId(e.target.value)}
                error={fieldErrors.item_id}
            >
                <option value="">Seleccioná un objeto...</option>
                {items.map((item) => {
                    const isLoaned = unavailableItemIds.has(item.id);
                    return (
                        <option key={item.id} value={item.id} disabled={isLoaned}>
                            {item.name}{isLoaned ? ' (Prestado)' : ''}
                        </option>
                    );
                })}
            </Select>

            <Select
                id="loan-contact"
                label="Contacto *"
                required
                value={contactId}
                onChange={(e) => setContactId(e.target.value)}
                error={fieldErrors.contact_id}
            >
                <option value="">Seleccioná un contacto...</option>
                {contacts.map((contact) => (
                    <option key={contact.id} value={contact.id} >
                        {contact.name}
                    </option>
                ))}
            </Select>

            <Input
                id="loan-date"
                label="Fecha del préstamo"
                type="date"
                value={loanDate}
                onChange={(e) => setLoanDate(e.target.value)}
                error={fieldErrors.loan_date}
            />

            <Input
                id="loan-due-date"
                label="Fecha estimada de devolución *"
                type="date"
                required
                min={loanDate || undefined}
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                error={fieldErrors.due_date}
            />

            <div className="flex justify-end gap-2 pt-2">
                <Button variant='secondary' onClick={onCancel} disabled={submitting}>
                    Cancelar
                </Button>
                <Button type="submit" loading={submitting}>
                    {submitting ? 'Guardando...': submitLabel}
                </Button>
            </div>
        </form>
    );
}
