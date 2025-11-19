import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "../../Card/Card";
import Add from "../../Card/Add";
import { taskService } from "../../../services/tasks/taskService";

const Taskboard = () => {
    const { projectId } = useParams();
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const handleAddTask = async (cardId, taskText) => {
        try {
            
            const newTask = await taskService.create({
                task: taskText,
                projectId
            });
            console.log("Tâche créée :", newTask);

            
            setCards(prevCards =>
                prevCards.map(card => {
                    if (card.id === cardId) {
                        return {
                            ...card,
                            tasks: [
                                ...card.tasks,
                                { id: newTask.id, text: newTask.task, completed: false }
                            ]
                        };
                    }
                    return card;
                    
                })
            );
        } catch (err) {
            console.error("Erreur ajout tâche :", err);
        }
        
    };

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                setLoading(true);

                const tasks = await taskService.getByProject(projectId);
                setCards([
                    {
                        id: 1,
                        title: "Tâches du projet " + projectId,
                        tasks: tasks.map(task => ({
                            id: task.id,
                            text: task.task,
                            completed: task.completed === 1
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
            <section className="min-h-screen flex items-center justify-center">
                <p>Chargement des tâches…</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="min-h-screen flex items-center justify-center">
                <p className="text-red-600">{error}</p>
            </section>
        );
    }

    return (
        <section className="min-h-screen py-16 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-semibold mb-8">
                    Projet #{projectId} — Tâches
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cards.map(card => (
                        <Card
                            key={card.id}
                            cardId={card.id}
                            title={card.title}
                            tasks={card.tasks}
                            onAddTask={handleAddTask}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Taskboard;
