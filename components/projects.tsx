"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Building, Calendar, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

export function Projects() {
  const projects = [
    {
      title: "Experiencia Profesional - Etecsa Centro de Datos",
      company: "Etecsa Centro de Datos",
      period: "Mayo 2026 - Presente",
      description:
        "Como Especialista en Administración de Sistemas, superviso la infraestructura tecnológica, implemento políticas de seguridad, realizo actualizaciones y mantenimiento de servidores, y colaboro con equipos técnicos para resolver incidencias y mejorar procesos.",
      tags: ["Administración de Sistemas", "Linux", "Seguridad", "Servidores", "Documentación Técnica", "Trabajo en Equipo"],
      featured: true,
      type: "professional",
    },
    {
      title: "Experiencia Profesional - Cosmox",
      company: "Cosmox",
      period: "Febrero 2023 - Mayo 2025",
      description:
        "Como Desarrollador FullStack, desarrollé aplicaciones web con tecnologías frontend y backend, optimicé su rendimiento mediante la corrección de errores, diseñé y mantuve bases de datos, y participé en la planificación y evaluación de proyectos.",
      tags: ["React", "Next.js", "JavaScript", "Python", "Django", "PostgreSQL", "Git", "Trabajo en Equipo"],
      featured: true,
      type: "professional",
    },
    {
      title: "Contabilidad Finanzas",
      description: "Aplicación para la gestión contable y financiera, construida principalmente en TypeScript. Integra lógica de negocio robusta.",
      tags: [ "TypeScript", "PLpgSQL","React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "Git","Supabase" ],
      github: "https://github.com/leo03c/Contabilidad-Finanzas",
      link: "https://contabilidad-finanzas.vercel.app/",
      featured: true,
      type: "personal",
    },
    {
      title: "Sistema IPVs",
      description: "Sistema integral desarrollado en TypeScript para la administración de IPVs, con lógica avanzada y una interfaz adaptable.",
      tags: [ "TypeScript", "PLpgSQL","React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "Git","Supabase"],
      github: "https://github.com/leo03c/Sistema_IPVs",
      link: "https://sistema-ipvs.vercel.app/",
      featured: true,
      type: "personal",
    },
    {
      title: "Barbería - Plataforma Integral",
      description:
        "Sistema completo para gestión de barberías con backend personalizado. Incluye autenticación, sistema de reservas, administración de clientes y panel de control en tiempo real.",
      tags: ["Django", "Django REST", "PostgreSQL", "React", "Tailwind CSS"],
      github: "https://github.com/leo03c/BarberiaWithBackend",
      featured: true,
      type: "personal",
    },
    {
      title: "Aplicación Para Restaurantes",
      description:
      "Sistema web para la gestión y organización de restaurantes. Incluye herramientas avanzadas para administrar el menú, procesar pedidos, organizar reservas y asignar roles de acceso al personal.",
      tags: ["Python", "Django", "PostgreSQL", "Bootstrap"],
      github: "https://github.com/leo03c/Restaurant",
      featured: true,
      type: "personal",
    },
    {
      title: "Sistema de sensores para monitoreo ambiental",
      description:
      "Aplicación enfocada en el seguimiento ambiental para parques inteligentes en zonas altamente urbanizadas.",
      tags: ["Arduino", "C++", "Python"],
      github: "https://github.com/leo03c/Sistema-de-sensores-para-monitoreo-ambiental",
      featured: false,
      type: "personal",
    },
    {
      title: "Tienda de Artículos Deportivos",
      description:
      "Aplicación web para gestión y organización de Tiendas Deportivas con funcionalidades avanzadas de búsqueda, categorización y permisos de usuario.",
      tags: ["Python", "Django", "PostgreSQL", "Bootstrap"],
      github: "https://github.com/leo03c/Archivo",
      featured: false,
      type: "personal",
    },
    {
      title: "Seguimiento Pacientes Veterinaria",
      description:
        "Sistema de gestión de los pacientes para una clinica de veterinaria genérica.",
      tags: [ "React", "Tailwind CSS"],
      github: "https://github.com/leo03c/Seguimiento-Pasientes-Veterinaria",
      featured: false,
      type: "personal",
    },
  ]

  const getProjectIcon = (type: string) => {
    return type === "professional" ? Building : Github
  }

  const getProjectColor = (type: string) => {
    return type === "professional" ? "bg-accent/15 text-accent" : "bg-secondary text-secondary-foreground"
  }

  return (
    <section id="projects" className="section-fade px-4 py-16 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Mi Trabajo</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Proyectos profesionales y personales donde aplico mis habilidades en desarrollo fullstack
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.2) }}
                whileHover={{ y: -4 }}
              >
              <Card className="portfolio-card h-full border-0 bg-card shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-accent/10">
                <CardHeader className="p-5 pb-3">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${getProjectColor(project.type)}`}>
                          {project.type === "professional" ? (
                            <Building className="h-5 w-5" />
                          ) : (
                            <Github className="h-5 w-5" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <CardTitle className="flex min-w-0 flex-wrap items-start gap-2 break-words text-xl leading-tight">
                            {project.title}
                            {project.featured && (
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            )}
                          </CardTitle>
                          {project.company && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                              <Building className="h-3 w-3" />
                              <span>{project.company}</span>
                              {project.period && (
                                <>
                                  <span>•</span>
                                  <Calendar className="h-3 w-3" />
                                  <span>{project.period}</span>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {project.featured && (
                      <Badge variant="default" className="max-w-full w-fit whitespace-normal text-center leading-tight bg-accent hover:bg-accent/90">
                        {project.type === "professional" ? "Experiencia Profesional" : "Proyecto Destacado"}
                      </Badge>
                    )}
                  </div>
                  
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="px-5 pb-5 pt-0">
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <Badge 
                          key={tagIndex} 
                          variant="secondary" 
                          className="text-xs px-3 py-1"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    {(project.github || project.link) && (
                      <div className="flex gap-3">
                        {project.github && (
                          <Button variant="default" size="sm" asChild className="gap-2">
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-4 w-4" />
                              Ver Código
                            </a>
                          </Button>
                        )}
                        {project.link && (
                          <Button variant="outline" size="sm" asChild className="gap-2">
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4" />
                              Demo
                            </a>
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              ¿Interesado en ver más proyectos?
            </p>
            <Button asChild variant="outline" className="gap-2">
              <a href="https://github.com/leo03c" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                Ver más en GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
