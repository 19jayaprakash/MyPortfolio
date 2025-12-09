"use client";
import React from "react";
import Link from "next/link";
import { portfolioData } from "../data/portfolio";

const Contact = () => {
    return (
        <section id="contact" className="py-32 bg-background border-t border-white/5">
            <div className="container mx-auto px-6 text-center max-w-4xl">
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                    Ready to build something amazing?
                </h2>
                <p className="text-xl text-zinc-400 mb-12">
                    Let's turn your ideas into reality. Whether you have a specific project in mind or just want to explore the possibilities, I'm here to help.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <a
                        href={`mailto:${portfolioData.contact.email}`}
                        className="bg-primary hover:bg-orange-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-primary/25 min-w-[200px]"
                    >
                        Let's Talk
                    </a>
                    <a
                        href={portfolioData.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-10 py-4 rounded-full font-bold text-lg border border-white/10 text-white hover:bg-white/5 transition-all min-w-[200px]"
                    >
                        LinkedIn
                    </a>
                </div>

                <footer className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-zinc-500 gap-4">
                    <p>© {new Date().getFullYear()} {portfolioData.hero.name}. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href={portfolioData.contact.github} className="hover:text-primary transition-colors">GitHub</a>
                        <a href={portfolioData.contact.linkedin} className="hover:text-primary transition-colors">LinkedIn</a>
                    </div>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
