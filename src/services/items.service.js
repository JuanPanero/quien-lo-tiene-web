import api from "./api.js";

export async function getItemsRequest({search = '', category = ''} = {}) {
    const params = {}
    const trimmedSearch = search.trim();
    const trimmedCategory = category.trim();

    if (trimmedSearch) params.search = trimmedSearch;
    if (trimmedCategory) params.category = trimmedCategory;

    const { data } = await api.get('/items', { params });
    return data;
}

export async function createItemRequest({ name, category, notes }){
    const { data } = await api.post('/items', { name, category, notes});
    return data;
}

export async function updateItemRequest(id, { name, category, notes}) {
    const { data } = await api.patch(`/items/${id}`, { name, category, notes});
    return data;
}

export async function deleteItemRequest(id) {
    await api.delete(`/items/${id}`);
    return;
}