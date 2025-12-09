"use client";
import React, { useState } from "react";
import { portfolioData, ServiceItem } from "../data/portfolio";

const Services = () => {
    const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

    return (
        <section id="services" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-white mb-2 text-center">
                    My Quality Services
                </h2>
                <p className="text-center text-zinc-400 mb-16 max-w-2xl mx-auto">
                    We put your ideas and thus your wishes in the form of a unique web project that inspires you and you customers.
                </p>

                <div className="max-w-4xl mx-auto space-y-4">
                    {portfolioData.services.map((service: ServiceItem, index) => {
                        const isHovered = hoveredIndex === service.id;
                        return (
                            <div
                                key={service.id}
                                onMouseEnter={() => setHoveredIndex(service.id)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                className={`group relative p-8 rounded-xl border border-white/5 transition-all duration-300 cursor-pointer overflow-hidden
                            ${isHovered ? 'bg-gradient-to-r from-primary via-secondary to-background border-primary/50' : 'bg-zinc-900/30 hover:bg-zinc-900/50'}
                        `}
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                                    <div className="flex items-center gap-6">
                                        <span className={`text-xl font-bold ${isHovered ? 'text-white' : 'text-primary'}`}>0{index + 1}</span>
                                        <h3 className={`text-2xl font-bold ${isHovered ? 'text-white' : 'text-zinc-200'}`}>
                                            {service.title}
                                        </h3>
                                    </div>

                                    <p className={`text-sm md:max-w-md transition-opacity duration-300 ${isHovered ? 'text-zinc-100' : 'text-zinc-500 line-clamp-1'}`}>
                                        {service.description}
                                    </p>

                                    <div className={`transform transition-transform duration-300 ${isHovered ? '-rotate-45' : ''}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={isHovered ? "text-white" : "text-primary"}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;
