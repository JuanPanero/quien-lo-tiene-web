import { useEffect, useState } from 'react';
import { ItemCard } from '../components/items/ItemCard.jsx';
import { ItemForm } from '../components/items/ItemForm.jsx';
import { Alert } from '../components/ui/Alert.jsx';
import { Button } from '../components/ui/Button.jsx';
import { ConfirmDialog } from '../components/ui/ConfirmDialog.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { SearchInput } from '../components/ui/SearchInput.jsx';
import { useDebouncedValue } from '../hooks/useDebouncedValue.js';
import { 
  getItemsRequest,
  createItemRequest,
  updateItemRequest,
  deleteItemRequest,
} from '../services/items.service.js'
import { parseApiError } from '../utils/apiError.js';

export function ItemsPage() {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 300);
  const [selectedCategory, setSelectedCategory]  = useState('');
  const [categories, setCategories] = useState([])

  // Estado del modal de crear / editar
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // Estado del diálogo de eliminar
  const [deletingItem, setDeletingItem] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const [reloadKey, setReloadKey] = useState(0);

  useEffect (() =>{
    let cancelled = false;

    getItemsRequest({ search: debouncedSearch, category: selectedCategory})
      .then((data) => {
        if(!cancelled){
          setItems(data);
          setLoadError('');
        }
      })
      .catch((err) => {
        if(!cancelled) {
          const { message } = parseApiError(err, 'No se pudieron cargar los objetos');
          setLoadError(message);
        }
      })
      .finally(() => {
        if(!cancelled){
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, selectedCategory, reloadKey]);

  useEffect(() => {
    let cancelled = false;

    getItemsRequest()
      .then((data) => {
        if (!cancelled) {
          const unique = [...new Set(data.map((item) => item.category))]
            .sort((a, b) => a.localeCompare(b));
          setCategories(unique);
        }
      })
      .catch(() => {
        // El error de carga ya lo maneja el useEffect principal
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  function handleOpenCreate() {
    setEditingItem(null);
    setFormError('');
    setFieldErrors({});
    setIsFormOpen(true);
  }

  function handleOpenEdit(item) {
    setEditingItem(item);
    setFormError('');
    setFieldErrors({});
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    if (saving) return;
    setIsFormOpen(false);
    setEditingItem(null);
    setFormError('');
    setFieldErrors({});
  }

  async function handleSave(formData){
    setSaving(true);
    setFormError('');
    setFieldErrors({});

    try {
      if(editingItem){
        await updateItemRequest(editingItem.id, formData);
      } else {
        await createItemRequest(formData);
      }
      setIsFormOpen(false);
      setEditingItem(null);
      setReloadKey((k) => k + 1)
    } catch (err) {
      const parsed = parseApiError(err, 'No se pudo guardar el objeto');
      setFormError(parsed.message);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setSaving(false)
    }
  }
  function handleRequestDelete(item) {
    setDeleteError('');
    setDeletingItem(item);
  }

  function handleCancelDelete() {
    if (deleting) return;
    setDeletingItem(null);
    setDeleteError('');
  }
  
  async function handleConfirmDelete() {
    if(!deletingItem) return;
    setDeleting(true);
    setDeleteError('');

    try {
      await deleteItemRequest(deletingItem.id);
      setDeletingItem(null);
      setReloadKey((k) => k + 1)
    } catch (err) {
      const { message }  = parseApiError(err, 'No se pudo eliminar el objeto');
      setDeleteError(message);
    } finally {
      setDeleting(false);
    }
  }

  const hasFilters = Boolean(debouncedSearch.trim() || selectedCategory);

  function handleClearFilters() {
    setSearch('');
    setSelectedCategory('');
  }

  function getChipClass(isActive) {
    return `px-3 py-1 rounded-full text-sm font-medium shrink-0 transition-colors cursor-pointer ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
    }`;
  }
  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between gap-3'>
        <h1 className='text-2xl font-bold text-slate-900'>Mis cosas</h1>
        <Button onClick={handleOpenCreate}>+ Nuevo Objeto</Button>
      </div>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder='Buscar por nombre, categoría o notas...'
        ariaLabel='Buscar objetos'
      />

      {categories.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            aria-pressed={selectedCategory === ''}
            onClick={() => setSelectedCategory('')}
            className={getChipClass(selectedCategory === '')}
          >
            Todas
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={getChipClass(selectedCategory === cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loadError && (
        <Alert className='flex items-center justify-between gap-3'>
          <span>{loadError}</span>
          <Button
            size='sm'
            variant='secondary'
            onClick={() => setReloadKey((k) => k + 1)}
          >
            Reintentar
          </Button>
        </Alert>
      )}

      {loading ? (
        <p className='text-sm text-slate-500 py-8 text-center'>
          Cargando objetos...
        </p>
      ): items.length === 0 ? (
        <EmptyState
          title={hasFilters ? 'Sin resultados' : 'Todavía no tenés objetos'}
          description={
            hasFilters
              ? 'No encontramos objetos con los filtros aplicados'
              : 'Agregá tus objetos para empezar a registrar préstamos.'
          }
          action={
            hasFilters ? (
              <Button variant='secondary' onClick={handleClearFilters}>
                Limpiar Filtros
              </Button>
            ) : (
              <Button onClick={handleOpenCreate}>
                  Crear primer objeto
              </Button>
            )
          }
        />
      ): (
        <div className='space-y-3'>
          {items.map((item) => <ItemCard key={item.id} item={item} onEdit={handleOpenEdit} onDelete={handleRequestDelete}/>)}
        </div>
      )
      }

      <Modal
        open={isFormOpen}
        title={editingItem ? 'Editar objeto' : 'Nuevo objeto'}
        onClose={handleCloseForm}
      >
        <ItemForm
          key={editingItem?.id ?? 'new'}
          initialValues={editingItem}
          submitLabel={editingItem ? 'Guardar cambios' : 'Crear objeto'}
          submitting={saving}
          error={formError}
          fieldErrors={fieldErrors}
          categorySuggestions={categories}
          onSubmit={handleSave}
          onCancel={handleCloseForm}
        />
      </Modal>

      <ConfirmDialog
        open={Boolean(deletingItem)}
        title="Eliminar objeto"
        description={`¿Seguro que querés eliminar "${deletingItem?.name}"?`}
        confirmLabel="Eliminar"
        loading={deleting}
        error={deleteError}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}