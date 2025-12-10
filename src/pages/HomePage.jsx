import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/sections/Hero.jsx'
import About from '../components/sections/About.jsx'
import Services from '../components/sections/Services.jsx'
import ProjectsPreview from '../components/sections/ProjectsPreview.jsx'
import ExperiencePreview from '../components/sections/ExperiencePreview.jsx'
import Skills from '../components/sections/Skills.jsx'
import BlogPreview from '../components/sections/BlogPreview.jsx'
import Contact from '../components/sections/Contact.jsx'

export default function HomePage() {
  const location = useLocation()

  useEffect(() => {
    // Detectar si viene de location.state (click del menú)
    const scrollTo = location.state?.scrollTo
    
    // O si la ruta es una sección directa (/about, /services, etc)
    const pathToSection = {
      '/about': 'about',
      '/services': 'services',
      '/projectspreview': 'projects',
      '/experiencepreview': 'experience',
      '/skills': 'skills',
      '/contact': 'contact'
    }
    
    const sectionId = scrollTo || pathToSection[location.pathname]
    
    if (sectionId) {
      // Pequeño delay para asegurar que el DOM esté listo
      setTimeout(() => {
        const el = document.getElementById(sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }, [location.pathname, location.state])

  return (
    <>
      <Hero />
      <About />
      <Services />
      <ProjectsPreview />
      <ExperiencePreview />
      <Skills />
      <BlogPreview />
      <Contact />
    </>
  )
}
