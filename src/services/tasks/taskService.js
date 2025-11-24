import { API_URL, getAuthHeaders, handleResponse } from '../api';

export const taskService = {

    // get task of a project
    async getByProject(projectId) {
        const url = `${API_URL}/todos/project/${projectId}`;
        const response = await fetch(url, {
            method: "GET",
            headers: getAuthHeaders(),
        });

        const data = await handleResponse(response);
        // Return both todos and project info
        return data;
    },
    
    // getUserTasks
    async getByUser(userId) {
        const response = await fetch(`${API_URL}/users/getUserTasks/${userId}`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        return handleResponse(response);
    },

    // createTask
    async create(projectId, taskData) {
        const bodyData = Object.assign({}, taskData, { project_id: projectId });
        // console.log(bodyData);
        const response = await fetch(`${API_URL}/todos`, {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(bodyData),
        });
        return handleResponse(response);
    },

    // updateTask
    async update(taskId, taskData) {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify(taskData),
        });
        return handleResponse(response);
    },

    // deleteTask
    async delete(taskId) {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        return handleResponse(response);
    },
};
