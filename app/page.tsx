import type { Metadata } from "next"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Experience from "@/components/experience"
import Certificates from "@/components/certificates"
import Contact from "@/components/contact"
import Footer from "@/components/Footer"
import ThemeToggle from "@/components/theme-toggle"

export const metadata: Metadata = {
  title: "Mortada Ahmed | Front-End Developer (React & Vue)",
  description: "Portfolio of Mortada Ahmed — Front-End Developer specializing in Vue.js, React, Next.js, and high-performance UI engineering.",
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certificates />
      <Contact />
      <Footer />
    </main>
  )
}
