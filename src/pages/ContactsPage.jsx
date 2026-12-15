import { useEffect, useState } from 'react';
import { ContactCard } from '../components/contacts/ContactCard.jsx';
import { ContactForm } from '../components/contacts/ContactForm.jsx';
import { Alert } from '../components/ui/Alert.jsx';
import { Button } from '../components/ui/Button.jsx';
import { ConfirmDialog } from '../components/ui/ConfirmDialog.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { SearchInput } from '../components/ui/SearchInput.jsx';
import { useDebouncedValue } from '../hooks/useDebouncedValue.js';
import {
  createContactRequest,
  deleteContactRequest,
  getContactsRequest,
  updateContactRequest,
} from '../services/contacts.service.js';
import { parseApiError } from '../utils/apiError.js';

export function ContactsPage() {

  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 300);

  // Estado del modal de crear / editar
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // Estado del diálogo de eliminar
  const [deletingContact, setDeletingContact] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getContactsRequest(debouncedSearch)
      .then((data) => {
        if (!cancelled) {
          setContacts(data);
          setLoadError('');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const { message } = parseApiError(err, 'No se pudieron cargar los contactos');
          setLoadError(message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, reloadKey]);

  function handleOpenCreate() {
    setEditingContact(null);
    setFormError('');
    setFieldErrors({});
    setIsFormOpen(true);
  }

  function handleOpenEdit(contact) {
    setEditingContact(contact);
    setFormError('');
    setFieldErrors({});
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    if (saving) return;
    setIsFormOpen(false);
    setEditingContact(null);
    setFormError('');
    setFieldErrors({});
  }

  async function handleSave(formData){
    setSaving(true);
    setFormError('');
    setFieldErrors({});

    try {
      if(editingContact){
        await updateContactRequest(editingContact.id, formData);
      } else {
        await createContactRequest(formData);
      }
      setIsFormOpen(false);
      setEditingContact(null);
      setReloadKey((k) => k + 1)
    } catch (err) {
      const parsed = parseApiError(err, 'No se pudo guardar el contacto');
      setFormError(parsed.message);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setSaving(false)
    }
  }

  function handleRequestDelete(contact) {
    setDeleteError('');
    setDeletingContact(contact);
  }

  function handleCancelDelete() {
    if (deleting) return;
    setDeletingContact(null);
    setDeleteError('');
  }
  
  async function handleConfirmDelete() {
    if(!deletingContact) return;
    setDeleting(true);
    setDeleteError('');

    try {
      await deleteContactRequest(deletingContact.id);
      setDeletingContact(null);
      setReloadKey((k) => k + 1)
    } catch (err) {
      const { message }  = parseApiError(err, 'No se pudo eliminar el contacto');
      setDeleteError(message);
    } finally {
      setDeleting(false);
    }
  }

  const isSearching = Boolean(debouncedSearch.trim());

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between gap-3'>
        <h1 className='text-2xl font-bold text-slate-900'>Contactos</h1>
        <Button onClick={handleOpenCreate}>+ Nuevo Contacto</Button>
      </div>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder='Buscar por nombre, email o teléfono...'
        ariaLabel='Buscar contactos'
      />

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
          Cargando contactos...
        </p>
      ): contacts.length === 0 ? (
        <EmptyState
          title={isSearching ? 'Sin resultados' : 'Todavía no tenés contactos'}
          description={
            isSearching
              ? `No encontramos contactos que coincidan con "${debouncedSearch}".`
              : 'Agregá a tus amigos o familiares para empezar a registrar préstamos.'
          }
          action={
            !isSearching && (
              <Button onClick={handleOpenCreate}>
                Crear primer contacto
              </Button>
            )
          }
        />
      ): (
        <div className='space-y-3'>
          {contacts.map((contact) => <ContactCard key={contact.id} contact={contact} onEdit={handleOpenEdit} onDelete={handleRequestDelete}/>)}
        </div>
      )
      }

      <Modal
        open={isFormOpen}
        title={editingContact ? 'Editar contacto' : 'Nuevo contacto'}
        onClose={handleCloseForm}
      >
        <ContactForm
          key={editingContact?.id ?? 'new'}
          initialValues={editingContact}
          submitLabel={editingContact ? 'Guardar cambios' : 'Crear contacto'}
          submitting={saving}
          error={formError}
          fieldErrors={fieldErrors}
          onSubmit={handleSave}
          onCancel={handleCloseForm}
        />

      </Modal>

      <ConfirmDialog
        open={Boolean(deletingContact)}
        title="Eliminar contacto"
        description={`¿Seguro que querés eliminar a "${deletingContact?.name}"?`}
        confirmLabel="Eliminar"
        loading={deleting}
        error={deleteError}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
    }