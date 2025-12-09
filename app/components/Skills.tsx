import React from "react";
import { portfolioData } from "../data/portfolio";

const Skills = () => {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center text-white mb-16">
                    My Skills
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {portfolioData.skills?.map((skill) => (
                        <div key={skill.name} className="bg-zinc-900/40 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 border border-white/5 hover:border-primary/50 hover:bg-zinc-800 transition-all group">
                            {/* Placeholder Icon */}
                            <div className="w-16 h-16 bg-zinc-800 rounded-xl flex items-center justify-center text-2xl group-hover:bg-primary group-hover:text-white transition-colors text-zinc-500">
                                {/* Just using first letter as icon/logo placeholder */}
                                {skill.name[0]}
                            </div>

                            <span className="text-zinc-400 font-medium group-hover:text-white transition-colors">{skill.percentage}%</span>
                            <span className="text-primary font-bold">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
