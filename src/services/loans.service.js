import api from "./api.js";

export async function getLoansRequest({ status = ''} = {}){
    const params = {};
    const trimmedStatus = status.trim();

    if(trimmedStatus) params.status = trimmedStatus;

    const { data } = await api.get('/loans', { params });
    return data;
}

export async function getLoanByIdRequest(id){
    const { data } = await api.get(`/loans/${id}`);
    return data; 
}

export async function createLoanRequest({ item_id, contact_id, due_date, loan_date }){
    const payload = {
        item_id: Number(item_id),
        contact_id: Number(contact_id),
        due_date,
    }

    if(loan_date?.trim()) {
        payload.loan_date = loan_date.trim()
    }

    const { data } = await api.post('/loans', payload);

    return data;
}

export async function returnLoanRequest(id){
    const { data } = await api.patch(`/loans/${id}/return`);
    return data;
}