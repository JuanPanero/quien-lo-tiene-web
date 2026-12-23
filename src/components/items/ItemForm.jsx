import { useState } from 'react';
import { Alert } from '../ui/Alert.jsx';
import { Button } from '../ui/Button.jsx';
import { Input } from '../ui/Input.jsx';
import { Textarea } from '../ui/Textarea.jsx';

const DEFAULT_CATEGORIES = [
    'Herramientas',
    'Libros',
    'Electrónica',
    'Juegos',
    'Cocina',
    'Ropa',
    'Otros',
];


export function ItemForm({
    initialValues,
    submitLabel = 'Guardar',
    submitting = false,
    error = '',
    fieldErrors = {},
    onSubmit,
    onCancel,
    categorySuggestions = [],
}){
    const [name, setName] = useState(initialValues?.name ?? '');
    const [category, setCategory] = useState(initialValues?.category ?? '');
    const [notes, setNotes] = useState(initialValues?.notes ?? '');
    const [localError, setLocalError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setLocalError('');

        if(!name.trim()) {
            setLocalError('El nombre es obligatorio');
            return;
        }

        if (!category.trim()) {
            setLocalError('La categoría es obligatoria');
            return;
        }

        onSubmit({ name: name.trim(), category: category.trim(), notes: notes.trim() });
    }

    const displayError = localError || error;

    const suggestions = [...new Set([...DEFAULT_CATEGORIES, ...categorySuggestions])];

    return(
        <form onSubmit={handleSubmit} className="space-y-4">
            {displayError && <Alert>{displayError}</Alert>}

            <Input
                id="item-name"
                label="Nombre *"
                required
                maxLength={255}
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={fieldErrors.name}
                placeholder='Ej: Destornillador'
            />

            <Input
                id="item-category"
                label="Categoría *"
                required
                list="item-categories"
                maxLength={100}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                error={fieldErrors.category}
                placeholder='Ej: Herramientas, Libros...'
            />
            <datalist id="item-categories">
                {suggestions.map((cat) => (
                    <option key={cat} value={cat} />
                ))}
            </datalist>

            <Textarea
                id="item-notes"
                label="Notas"
                maxLength={1000}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                error={fieldErrors.notes}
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
