"use client";
import React from "react";
import Link from "next/link";
import { portfolioData } from "../data/portfolio";

const Hero = () => {
    return (
        <section className="min-h-[85vh] flex flex-col justify-center items-center text-center px-4 bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">

                <div className="inline-block px-4 py-2 bg-secondary rounded-full border border-white/5 mb-4">
                    <span className="text-zinc-400 text-sm">Welcome to my portfolio</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
                    Building digital products, brands, and experience.
                </h1>

                <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
                    I'm {portfolioData.hero.name}, a {portfolioData.hero.title} based in {portfolioData.hero.stats.find(s => s.label === "Location")?.value}.
                    {portfolioData.hero.tagline}
                </p>

                <div className="flex gap-4 justify-center pt-8">
                    <Link
                        href="#contact"
                        className="bg-primary hover:bg-orange-700 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg shadow-primary/20"
                    >
                        Let's Talk
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
