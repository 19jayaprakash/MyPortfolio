"use client";
import React from "react";
import Navbar from "../components/Navbar";
import { portfolioData } from "../data/portfolio";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-black font-sans">
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-6 max-w-6xl">
                <div className="flex flex-col md:flex-row gap-16">

                    {/* Left Info */}
                    <div className="md:w-1/2">
                        <div className="inline-block px-3 py-1 border border-primary/30 text-primary text-xs font-bold tracking-widest uppercase mb-6 rounded">
                            Get in Touch
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Let's Start a <br />
                            <span className="text-primary">Conversation</span>
                        </h1>
                        <p className="text-zinc-400 text-lg mb-12 max-w-md">
                            Interested in working together? Have a question? I'm ready to chat. Fill out the form or reach out directly.
                        </p>

                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-primary text-xl border border-zinc-800">✉️</div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Email Me</h4>
                                    <p className="text-zinc-500 text-sm mb-1">I usually reply within 24 hours.</p>
                                    <a href={`mailto:${portfolioData.contact.email}`} className="text-primary hover:underline">{portfolioData.contact.email}</a>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-primary text-xl border border-zinc-800">📞</div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Call Me</h4>
                                    <p className="text-zinc-500 text-sm mb-1">Mon-Fri from 9am to 6pm.</p>
                                    <a href={`tel:${portfolioData.contact.phone}`} className="text-primary hover:underline">{portfolioData.contact.phone}</a>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-primary text-xl border border-zinc-800">📍</div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Location</h4>
                                    <p className="text-zinc-500 text-sm mb-1">Currently working remotely.</p>
                                    <span className="text-white">{portfolioData.contact.address}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="md:w-1/2 bg-zinc-900/30 border border-zinc-800 p-8 md:p-12 rounded-3xl">
                        <form action="https://formsubmit.co/jayaprakash.r024@gmail.com" method="POST" className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-bold text-zinc-300">Name</label>
                                    <input type="text" name="name" id="name" placeholder="John Doe" required
                                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-bold text-zinc-300">Email</label>
                                    <input type="email" name="email" id="email" placeholder="john@example.com" required
                                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-bold text-zinc-300">Subject</label>
                                <input type="text" name="subject" id="subject" placeholder="Project Inquiry" required
                                    className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-bold text-zinc-300">Message</label>
                                <textarea name="message" id="message" rows={5} placeholder="Tell me about your project..." required
                                    className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
                                ></textarea>
                            </div>

                            {/* Spam Protection */}
                            <input type="hidden" name="_captcha" value="false" />
                            <input type="hidden" name="_next" value="http://localhost:3000/contact?success=true" />

                            <button type="submit" className="w-full bg-primary hover:bg-orange-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2">
                                Send Message
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
