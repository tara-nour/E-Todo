import React, { useState } from 'react';
import Card from '../Card/Card'
import Add from "../Card/Add"

const Board = () => {
    const [cards, setCards] = useState([
        {
            id: 1,
            title: "Terminer le projet",
            tasks: [
                { id: 1, text: "Créer les composants", completed: false },
                { id: 2, text: "Ajouter le styling", completed: true }
            ]
        },
        {
            id: 2,
            title: "Faire les courses",
            tasks: [
                { id: 1, text: "Acheter du pain", completed: false },
                { id: 2, text: "Acheter du lait", completed: false }
            ]
        },
        {
            id: 3,
            title: "Étudier React",
            tasks: [
                { id: 1, text: "Apprendre React Router", completed: false }
            ]
        }
    ]);

    const handleDelete = (id) => {
        setCards(cards.filter(card => card.id !== id));
    };

    const addCard = (cardData) => {
        const newCard = {
            id: Date.now(),
            title: cardData.title,
            tasks: []
        };
        setCards([...cards, newCard]);
    };

    const addTask = (cardId, taskText) => {
        setCards(cards.map(card => {
            if (card.id === cardId) {
                const newTask = {
                    id: Date.now(),
                    text: taskText,
                    completed: false
                };
                return { ...card, tasks: [...card.tasks, newTask] };
            }
            return card;
        }));
    };

    const toggleTask = (cardId, taskId) => {
        setCards(cards.map(card => {
            if (card.id === cardId) {
                return {
                    ...card,
                    tasks: card.tasks.map(task =>
                        task.id === taskId ? { ...task, completed: !task.completed } : task
                    )
                };
            }
            return card;
        }));
    };

    const deleteTask = (cardId, taskId) => {
        setCards(cards.map(card => {
            if (card.id === cardId) {
                return {
                    ...card,
                    tasks: card.tasks.filter(task => task.id !== taskId)
                };
            }
            return card;
        }));
    };

    return (
        <section id = "board" className = "min-h-screen p-64 bg-gray-50">
            <div className = "max-w-7xl mx-auto -my-40 px-6">
                <div className="flex gap-4 pb-2 items-start">
                    {cards.map(card => (
                        <Card
                            key={card.id}
                            cardId={card.id}
                            title={card.title}
                            tasks={card.tasks}
                            onDelete={() => handleDelete(card.id)}
                            onAddTask={addTask}
                            onToggleTask={toggleTask}
                            onDeleteTask={deleteTask}
                        />
                    ))}
                    <Add title = "Ajouter une nouvelle carte" onAdd = {addCard} />
                </div>
            </div>
        </section>
    );
};

export default Board;
