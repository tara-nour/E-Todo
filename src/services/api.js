export const API_URL = 'http://localhost:3000/api'

export const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

export const handleResponse = async (response) => {
    if(!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || error.error || 'Req failed');
    }
    return response.json();
}