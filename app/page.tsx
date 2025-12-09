import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black font-sans selection:bg-blue-500 selection:text-white">
      <Navbar />
      <Hero />
      <TechStack />
      <Projects limit={3} />
      <Contact />
    </main>
  );
}
