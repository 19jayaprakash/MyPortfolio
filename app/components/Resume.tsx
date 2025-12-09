import React from "react";
import { portfolioData } from "../data/portfolio";

const Resume = () => {
    const { experience, education } = portfolioData.resume;

    return (
        <section id="resume" className="py-24 bg-black relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Experience Column */}
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
                            <span className="text-primary text-4xl">👑</span> My Experience
                        </h3>
                        <div className="space-y-6">
                            {experience.map(item => (
                                <div key={item.id} className="group p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-800 transition-colors border border-white/5 hover:border-primary/30">
                                    <span className="text-primary font-bold text-sm mb-2 block">{item.period}</span>
                                    <h4 className="text-xl font-bold text-white uppercase mb-1">{item.role}</h4>
                                    <p className="text-zinc-500 text-sm">{item.company}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education Column */}
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
                            <span className="text-primary text-4xl">🎓</span> My Education
                        </h3>
                        <div className="space-y-6">
                            {education.map(item => (
                                <div key={item.id} className="group p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-800 transition-colors border border-white/5 hover:border-primary/30">
                                    <span className="text-primary font-bold text-sm mb-2 block">{item.year}</span>
                                    <h4 className="text-xl font-bold text-white uppercase mb-1">{item.degree}</h4>
                                    <p className="text-zinc-500 text-sm">{item.institution}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Resume;
