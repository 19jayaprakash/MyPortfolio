"use client";
import React from "react";

// Using Devicon CDN for original logos
const skills = [
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" }, // Next.js is often white, might need background or invert
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" }, // Express is white text usually
    { name: "GraphQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
    { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
];

const TechStack = () => {
    return (
        <section className="py-24 bg-black overflow-hidden relative">
            <div className="container mx-auto px-6 mb-12 text-center">
                <span className="text-primary font-bold tracking-wider uppercase">Powering Digital Excellence</span>
                <h2 className="text-4xl font-bold text-white mt-2">My Tech Stack</h2>
            </div>

            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex gap-12 py-4">
                    {[...skills, ...skills].map((skill, index) => (
                        <div key={index} className="flex flex-col items-center gap-4 group/item cursor-pointer min-w-[100px]">
                            <div className="w-20 h-20 bg-zinc-900/50 rounded-2xl flex items-center justify-center p-4 border border-zinc-800 group-hover/item:border-primary/50 group-hover/item:bg-zinc-800 transition-all">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={skill.icon} alt={skill.name} className="w-full h-full object-contain filter grayscale group-hover/item:grayscale-0 transition-all duration-300" />
                            </div>
                            <span className="text-zinc-500 font-medium group-hover/item:text-white transition-colors">{skill.name}</span>
                        </div>
                    ))}
                </div>

                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-12 py-4">
                    {[...skills, ...skills].map((skill, index) => (
                        <div key={`dup-${index}`} className="flex flex-col items-center gap-4 group/item cursor-pointer min-w-[100px]">
                            <div className="w-20 h-20 bg-zinc-900/50 rounded-2xl flex items-center justify-center p-4 border border-zinc-800 group-hover/item:border-primary/50 group-hover/item:bg-zinc-800 transition-all">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={skill.icon} alt={skill.name} className="w-full h-full object-contain filter grayscale group-hover/item:grayscale-0 transition-all duration-300" />
                            </div>
                            <span className="text-zinc-500 font-medium group-hover/item:text-white transition-colors">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
