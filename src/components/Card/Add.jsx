import React, { useState } from "react";

const Add = ({ title, onAdd }) => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [cardTitle, setCardTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (cardTitle.trim()) {
            onAdd({
                title: cardTitle
            });
            setCardTitle("");
            setIsFormOpen(false);
        }
    };

    const handleCancel = () => {
        setCardTitle("");
        setIsFormOpen(false);
    };

    if (isFormOpen) {
        return (
            <div className="apple-card bg-white p-5 w-full border-2 border-gray-300 flex flex-col min-h-[200px]">
                <form onSubmit={handleSubmit} className="flex flex-col h-full">
                    <input
                        type="text"
                        placeholder="Titre de la carte"
                        value={cardTitle}
                        onChange={(e) => setCardTitle(e.target.value)}
                        className="apple-input w-full mb-4 px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                    />
                    <div className="flex gap-2 mt-auto">
                        <button
                            type="submit"
                            className="apple-button flex-1 bg-blue-600 text-white py-2 px-3 text-sm hover:bg-blue-700 transition-colors"
                        >
                            Ajouter
                        </button>
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="apple-button flex-1 bg-gray-200 text-gray-700 py-2 px-3 text-sm hover:bg-gray-300 transition-colors"
                        >
                            Annuler
                        </button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div
            onClick={() => setIsFormOpen(true)}
            className="apple-card bg-white border-2 border-dashed border-gray-300 p-5 hover:shadow-lg hover:border-blue-400 transition-all duration-200 w-full cursor-pointer flex items-center justify-center min-h-[200px]"
        >
            <div className="flex items-center gap-3">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-50 text-blue-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                </div>
                <h3 className="text-sm font-medium text-gray-700">
                    {title || "Ajouter une carte"}
                </h3>
            </div>
        </div>
    );
};

export default Add;