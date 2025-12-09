"use client";
import React from "react";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";
import { portfolioData } from "../data/portfolio";

export default function AboutPage() {
    const { resume } = portfolioData;

    return (
        <main className="min-h-screen bg-black font-sans">
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-6 max-w-5xl">
                {/* Header */}
                <div className="mb-20">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        More Than Just Clean <br />
                        <span className="text-zinc-500">Code.</span>
                        <span className="text-primary"> {portfolioData.hero.name}</span>
                    </h1>
                    <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed">
                        Based in {portfolioData.hero.stats.find(s => s.label === "Location")?.value || "Bengaluru, India"}.
                        I am a Full Stack Developer with a strong foundation in frontend technologies and backend architecture.
                        I specialize in building scalable applications using the MERN stack and modern UI libraries.
                    </p>

                    <div className="flex gap-4 mt-8">
                        {/* <button className="bg-primary hover:bg-orange-700 text-white px-8 py-3 rounded-full font-bold transition-all">Download CV</button> */}
                        <a href="/contact" className="border border-white/10 text-white px-8 py-3 rounded-full font-bold hover:bg-white/5 transition-all">Let's Talk</a>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-white/5 mb-20">
                    <div className="text-center">
                        <span className="block text-4xl font-bold text-white mb-1">2+</span>
                        <span className="text-xs tracking-widest text-zinc-500 uppercase">Years Experience</span>
                    </div>
                    <div className="text-center">
                        <span className="block text-4xl font-bold text-white mb-1">7+</span>
                        <span className="text-xs tracking-widest text-zinc-500 uppercase">Projects Completed</span>
                    </div>
                    <div className="text-center">
                        <span className="block text-4xl font-bold text-white mb-1">CGPA 7.78</span>
                        <span className="text-xs tracking-widest text-zinc-500 uppercase">B.Tech IT</span>
                    </div>
                    <div className="text-center">
                        <span className="block text-4xl font-bold text-white mb-1">100%</span>
                        <span className="text-xs tracking-widest text-zinc-500 uppercase">Commitment</span>
                    </div>
                </div>

                {/* Work Experience */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold text-white mb-10">Work Experience</h2>
                    <div className="space-y-12 border-l border-zinc-800 ml-3 pl-8 relative">
                        {resume.experience.map((item) => (
                            <div key={item.id} className="relative">
                                <div className="absolute -left-[38px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-black box-content shadow-[0_0_0_1px_#333]"></div>
                                <span className="text-primary text-sm font-bold tracking-widest uppercase mb-1 block">{item.period}</span>
                                <h3 className="text-2xl font-bold text-white mb-1">{item.role}</h3>
                                <p className="text-zinc-500 mb-4">{item.company}</p>
                                <ul className="list-disc list-inside text-zinc-400 space-y-1">
                                    <li>Built scalable and responsive UI using Next.js.</li>
                                    <li>Enhanced UX with Framer Motion.</li>
                                    <li>Collaborated with teams through Git & PR reviews.</li>
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Education */}
                <div>
                    <h2 className="text-3xl font-bold text-white mb-10">Education</h2>
                    <div className="p-8 bg-zinc-900/30 border border-zinc-800 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-1">B.Tech Information Technology</h3>
                            <p className="text-zinc-400">Dr.N.G.P. Institute of Technology</p>
                            <p className="text-zinc-500 text-sm mt-2">CGPA: 7.78</p>
                        </div>
                        <span className="text-primary font-bold">2020 - 2024</span>
                    </div>
                </div>

            </div>
            <Contact />
        </main>
    );
}
