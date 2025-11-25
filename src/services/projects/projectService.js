import { API_URL, getAuthHeaders, handleResponse } from '../api'

export const projectService = {
    // get all projects
    async getAll() {
        const response = await fetch(`${API_URL}/projects`, {
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    },

    async create(title) {
        const response = await fetch(`${API_URL}/projects`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ title })
        });
        return handleResponse(response);
    },

    async delete(id) {
        const response = await fetch(`${API_URL}/projects/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    },

    async update(id, data) {
        const response = await fetch(`${API_URL}/projects/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(data)
        });
        return handleResponse(response);
    }
}