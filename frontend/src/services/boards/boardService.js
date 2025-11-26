import { API_URL, getAuthHeaders, handleResponse } from '../api';

export const boardService = {

    // get boards of a project with their tasks
    async getByProject(projectId) {
        const url = `${API_URL}/boards/project/${projectId}`;
        const response = await fetch(url, {
            method: "GET",
            headers: getAuthHeaders(),
        });
         
        const data = await handleResponse(response);
        return data;
    },

    async create(projectId, boardData) {
        const bodyData = {
            project_id: projectId,
            title: boardData.title,
            position: boardData.position
        };

        const response = await fetch(`${API_URL}/boards`, {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(bodyData),
        });
        return handleResponse(response);
    },

    async update(boardId, boardData) {
        const response = await fetch(`${API_URL}/boards/${boardId}`, {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify(boardData),
        });
        return handleResponse(response);
    },

    async delete(boardId) {
        const response = await fetch(`${API_URL}/boards/${boardId}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        return handleResponse(response);
    },
};
