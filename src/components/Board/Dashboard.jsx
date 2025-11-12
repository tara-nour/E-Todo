import { useState } from 'react';
import ProjectCard from "../Card/ProjectCard";
import AddButton from "../Buttons/AddButton"

const Dashboard = () => {
    const [projects, setProjects] = useState([
        { id: 1, title: "Projet n°1", image: "./placeholder.png", linkTo: "/board" },
        { id: 2, title: "Projet n°1", image: "./trellux.png" },
        { id: 3, title: "Projet n°1", image: "./placeholder.png" },
        { id: 4, title: "Projet n°1" },
        { id: 5, title: "Projet n°1" },
        { id: 6, title: "Projet n°1" },
        { id: 7, title: "Projet n°1" },
        { id: 8, title: "Projet n°1" },
        { id: 9, title: "Projet n°1" },
        { id: 10, title: "Projet n°1" },
        { id: 11, title: "Projet n°1" },
        { id: 12, title: "Projet n°1" }
    ]);

    const handleDeleteProject = (id) => {
        setProjects(projects.filter(project => project.id !== id));
    };

    return (
        <section id = "dashboard" className = "min-h-screen py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 bg-gradient-to-b from-gray-50 to-white">
            <div className = "max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-6 md:mb-8">
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">Your projects</h1>
                    <div className="scale-75 origin-right transition-transform hover:scale-[0.78] duration-200">
                        <AddButton>Add</AddButton>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 pb-2">
                    {projects.map(project => (
                        <ProjectCard
                            key={project.id}
                            title={project.title}
                            image={project.image}
                            linkTo={project.linkTo}
                            onDelete={() => handleDeleteProject(project.id)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Dashboard;