// services/tasks/taskService.js

import { API_URL, getAuthHeaders, handleResponse } from '../api';

export const taskService = {

    // Récupérer les tâches d'un projet
    async getByProject(projectId) {
        const url = `${API_URL}/todos/project/${projectId}`; // <--- correspond à votre route backend
        const response = await fetch(url, {
        method: "GET",
        headers: getAuthHeaders(),
        });

    const data = await handleResponse(response); // data = { success, todos, project }
    // Retourner seulement le tableau de todos attendu par Taskboard
    return data.todos || [];
  },
    // Récupérer toutes les tâches d'un utilisateur
    async getByUser(userId) {
        const response = await fetch(`${API_URL}/users/getUserTasks/${userId}`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        return handleResponse(response);
    },

    // Créer une tâche
    async create(projectId, taskData) {
        const response = await fetch(`${API_URL}/todos`, {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify({
                ...taskData,
                project_id: projectId,
            }),
        });
        return handleResponse(response);
    },

    // Mettre à jour une tâche
    async update(taskId, taskData) {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify(taskData),
        });
        return handleResponse(response);
    },

    // Supprimer une tâche
    async delete(taskId) {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        return handleResponse(response);
    },
};
