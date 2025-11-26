import { API_URL, getAuthHeaders, handleResponse } from '../api'

export const userService = {
    async updateProfile(userId, firstname, lastname) {
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({firstname, name: lastname})
        });
        return handleResponse(response);
    },

    async updateEmail(userId, email) {
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({email})
        });
        return handleResponse(response);
    }
}