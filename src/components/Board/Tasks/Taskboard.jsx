import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "../../Card/TaskCard";
import Add from "../../Card/Add";
import { taskService } from "../../../services/tasks/taskService";

const Taskboard = () => {
    const { projectId } = useParams();
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [projectName, setProjectName] = useState("");

    const handleAddTask = async (cardId, taskText) => {
        try {
            
            const newTask = await taskService.create(projectId, {
                title: taskText,
                dueTime: new Date().toISOString().slice(0, 19).replace('T', ' ')
            });
            // console.log(newTask);
            setCards(prevCards =>
                prevCards.map(card => {
                    if (card.id === cardId) {
                        return {
                            ...card,
                            tasks: [
                                ...card.tasks,
                                { id: newTask.todoId, text: taskText, completed: false }
                            ]
                        };
                    }
                    return card;
                    
                })
            );
        } catch (err) {
            console.error("[!] Erreur ajout tâche :", err);
        }
    };

    const handleDeleteTask = async(cardId, taskText) => {
        try {
            const task = await taskService.getByProject(projectId);


        } catch (err) {
            console.error("[!] Erreur substraction tache: ", err);
        }
    };
    
    useEffect(() => {
        const fetchTasks = async () => {
            try {
                setLoading(true);
                const result = await taskService.getByProject(projectId);
                const fetchedProjectName = result.project?.title || `Projet #${projectId}`;

                setProjectName(fetchedProjectName);
                setCards([
                    {
                        id: 1,
                        title: "Tâches du projet " + fetchedProjectName,
                        tasks: result.todos.map(task => ({
                            id: task.id,
                            text: task.title,
                            completed: task.status === 'completed'
                        }))
                    }
                ]);
            } catch (err) {
                console.error(err);
                setError("Impossible de charger les tâches du projet.");
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, [projectId]);

    if (loading) {
        return (
            <section className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-neutral-900">
                <p className="text-gray-700 dark:text-neutral-300">Chargement des tâches…</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-neutral-900">
                <p className="text-red-600 dark:text-red-400">{error}</p>
            </section>
        );
    }

    return (
        <section className="min-h-screen py-16 px-4 bg-gray-50 dark:bg-neutral-900">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-semibold mb-8 dark:text-neutral-50">
                    Projet '{projectName}' — Tâches
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cards.map(card => (
                        <Card
                            key={card.id}
                            cardId={card.id}
                            title={card.title}
                            tasks={card.tasks}
                            onAddTask={handleAddTask}
                            onDeleteTask={handleDeleteTask}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Taskboard;
