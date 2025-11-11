import { useNavigate } from "react-router";

const ProjectCard = ({ cardId, title, image, onDelete, linkTo, onAddTask, onToggleTask, onDeleteTask }) => {
    let navigate = useNavigate();

    const handleCardClick = (e) => {
        if (e.target.closest('button')) {
            return;
        }
        if (linkTo) {
            navigate(linkTo);
        }
    };

    return (
            <div
                className="apple-card bg-white hover:shadow-md transition-shadow duration-200 w-full border border-gray-200 flex flex-col h-full overflow-hidden cursor-pointer"
                onClick={handleCardClick}
            >
            <div className="w-full h-48 flex-shrink-0">
                {image ? (
                    <img src={image} alt="image_logo" className="w-full h-full object-cover"/>
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                )}
            </div>
            <div className="p-6 mt-auto">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-medium text-gray-900 flex-1">
                        {title}
                    </h3>
                    {/* {onDelete && ( */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete();
                            }}
                            className="text-gray-400 hover:text-red-500 transition-colors duration-200 rounded-apple-xs p-1 hover:bg-red-50 flex-shrink-0"
                            aria-label="Delete card"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        </button>
                    {/* // )} */}
                </div>
            </div>
        </div>
    );
}
export default ProjectCard;