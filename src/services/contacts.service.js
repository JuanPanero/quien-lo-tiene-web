import api from "./api.js";

export async function getContactsRequest(search = '') {
    const trimmed = search.trim();
    const params = trimmed ? { search: trimmed } : undefined;
    const { data } = await api.get('/contacts', { params });
    return data;
}   

export async function createContactRequest({ name, email, phone }) {
    const { data } = await api.post('/contacts', { name, email, phone });
    return data;
}

export async function updateContactRequest(id, { name, email, phone }){
    const { data } = await api.patch(`/contacts/${id}`, { name, email, phone});
    return data;
}

export async function deleteContactRequest(id){
    await api.delete(`/contacts/${id}`);
    return
}