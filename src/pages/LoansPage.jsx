import { useEffect, useState } from 'react';
import { LoanForm } from '../components/loans/LoanForm.jsx';
import { LoanCard } from '../components/loans/LoanCard.jsx'
import { Alert } from '../components/ui/Alert.jsx';
import { Button } from '../components/ui/Button.jsx';
import { ConfirmDialog } from '../components/ui/ConfirmDialog.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { 
  getLoansRequest,
  createLoanRequest,
  returnLoanRequest,
} from '../services/loans.service.js'
import { getItemsRequest } from '../services/items.service.js';
import { getContactsRequest } from '../services/contacts.service.js';
import { parseApiError } from '../utils/apiError.js';

const STATUS_FILTERS = [
  { value: '', label: 'Todos' },
  { value: 'active', label: 'Activos' },
  { value: 'overdue', label: 'Vencidos' },
  { value: 'returned', label: 'Devueltos' },
];

export function LoansPage() {

  const [items, setItems] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [unavailableItemIds, setUnavailableItemIds] = useState(() => new Set());
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  // Estado del modal de crear / editar
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // Estado del diálogo de devolver
  const [returningLoan, setReturningLoan] = useState(null);
  const [returning, setReturning] = useState(false);
  const [returnError, setReturnError] = useState('')

  const [reloadKey, setReloadKey] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState('');

  useEffect(() => {
    let cancelled = false;

    getLoansRequest({ status: selectedStatus })
      .then((data) => {
        if (!cancelled) {
          setLoans(data);
          setLoadError('');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const { message } = parseApiError(err, 'No se pudieron cargar los préstamos');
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
  }, [selectedStatus, reloadKey]);
      
  useEffect (() =>{
    let cancelled = false;

    Promise.all([getItemsRequest(), getContactsRequest(), getLoansRequest()])
    .then(([itemsData, contactsData, allLoans]) =>{
      if(!cancelled) {
        setItems(itemsData);
        setContacts(contactsData);
        setUnavailableItemIds(
          new Set(
            allLoans
              .filter((loan) => loan.status !== 'returned')
              .map((loan) => loan.item_id)
          )
        )
      }
    })
    .catch(() => {

    });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);  

  function handleOpenCreate() {
    setFormError('');
    setFieldErrors({});
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    if (saving) return;
    setIsFormOpen(false);
    setFormError('');
    setFieldErrors({});
  }

  async function handleSave(formData){
    setSaving(true);
    setFormError('');
    setFieldErrors({});

    try {
      await createLoanRequest(formData);
      setIsFormOpen(false);
      setReloadKey((k) => k + 1)
    } catch (err) {
      const parsed = parseApiError(err, 'No se pudo guardar el préstamo');
      setFormError(parsed.message);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setSaving(false)
    }
  }

  function handleRequestReturn(loan) {
    setReturnError('');
    setReturningLoan(loan);
  }
  
  function handleCancelReturn() {
    if (returning) return;
    setReturningLoan(null);
    setReturnError('');
  }
    
  async function handleConfirmReturn() {
    if(!returningLoan) return;
    setReturning(true);
    setReturnError('');

    try {
      await returnLoanRequest(returningLoan.id);
      setReturningLoan(null);
      setReloadKey((k) => k + 1)
    } catch (err) {
      const { message }  = parseApiError(err, 'No se pudo devolver el préstamo');
      setReturnError(message);
    } finally {
      setReturning(false);
    }
  }


  function getChipClass(isActive) {
    return `px-3 py-1 rounded-full text-sm font-medium shrink-0 transition-colors cursor-pointer ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
    }`;
  }

  const hasFilters = Boolean(selectedStatus);

  function handleClearFilters() {
    setSelectedStatus('');
  }
  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between gap-3'>
        <h1 className='text-2xl font-bold text-slate-900'>Mis préstamos</h1>
        <Button onClick={handleOpenCreate}>+ Nuevo Préstamo</Button>
      </div>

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

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {STATUS_FILTERS.map((filter) => (
          <button
            key={filter.value || 'all'}
            type="button"
            aria-pressed={selectedStatus === filter.value}
            onClick={() => setSelectedStatus(filter.value)}
            className={getChipClass(selectedStatus === filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className='text-sm text-slate-500 py-8 text-center'>
          Cargando préstamos...
        </p>
      ): loans.length === 0 ? (
        <EmptyState
          title={hasFilters ? 'Sin resultados' : 'Todavía no tenés préstamos'}
          description={
            hasFilters
              ? 'No encontramos préstamos con los filtros aplicados'
              : 'Empezá a registrar préstamos.'
          }
          action={
            hasFilters ? (
              <Button variant='secondary' onClick={handleClearFilters}>
                Limpiar Filtros
              </Button>
            ) : (
              <Button onClick={handleOpenCreate}>
                  Crear primer préstamo
              </Button>
            )
          }
        />
      ): (
        <div className='space-y-3'>
          {loans.map((loan) => <LoanCard key={loan.id} loan={loan} onReturn={handleRequestReturn}/>)}
        </div>
      )
      }

      <Modal
        open={isFormOpen}
        title={'Nuevo préstamo'}
        onClose={handleCloseForm}
      >
        <LoanForm
          key={'new'}
          items={items}
          contacts={contacts}
          unavailableItemIds={unavailableItemIds}
          submitLabel={'Crear préstamo'}
          submitting={saving}
          error={formError}
          fieldErrors={fieldErrors}
          onSubmit={handleSave}
          onCancel={handleCloseForm}
        />
      </Modal>

       <ConfirmDialog
          open={Boolean(returningLoan)}
          title="Marcar como devuelto"
          description={`¿Confirmás que "${returningLoan?.item?.name}" fue devuelto por ${returningLoan?.contact?.name}?`}
          confirmLabel="Confirmar devolución"
          confirmVariant="primary"
          loading={returning}
          error={returnError}
          onConfirm={handleConfirmReturn}
          onCancel={handleCancelReturn}
        />
    </div>
  );
}