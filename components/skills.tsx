"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Code2, Database, Wrench, Users } from "lucide-react"
import { motion } from "framer-motion"

export function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      category: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "React Native", "Tailwind", "Bootstrap"],
    },
    {
      icon: Database,
      category: "Backend", 
      skills: ["Python", "Django", "Django REST", "PostgreSQL", "Spring Boot", "APIs REST"],
    },
    {
      icon: Wrench,
      category: "Extras",
      skills: ["Git", "C++", "Java", "Telegram Bots", "Odoo", "Linux", "Despliegue"],
    },
    {
      icon: Users,
      category: "Profesional",
      skills: ["Metodologías Ágiles", "Gestión de Proyectos", "Relaciones con Clientes", "Análisis de Datos", "Trabajo en Equipo", "Creatividad", "Aprendizaje Rápido"],
    },
  ]

  return (
    <section id="skills" className="section-fade px-4 py-16 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Tecnologías & Habilidades</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Stack tecnológico con el que desarrollo soluciones robustas y escalables, 
              desde el frontend hasta el backend.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                whileHover={{ y: -5 }}
              >
              <Card className="portfolio-card h-full border-0 bg-card/70 shadow-sm transition-shadow duration-300 group hover:shadow-xl hover:shadow-accent/5">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <category.icon className="h-5 w-5 text-accent" />
                      </div>
                      <h3 className="font-semibold text-lg">{category.category}</h3>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex}
                          variant="secondary"
                          className="text-sm font-medium"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm text-muted-foreground">
              Siempre aprendiendo nuevas tecnologías y mejorando mis habilidades para ofrecer las mejores soluciones
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
