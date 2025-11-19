import React, { useState } from 'react';
import Card from '../../Card/Card'
import Add from "../../Card/Add"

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
        <section id = "board" className = "min-h-screen py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-gray-50">
            <div className = "max-w-7xl mx-auto">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight mb-8 sm:mb-10 md:mb-12">Board Demo</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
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