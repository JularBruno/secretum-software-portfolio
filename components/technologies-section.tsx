"use client"

import { 
  Code2, 
  Smartphone, 
  Globe, 
  Database, 
  Cloud, 
  Palette,
  Server,
  GitBranch
} from "lucide-react"

const technologies = [
  {
    category: "Frontend",
    icon: Globe,
    items: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Mobile",
    icon: Smartphone,
    items: ["React Native", "Flutter", "iOS", "Android"],
  },
  {
    category: "Backend",
    icon: Server,
    items: ["Node.js", "Python", "Go", "PHP", "Java"],
  },
  {
    category: "Bases de Datos",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Firebase"],
  },
  {
    category: "Cloud",
    icon: Cloud,
    items: ["AWS", "Google Cloud", "Vercel", "Docker", "Kubernetes"],
  },
  {
    category: "DevOps",
    icon: GitBranch,
    items: ["CI/CD", "GitHub Actions", "Jenkins", "Terraform"],
  },
  {
    category: "Diseño",
    icon: Palette,
    items: ["Figma", "Adobe XD", "UI/UX", "Prototyping"],
  },
  {
    category: "Otros",
    icon: Code2,
    items: ["APIs REST", "GraphQL", "WebSockets", "Testing"],
  },
]

export function TechnologiesSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
            Stack Tecnológico
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Tecnologías que Dominamos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Utilizamos las herramientas más modernas y eficientes para construir 
            soluciones robustas y escalables.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group p-6 bg-card border border-border rounded-2xl hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <tech.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold">{tech.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {tech.items.map((item, itemIndex) => (
                  <span
                    key={itemIndex}
                    className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
