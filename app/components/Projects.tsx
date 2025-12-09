"use client";
import React, { useState } from "react";
import { portfolioData, Project } from "../data/portfolio";
import ProjectModal from "./ProjectModal";
import Link from "next/link";

interface ProjectsProps {
    limit?: number;
}

const Projects = ({ limit }: ProjectsProps) => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const displayedProjects = limit ? portfolioData.projects.slice(0, limit) : portfolioData.projects;

    return (
        <section id="projects" className="py-24 bg-black">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-zinc-800 pb-6">
                    <div>
                        <h2 className="text-4xl font-bold text-white mb-2">Featured Projects</h2>
                        <div className="w-20 h-1 bg-primary mt-2 rounded-full"></div>
                    </div>

                    {limit && (
                        <Link href="/projects" className="hidden md:flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white px-6 py-2 rounded-lg hover:bg-zinc-800 transition-colors text-sm font-medium">
                            View All Projects
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        </Link>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
                    {displayedProjects.map((project) => (
                        <div
                            key={project.id}
                            className="bg-[#050505] border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-600 transition-all duration-300 flex flex-col group"
                        >
                            {/* Image Top */}
                            <div className="h-48 bg-zinc-900 relative overflow-hidden group-hover:opacity-90 transition-opacity cursor-pointer" onClick={() => setSelectedProject(project)}>
                                {project.imageUrl ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-600">No Image</div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-zinc-400 text-sm mb-4 line-clamp-2 h-10">{project.description}</p>

                                {/* Tech Pills */}
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.technologies.slice(0, 3).map((tech, i) => (
                                        <span key={i} className="px-2 py-1 bg-[#151515] border border-zinc-800 text-zinc-400 text-xs rounded font-medium">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Actions Footer */}
                                <div className="mt-auto flex gap-4 pt-4">
                                    {/* Code Button (Ghost) */}
                                    <button className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm font-medium transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                                        Code
                                    </button>

                                    {/* Demo Button (Accent) */}
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="ml-auto w-full max-w-[120px] flex items-center justify-center gap-2 bg-[#422006] text-[#f59e0b] border border-[#d97706]/30 hover:bg-[#d97706] hover:text-black px-4 py-2 rounded-lg text-sm font-medium transition-all"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                        Demo
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {limit && (
                    <div className="mt-8 text-center md:hidden">
                        <Link href="/projects" className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white px-6 py-3 rounded-lg hover:bg-zinc-800 transition-colors text-sm font-medium w-full justify-center">
                            View All Projects
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        </Link>
                    </div>
                )}

                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </div>
        </section>
    );
};

export default Projects;
