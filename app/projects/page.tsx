"use client";
import React from "react";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-black font-sans">
            <Navbar />
            <div className="pt-20">
                <Projects />
            </div>
            <Contact />
        </main>
    );
}
