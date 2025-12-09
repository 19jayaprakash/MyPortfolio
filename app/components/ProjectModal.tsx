"use client";
import React from "react";
import { Project } from "../data/portfolio";

interface ProjectModalProps {
    project: Project;
    onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={onClose}>
            <div
                className="bg-[#090909] border border-zinc-800 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-up"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Header Image */}
                <div className="relative w-full h-64 md:h-80 bg-zinc-900 group">
                    {/* Close Button Floating */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>

                    {project.imageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={project.imageUrl}
                            alt={project.title}
                            className="w-full h-full object-cover opacity-80"
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090909] to-transparent"></div>

                    <div className="absolute bottom-6 left-6 md:left-10 z-10">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">{project.title}</h2>
                        {/* Action Buttons in Header on Desktop */}
                        <div className="flex gap-4 mt-4">
                            <button className="flex items-center gap-2 bg-black border border-zinc-700 text-white px-4 py-2 rounded-lg hover:bg-zinc-800 transition text-sm font-medium">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                                GitHub
                            </button>
                            <button className="flex items-center gap-2 bg-[#ff4d00] text-white px-4 py-2 rounded-lg hover:bg-[#e64500] transition text-sm font-bold">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                Live Demo
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6 md:p-10">
                    {/* Left Main - Overview */}
                    <div className="md:col-span-2">
                        <h3 className="text-xl font-bold text-white mb-4">Overview</h3>
                        <p className="text-zinc-400 leading-relaxed mb-10">
                            {project.longDescription || project.description}
                        </p>

                        <h3 className="text-xl font-bold text-white mb-4">Key Features</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {project.keyFeatures?.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-3 text-zinc-300">
                                    <span className="text-[#ff4d00]">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Sidebar - Stack */}
                    <div className="md:col-span-1">
                        <div className="bg-[#111] border border-zinc-800 rounded-xl p-6">
                            <h3 className="text-lg font-bold text-white mb-6">Tech Stack Details</h3>
                            <ul className="space-y-4">
                                {project.technologies.map(tech => (
                                    <li key={tech} className="flex justify-between items-center text-sm border-b border-zinc-800 pb-3 last:border-0 last:pb-0">
                                        <span className="text-zinc-400">{tech}</span>
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#ff4d00] shadow-[0_0_8px_#ff4d00]"></div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectModal;
