import { useState } from 'react';
import { Alert } from '../ui/Alert.jsx';
import { Button } from '../ui/Button.jsx';
import { Input } from '../ui/Input.jsx';

export function ContactForm({
    initialValues,
    submitLabel = 'Guardar',
    submitting = false,
    error = '',
    fieldErrors = {},
    onSubmit,
    onCancel,
}) {
    const [name, setName] = useState(initialValues?.name ?? '');
    const [email, setEmail] = useState(initialValues?.email ?? '');
    const [phone, setPhone] = useState(initialValues?.phone ?? '');
    const [localError, setLocalError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setLocalError('');

        if(!name.trim()) {
            setLocalError('El nombre es obligatorio');
            return;
        }

        onSubmit({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    }


const displayError = localError || error;

return (
    <form onSubmit={handleSubmit} className="space-y-4">
        {displayError && <Alert>{displayError}</Alert>}

        <Input
            id="contact-name"
            label="Nombre *"
            required
            maxLength={255}
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={fieldErrors.name}
            placeholder='Ej: Juan Pérez'
        />

        <Input
            id="contact-email"
            label="Email"
            type="email"
            maxLength={255}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldErrors.email}
            placeholder='ejemplo@gmail.com'
        />

        <Input
            id="contact-phone"
            label="Teléfono"
            type="tel"
            maxLength={50}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={fieldErrors.phone}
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
)
}