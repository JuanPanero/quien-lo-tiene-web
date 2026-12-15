export function parseApiError(err, fallbackMessage = 'Ocurrió un error inesperado') {
    const data = err?.response?.data
    if(!data) {
        return {
            message: 'No se pudo conectar con el servidor. Verificá tu conexión',
            code: 'NETWORK_ERROR',
            fieldErrors: {},
        };
    }

    const fieldErrors = {};
    if (Array.isArray(data.details)) {
        for (const detail of data.details) {
            if (detail.field && !fieldErrors[detail.field]) {
                fieldErrors[detail.field] = detail.message;
            }
        }
    }

    return {
        message: data.error || fallbackMessage,
        code: data.code || null,
        fieldErrors,
    }
}